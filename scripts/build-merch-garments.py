import os
import io
import math
import subprocess
from PIL import Image, ImageFilter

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
    art_resized = art_img.resize((target_w, target_h), Image.Resampling.LANCZOS)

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

    blurred_lum = [[0.0 for _ in range(box_w)] for _ in range(box_h)]
    k = 5
    for by in range(box_h):
        for bx in range(box_w):
            sub = [lum_grid[y][x] for y in range(max(0, by-k), min(box_h, by+k+1))
                                   for x in range(max(0, bx-k), min(box_w, bx+k+1))]
            blurred_lum[by][bx] = sum(sub) / len(sub)

    out_img = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
    out_pix = out_img.load()
    src_pix = art_resized.load()

    cx = target_w / 2.0
    disp_scale_x = 0.22  # fold warping strength
    disp_scale_y = 0.08  # vertical ripple strength
    mean_base_lum = 224.0 if is_white else 34.4

    for y in range(target_h):
        by = y + pad
        v_prog = y / float(target_h)
        persp_scale = 0.985 + 0.03 * v_prog

        for x in range(target_w):
            bx = x + pad

            gx_prev = max(0, bx - 2)
            gx_next = min(box_w - 1, bx + 2)
            gy_prev = max(0, by - 2)
            gy_next = min(box_h - 1, by + 2)

            grad_x = (lum_grid[by][gx_next] - lum_grid[by][gx_prev]) / 4.0
            grad_y = (lum_grid[gy_next][bx] - lum_grid[gy_prev][bx]) / 4.0

            dx_from_center = (x - cx) / persp_scale
            x_persp = cx + dx_from_center

            sx = x_persp - grad_x * disp_scale_x
            sy = y - grad_y * disp_scale_y

            if sx < 0 or sx >= target_w - 1 or sy < 0 or sy >= target_h - 1:
                continue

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

            fabric_l = lum_grid[by][bx]
            local_detail = fabric_l - blurred_lum[by][bx]

            if is_white:
                shading_factor = (fabric_l / mean_base_lum) ** 0.85
                nr = min(255, max(0, int(r * shading_factor + local_detail * 0.45)))
                ng = min(255, max(0, int(g * shading_factor + local_detail * 0.45)))
                nb = min(255, max(0, int(b * shading_factor + local_detail * 0.45)))
            else:
                delta = fabric_l - mean_base_lum
                nr = min(255, max(0, int(r * (1.0 + delta / 42.0 * 0.40) + delta * 1.35 + local_detail * 0.5)))
                ng = min(255, max(0, int(g * (1.0 + delta / 42.0 * 0.40) + delta * 1.35 + local_detail * 0.5)))
                nb = min(255, max(0, int(b * (1.0 + delta / 42.0 * 0.40) + delta * 1.35 + local_detail * 0.5)))

            out_pix[x, y] = (nr, ng, nb, int(a))

    alpha = out_img.split()[-1].filter(ImageFilter.GaussianBlur(0.75))
    out_img.putalpha(alpha)

    result = base_garment.copy()
    result.alpha_composite(out_img, (pos_x, pos_y))
    return result


def make_white_tee():
    print("=== Processing White Tee (Rendezvous) ===")
    f = get_git_img('1d86908:public/merch/bone-front.webp')
    b = get_git_img('1d86908:public/merch/bone-back.webp')

    # Seamless inpaint small text at (405, 305) using local fabric below
    patch = f.crop((405, 326, 470, 344))
    f.paste(patch, (405, 305))

    logo = Image.open('c:/DEVops/manzar/public/merch/circular_manzar_logo.png')
    logo_w, logo_h = 58, 58
    logo_resized = logo.resize((logo_w, logo_h), Image.Resampling.LANCZOS)

    logo_x = 440 - logo_w // 2
    logo_y = 338 - logo_h // 2
    white_front_final = f.copy()
    white_front_final.alpha_composite(logo_resized, (logo_x, logo_y))

    art = Image.open('c:/DEVops/manzar/public/assets/merchandise/01_WHITE_TEE_BACK_RENDEZVOUS.png')
    bbox = art.getbbox()
    art_cropped = art.crop(bbox)

    target_w = 246
    target_h = int(target_w * (art_cropped.height / art_cropped.width))
    art_x = 322 - target_w // 2
    art_y = 248

    white_back_final = apply_fabric_integration(
        art_cropped, b, target_w, target_h, art_x, art_y, is_white=True
    )

    save_targets(white_front_final, [
        'c:/DEVops/manzar/public/merch/bone-front.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-front.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-front.webp'
    ])
    save_targets(white_back_final, [
        'c:/DEVops/manzar/public/merch/bone-back.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-back.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-back.webp'
    ])
    print("White Tee completed.")


def make_black_tees():
    print("=== Processing Black Tees (Noise Out & Vague) ===")
    cf = get_git_img('1d86908:public/merch/cc-front.webp')
    cb = get_git_img('1d86908:public/merch/cc-back.webp')
    cs = get_git_img('1d86908:public/merch/cc-side.webp')

    # SEAMLESS FRONT INPAINTING:
    # Do NOT paste a solid rectangle! Inpaint ONLY the actual text strokes
    # by vertical column interpolation from the clean fabric directly above & below.
    w, h = cf.size
    pix = cf.load()

    # Detect text pixels in the chest region
    mask = Image.new('L', (w, h), 0)
    mask_pix = mask.load()
    for y in range(300, 395):
        for x in range(150, 490):
            r, g, b, a = pix[x, y]
            if a > 100 and (r > 44 or g > 44 or b > 44):
                mask_pix[x, y] = 255

    # Dilate mask by 3px to cover antialiased edges
    mask_dilated = mask.filter(ImageFilter.MaxFilter(5))
    mask_dil_pix = mask_dilated.load()

    clean_cf = cf.copy()
    clean_pix = clean_cf.load()

    for x in range(150, 490):
        active_ys = [y for y in range(295, 400) if mask_dil_pix[x, y] > 128]
        if not active_ys:
            continue

        min_mask_y = min(active_ys)
        max_mask_y = max(active_ys)
        y_top_clean = min_mask_y - 2
        y_bot_clean = max_mask_y + 2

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
            t_smooth = 0.5 * (1.0 - math.cos(t * math.pi))
            nr = int(tr * (1.0 - t_smooth) + br * t_smooth)
            ng = int(tg * (1.0 - t_smooth) + bg * t_smooth)
            nb = int(tb * (1.0 - t_smooth) + bb_val * t_smooth)
            clean_pix[x, y] = (nr, ng, nb, pix[x, y][3])

    # Clean BACK neckline: remove 'CCgather' at y: 196..222, x: 275..370 using y: 224..250
    back_patch = cb.crop((275, 224, 370, 250))
    cb.paste(back_patch, (275, 196))

    # Clean SIDE view: remove white print at x: 267..287, y: 285..342 using x: 288..308
    side_patch = cs.crop((288, 285, 308, 342))
    cs.paste(side_patch, (267, 285))

    save_targets(cs, [
        'c:/DEVops/manzar/public/merch/cc-side.webp',
        'c:/DEVops/manzar/public/assets/merchandise/cc-side.webp'
    ])

    # Vibrant Gold MANZAR Circular Logo on right chest for black tees
    # STRICT 0 background - only gold ink is transferred!
    logo_black = Image.open('c:/DEVops/manzar/public/merch/vibrant_gold_logo_black.png')
    logo_w, logo_h = 58, 58
    logo_resized = logo_black.resize((logo_w, logo_h), Image.Resampling.LANCZOS)

    logo_x = 440 - logo_w // 2
    logo_y = 338 - logo_h // 2
    black_front_final = clean_cf.copy()
    black_front_final.alpha_composite(logo_resized, (logo_x, logo_y))

    # Black Tee 2: LEAVE THE NOISE OUT back
    art_noise = Image.open('c:/DEVops/manzar/public/assets/merchandise/02_BLACK_TEE_BACK_LEAVE_THE_NOISE_OUT.png')
    bbox_noise = art_noise.getbbox()
    art_noise_cropped = art_noise.crop(bbox_noise)

    target_w_noise = 236
    target_h_noise = int(target_w_noise * (art_noise_cropped.height / art_noise_cropped.width))
    noise_x = 322 - target_w_noise // 2
    noise_y = 246

    black_noise_back = apply_fabric_integration(
        art_noise_cropped, cb, target_w_noise, target_h_noise, noise_x, noise_y, is_white=False
    )

    # Black Tee 3: VAGUE back
    art_vague = Image.open('c:/DEVops/manzar/public/assets/merchandise/03_BLACK_TEE_BACK_VAGUE.png')
    bbox_vague = art_vague.getbbox()
    art_vague_cropped = art_vague.crop(bbox_vague)

    target_w_vague = 240
    target_h_vague = int(target_w_vague * (art_vague_cropped.height / art_vague_cropped.width))
    vague_x = 322 - target_w_vague // 2
    vague_y = 246

    black_vague_back = apply_fabric_integration(
        art_vague_cropped, cb, target_w_vague, target_h_vague, vague_x, vague_y, is_white=False
    )

    save_targets(black_front_final, [
        'c:/DEVops/manzar/public/merch/cc-front.webp',
        'c:/DEVops/manzar/public/merch/black-noise-front.webp',
        'c:/DEVops/manzar/public/merch/black-noise-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-front.webp'
    ])
    save_targets(black_noise_back, [
        'c:/DEVops/manzar/public/merch/cc-back.webp',
        'c:/DEVops/manzar/public/merch/black-noise-back.webp',
        'c:/DEVops/manzar/public/merch/black-noise-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-back.webp'
    ])

    save_targets(black_front_final, [
        'c:/DEVops/manzar/public/merch/black-vague-front.webp',
        'c:/DEVops/manzar/public/merch/black-vague-front.png',
        'c:/DEVops/manzar/public/merch/hoodie-front.webp',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-front.webp'
    ])
    save_targets(black_vague_back, [
        'c:/DEVops/manzar/public/merch/black-vague-back.webp',
        'c:/DEVops/manzar/public/merch/black-vague-back.png',
        'c:/DEVops/manzar/public/merch/hoodie-back.webp',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-back.webp'
    ])
    print("Black Tees completed.")


def save_targets(img, paths):
    for p in paths:
        os.makedirs(os.path.dirname(p), exist_ok=True)
        ext = os.path.splitext(p)[1].lower()
        if ext == '.webp':
            img.save(p, format='WEBP', quality=95, method=4)
        elif ext == '.png':
            img.save(p, format='PNG', optimize=True)
        elif ext in ('.jpg', '.jpeg'):
            bg = Image.new('RGB', img.size, (255, 255, 255))
            bg.paste(img, mask=img.split()[-1])
            bg.save(p, format='JPEG', quality=95)
        print(f"Saved: {p}")

if __name__ == '__main__':
    make_white_tee()
    make_black_tees()
