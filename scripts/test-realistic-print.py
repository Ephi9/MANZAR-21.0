import subprocess
from PIL import Image, ImageFilter
import io
import math

def get_git_img(treeish):
    proc = subprocess.run(['git', 'show', treeish], cwd='c:/DEVops/manzar', stdout=subprocess.PIPE)
    return Image.open(io.BytesIO(proc.stdout)).convert('RGBA')

# 1. Base clean black back
bb = get_git_img('1d86908:public/merch/cc-back.webp')
# Remove CCgather at y: 196..222, x: 275..370
patch = bb.crop((275, 224, 370, 250))
bb.paste(patch, (275, 196))

# 2. Base clean white back
bw = get_git_img('1d86908:public/merch/bone-back.webp')

# 3. Load Leave The Noise Out artwork
art = Image.open('c:/DEVops/manzar/public/assets/merchandise/02_BLACK_TEE_BACK_LEAVE_THE_NOISE_OUT.png')
bbox = art.getbbox()
art_cropped = art.crop(bbox)

target_w = 236
target_h = int(target_w * (art_cropped.height / art_cropped.width))
art_resized = art_cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)

# Position
art_x = 322 - target_w // 2
art_y = 246

# Compute local fabric luminance and gradients for displacement & crease shading
back_pix = bb.load()

# Create blurred luminance for local baseline
lum_map = [[0.0 for _ in range(target_w)] for _ in range(target_h)]
for y in range(target_h):
    for x in range(target_w):
        fb = back_pix[art_x + x, art_y + y]
        lum_map[y][x] = 0.299 * fb[0] + 0.587 * fb[1] + 0.114 * fb[2]

# Displacement + Crease Shading
displaced_art = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
displaced_pix = displaced_art.load()
src_pix = art_resized.load()

for y in range(target_h):
    for x in range(target_w):
        # Calculate horizontal gradient for displacement
        x_prev = max(0, x - 2)
        x_next = min(target_w - 1, x + 2)
        grad_x = (lum_map[y][x_next] - lum_map[y][x_prev]) / 4.0

        # Displace source coordinates along fabric fold
        sx = max(0.0, min(float(target_w - 1), x - grad_x * 0.12))
        sy = float(y)

        # Bilinear sample from art_resized
        x0 = int(sx)
        x1 = min(target_w - 1, x0 + 1)
        fx = sx - x0

        c0 = src_pix[x0, y]
        c1 = src_pix[x1, y]
        r = c0[0] * (1.0 - fx) + c1[0] * fx
        g = c0[1] * (1.0 - fx) + c1[1] * fx
        b_val = c0[2] * (1.0 - fx) + c1[2] * fx
        a = c0[3] * (1.0 - fx) + c1[3] * fx

        if a > 0:
            # Crease Shading: local delta from mean black fabric luminance (34.4)
            delta = lum_map[y][x] - 34.4
            # Deepen shadows and raise highlights across the print
            nr = min(255, max(0, int(r + delta * 1.4)))
            ng = min(255, max(0, int(g + delta * 1.4)))
            nb = min(255, max(0, int(b_val + delta * 1.4)))
            displaced_pix[x, y] = (nr, ng, nb, int(a))

# Apply subtle edge feather to settle ink into cotton knit
alpha_channel = displaced_art.split()[-1].filter(ImageFilter.GaussianBlur(0.6))
displaced_art.putalpha(alpha_channel)

composite = bb.copy()
composite.alpha_composite(displaced_art, (art_x, art_y))
composite.save('c:/DEVops/manzar/scripts/test_noise_back_realistic.png')
print('Realistic noise back saved.')

