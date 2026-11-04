import subprocess
from PIL import Image, ImageFilter
import io
import math

def get_git_img(treeish):
    proc = subprocess.run(['git', 'show', treeish], cwd='c:/DEVops/manzar', stdout=subprocess.PIPE)
    return Image.open(io.BytesIO(proc.stdout)).convert('RGBA')

def apply_fabric_integration(art_img, base_garment, target_w, target_h, pos_x, pos_y, is_white=False):
    """
    Applies realistic 3D textile integration:
    1. Perspective drape (subtle 2% gravity flare)
    2. Crease displacement mapping (horizontal & vertical ripple along fabric drape)
    3. Physically-accurate crease shading & fold shadow deepening
    4. Cotton jersey micro-texture integration
    5. Screen-print micro-bleed edge softening
    """
    # 1. Resize artwork with high-quality Lanczos
    art_resized = art_img.resize((target_w, target_h), Image.Resampling.LANCZOS)

    # 2. Extract fabric luminance map in the target bounding box (with 5px padding)
    pad = 5
    box_w = target_w + pad * 2
    box_h = target_h + pad * 2
    box_x = pos_x - pad
    box_y = pos_y - pad

    base_pix = base_garment.load()
    lum_grid = [[0.0 for _ in range(box_w)] for _ in range(box_h)]

    for by in range(box_h):
        for bx in range(box_w):
            gx = min(base_garment.width - 1, max(0, box_x + bx))
            gy = min(base_garment.height - 1, max(0, box_y + by))
            r, g, b, a = base_pix[gx, gy]
            lum_grid[by][bx] = 0.299 * r + 0.587 * g + 0.114 * b

    # Create smooth local baseline using 11x11 box blur
    blurred_lum = [[0.0 for _ in range(box_w)] for _ in range(box_h)]
    k = 5
    for by in range(box_h):
        for bx in range(box_w):
            sub = [lum_grid[y][x] for y in range(max(0, by-k), min(box_h, by+k+1))
                                   for x in range(max(0, bx-k), min(box_w, bx+k+1))]
            blurred_lum[by][bx] = sum(sub) / len(sub)

    # 3. Displace & Shade each pixel
    out_img = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
    out_pix = out_img.load()
    src_pix = art_resized.load()

    # Perspective: subtle hanging flare (slightly narrower at top shoulders, natural drape at bottom)
    # Scale x relative to center based on vertical progress
    cx = target_w / 2.0

    disp_scale_x = 0.22  # horizontal fold warping strength
    disp_scale_y = 0.08  # vertical ripple strength

    mean_base_lum = 224.0 if is_white else 34.4

    for y in range(target_h):
        by = y + pad
        v_prog = y / float(target_h)  # 0 at top, 1 at bottom
        persp_scale = 0.985 + 0.03 * v_prog  # 0.985 at top to 1.015 at bottom

        for x in range(target_w):
            bx = x + pad

            # Compute horizontal and vertical luminance gradients of fabric
            gx_prev = max(0, bx - 2)
            gx_next = min(box_w - 1, bx + 2)
            gy_prev = max(0, by - 2)
            gy_next = min(box_h - 1, by + 2)

            grad_x = (lum_grid[by][gx_next] - lum_grid[by][gx_prev]) / 4.0
            grad_y = (lum_grid[gy_next][bx] - lum_grid[gy_prev][bx]) / 4.0

            # Perspective inverse mapping
            dx_from_center = (x - cx) / persp_scale
            x_persp = cx + dx_from_center

            # Displacement along fabric crease
            sx = x_persp - grad_x * disp_scale_x
            sy = y - grad_y * disp_scale_y

            # Check if source is within bounds
            if sx < 0 or sx >= target_w - 1 or sy < 0 or sy >= target_h - 1:
                continue

            # Bilinear interpolation
            x0 = int(sx)
            y0 = int(sy)
            x1 = min(target_w - 1, x0 + 1)
            y1 = min(target_h - 1, y0 + 1)
            fx = sx - x0
            fy = sy - y0

            c00 = src_pix[x0, y0]
            c10 = src_pix[x1, y0]
            c01 = src_pix[x0, y1]
            c11 = src_pix[x1, y1]

            # Interpolate RGBA
            top_r = c00[0] * (1.0 - fx) + c10[0] * fx
            top_g = c00[1] * (1.0 - fx) + c10[1] * fx
            top_b = c00[2] * (1.0 - fx) + c10[2] * fx
            top_a = c00[3] * (1.0 - fx) + c10[3] * fx

            bot_r = c01[0] * (1.0 - fx) + c11[0] * fx
            bot_g = c01[1] * (1.0 - fx) + c11[1] * fx
            bot_b = c01[2] * (1.0 - fx) + c11[2] * fx
            bot_a = c01[3] * (1.0 - fx) + c11[3] * fx

            r = top_r * (1.0 - fy) + bot_r * fy
            g = top_g * (1.0 - fy) + bot_g * fy
            b = top_b * (1.0 - fy) + bot_b * fy
            a = top_a * (1.0 - fy) + bot_a * fy

            if a < 2:
                continue

            # Fabric Shading Modulation
            fabric_l = lum_grid[by][bx]
            local_detail = fabric_l - blurred_lum[by][bx]

            if is_white:
                # White fabric modulation: multiplicative shadow depth + cotton knit texture
                shading_factor = (fabric_l / mean_base_lum) ** 0.82
                nr = min(255, max(0, int(r * shading_factor + local_detail * 0.4)))
                ng = min(255, max(0, int(g * shading_factor + local_detail * 0.4)))
                nb = min(255, max(0, int(b * shading_factor + local_detail * 0.4)))
            else:
                # Black fabric modulation: crease normal delta
                delta = fabric_l - mean_base_lum
                # Modulate ink luminance: deep in folds it darkens, on ridges it brightens
                nr = min(255, max(0, int(r * (1.0 + delta / 42.0 * 0.38) + delta * 1.35 + local_detail * 0.5)))
                ng = min(255, max(0, int(g * (1.0 + delta / 42.0 * 0.38) + delta * 1.35 + local_detail * 0.5)))
                nb = min(255, max(0, int(b * (1.0 + delta / 42.0 * 0.38) + delta * 1.35 + local_detail * 0.5)))

            out_pix[x, y] = (nr, ng, nb, int(a))

    # 4. Subtle edge feathering to eliminate harsh computer edges
    alpha = out_img.split()[-1].filter(ImageFilter.GaussianBlur(0.7))
    out_img.putalpha(alpha)

    # 5. Composite onto garment
    result = base_garment.copy()
    result.alpha_composite(out_img, (pos_x, pos_y))
    return result

print('Test module ready')

