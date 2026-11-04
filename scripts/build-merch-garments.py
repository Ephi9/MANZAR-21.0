import os
import math
from PIL import Image, ImageFilter

def make_white_tee():
    print("=== Processing White Tee (Rendezvous) ===")
    # 1. Base clean front & back
    f = Image.open('c:/DEVops/manzar/public/merch/commit_1d_front.png').convert('RGBA')
    b = Image.open('c:/DEVops/manzar/public/merch/commit_1d_back.png').convert('RGBA')

    # Remove the small text on front: x: 405..470, y: 304..322
    # Sample clean ecru fabric from y: 326..344, x: 405..470
    patch = f.crop((405, 326, 470, 344))
    f.paste(patch, (405, 305))

    # 2. Add MANZAR Circular Logo on right chest (viewer's right)
    # Using circular_manzar_logo.png
    logo = Image.open('c:/DEVops/manzar/public/merch/circular_manzar_logo.png')
    logo_w, logo_h = 58, 58
    logo_resized = logo.resize((logo_w, logo_h), Image.Resampling.LANCZOS)

    # Position: x_center = 440, y_center = 338
    logo_x = 440 - logo_w // 2
    logo_y = 338 - logo_h // 2
    white_front_final = f.copy()
    white_front_final.alpha_composite(logo_resized, (logo_x, logo_y))

    # 3. Add RENDEZVOUS artwork on back
    art = Image.open('c:/DEVops/manzar/public/assets/merchandise/01_WHITE_TEE_BACK_RENDEZVOUS.png')
    bbox = art.getbbox()
    art_cropped = art.crop(bbox)

    # Target width = 246, height = 310 (maintaining exact aspect ratio)
    target_w = 246
    target_h = int(target_w * (art_cropped.height / art_cropped.width))
    art_resized = art_cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)

    # Position: centered horizontally at x = 322, starting at y = 248
    art_x = 322 - target_w // 2
    art_y = 248

    # Apply subtle fabric fold luminance modulation for realistic drape
    back_pix = b.load()
    art_pix = art_resized.load()
    art_blended = Image.new('RGBA', (target_w, target_h))
    art_blended_pix = art_blended.load()

    for y in range(target_h):
        for x in range(target_w):
            r, g, bl, a = art_pix[x, y]
            if a > 0:
                fb = back_pix[art_x + x, art_y + y]
                lum = 0.299 * fb[0] + 0.587 * fb[1] + 0.114 * fb[2]
                factor = (lum / 224.4) ** 0.35
                nr = min(255, max(0, int(r * factor)))
                ng = min(255, max(0, int(g * factor)))
                nb = min(255, max(0, int(bl * factor)))
                art_blended_pix[x, y] = (nr, ng, nb, a)

    white_back_final = b.copy()
    white_back_final.alpha_composite(art_blended, (art_x, art_y))

    # Save to all target paths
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
    print("White Tee (Rendezvous) completed.")


def make_black_tees():
    print("=== Processing Black Tees (Noise Out & Vague) ===")
    # 1. Base clean front & back from commit 1d cc
    f = Image.open('c:/DEVops/manzar/public/merch/commit_1d_cc_front.png').convert('RGBA')
    b = Image.open('c:/DEVops/manzar/public/merch/commit_1d_cc_back.png').convert('RGBA')

    # Inpaint chest banner on front: x: 180..480, y: 300..385 using clean black fabric from y: 400..485
    patch = f.crop((180, 400, 480, 485))
    f.paste(patch, (180, 300))

    # 2. MANZAR Gold Circular Logo on right chest for black tees
    logo_black = Image.open('c:/DEVops/manzar/public/merch/circular_manzar_logo_black.png')
    logo_w, logo_h = 56, 56
    logo_resized = logo_black.resize((logo_w, logo_h), Image.Resampling.LANCZOS)

    logo_x = 440 - logo_w // 2
    logo_y = 338 - logo_h // 2
    black_front_final = f.copy()
    black_front_final.alpha_composite(logo_resized, (logo_x, logo_y))

    # 3. Black Tee 2: LEAVE THE NOISE OUT back
    art_noise = Image.open('c:/DEVops/manzar/public/assets/merchandise/02_BLACK_TEE_BACK_LEAVE_THE_NOISE_OUT.png')
    target_w_noise = 240
    target_h_noise = int(target_w_noise * (art_noise.height / art_noise.width))
    art_noise_resized = art_noise.resize((target_w_noise, target_h_noise), Image.Resampling.LANCZOS)

    noise_x = 322 - target_w_noise // 2
    noise_y = 244
    black_noise_back = b.copy()
    black_noise_back.alpha_composite(art_noise_resized, (noise_x, noise_y))

    # 4. Black Tee 3: VAGUE back
    art_vague = Image.open('c:/DEVops/manzar/public/assets/merchandise/03_BLACK_TEE_BACK_VAGUE.png')
    target_w_vague = 246
    target_h_vague = int(target_w_vague * (art_vague.height / art_vague.width))
    art_vague_resized = art_vague.resize((target_w_vague, target_h_vague), Image.Resampling.LANCZOS)

    vague_x = 322 - target_w_vague // 2
    vague_y = 244
    black_vague_back = b.copy()
    black_vague_back.alpha_composite(art_vague_resized, (vague_x, vague_y))

    # Save Black Tee 2 (Noise Out)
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

    # Save Black Tee 3 (Vague)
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
            img.save(p, format='WEBP', quality=95, method=6)
        elif ext == '.png':
            img.save(p, format='PNG', optimize=True)
        elif ext in ('.jpg', '.jpeg'):
            # Convert RGBA to RGB on white background if saving as jpg
            bg = Image.new('RGB', img.size, (255, 255, 255))
            bg.paste(img, mask=img.split()[-1])
            bg.save(p, format='JPEG', quality=95)
        print(f"Saved: {p}")

if __name__ == '__main__':
    make_white_tee()
    make_black_tees()
