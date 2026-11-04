import subprocess
import math
from PIL import Image, ImageFilter
import io

# 1. Load original cc-front from commit 1d86908
proc = subprocess.run(['git', 'show', '1d86908:public/merch/cc-front.webp'], cwd='c:/DEVops/manzar', stdout=subprocess.PIPE)
cf = Image.open(io.BytesIO(proc.stdout)).convert('RGBA')

# 2. Extract mask of text pixels only
# Text on black jersey has brightness > 45 in the chest zone
w, h = cf.size
pix = cf.load()

# Create binary mask of text
mask = Image.new('L', (w, h), 0)
mask_pix = mask.load()

for y in range(300, 395):
    for x in range(150, 490):
        r, g, b, a = pix[x, y]
        # Text pixels have brightness noticeably higher than black fabric (~30)
        if a > 100 and (r > 44 or g > 44 or b > 44):
            mask_pix[x, y] = 255

# Dilate mask by 2 pixels to cover antialiased edges
mask_dilated = mask.filter(ImageFilter.MaxFilter(5))
mask_dil_pix = mask_dilated.load()

# 3. Inpaint ONLY masked pixels by vertical fabric interpolation
# For each column x where mask is active:
clean_cf = cf.copy()
clean_pix = clean_cf.load()

for x in range(150, 490):
    # Find all y coordinates where mask is active in this column
    active_ys = [y for y in range(295, 400) if mask_dil_pix[x, y] > 128]
    if not active_ys:
        continue

    min_mask_y = min(active_ys)
    max_mask_y = max(active_ys)

    # Clean fabric anchor above
    y_top_clean = min_mask_y - 2
    # Clean fabric anchor below
    y_bot_clean = max_mask_y + 2

    # Sample anchors (average 3 pixels vertically to reduce noise)
    top_pixels = [pix[x, max(0, y_top_clean - i)] for i in range(3) if pix[x, max(0, y_top_clean - i)][3] > 100]
    bot_pixels = [pix[x, min(h - 1, y_bot_clean + i)] for i in range(3) if pix[x, min(h - 1, y_bot_clean + i)][3] > 100]

    if not top_pixels or not bot_pixels:
        continue

    tr = sum(p[0] for p in top_pixels) / len(top_pixels)
    tg = sum(p[1] for p in top_pixels) / len(top_pixels)
    tb = sum(p[2] for p in top_pixels) / len(top_pixels)

    br = sum(p[0] for p in bot_pixels) / len(bot_pixels)
    bg = sum(p[1] for p in bot_pixels) / len(bot_pixels)
    bb_val = sum(p[2] for p in bot_pixels) / len(bot_pixels)

    y_span = float(max(1, y_bot_clean - y_top_clean))

    for y in active_ys:
        t = (y - y_top_clean) / y_span
        # Smooth cosine interpolation for natural drape curvature
        t_smooth = 0.5 * (1.0 - math.cos(t * math.pi))
        nr = int(tr * (1.0 - t_smooth) + br * t_smooth)
        ng = int(tg * (1.0 - t_smooth) + bg * t_smooth)
        nb = int(tb * (1.0 - t_smooth) + bb_val * t_smooth)

        # Retain original alpha
        clean_pix[x, y] = (nr, ng, nb, pix[x, y][3])

# Save and inspect
clean_cf.save('c:/DEVops/manzar/scripts/test_seamless_black_front.png')
print('Seamless black front saved.')
