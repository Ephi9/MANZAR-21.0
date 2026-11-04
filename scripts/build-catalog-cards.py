import os
import io
import math
import subprocess
from PIL import Image, ImageFilter

def get_git_img(treeish):
    proc = subprocess.run(['git', 'show', treeish], cwd='c:/DEVops/manzar', stdout=subprocess.PIPE)
    return Image.open(io.BytesIO(proc.stdout)).convert('RGBA')

def apply_flat_fabric_integration(art_img, base_garment, target_w, target_h, pos_x, pos_y, is_white=False):
    """
    Applies realistic 3D textile integration adapted for flat-lay cotton jersey:
    1. Subtle perspective flare
    2. Crease displacement mapping (reads horizontal and vertical luminance gradients)
    3. Fold shadow deepening and highlight retention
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

    out_img = Image.new('RGBA', (target_w, target_h), (0, 0, 0, 0))
    out_pix = out_img.load()
    src_pix = art_resized.load()
    
    cx = target_w / 2.0
    disp_scale_x = 0.22  # fold warping strength
    disp_scale_y = 0.08  # vertical ripple strength
    mean_base_lum = 202.0 if is_white else 22.0

    for y in range(target_h):
        by = y + pad
        v_prog = y / float(target_h)
        persp_scale = 0.99 + 0.02 * v_prog
        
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
            
            if a < 5:
                continue

            base_r, base_g, base_b, base_a = base_pix[min(base_garment.width - 1, max(0, pos_x + x)),
                                                      min(base_garment.height - 1, max(0, pos_y + y))]
            if base_a < 100:
                continue
                
            local_lum = lum_grid[by][bx]
            delta = local_lum - mean_base_lum
            
            if is_white:
                # Multiply ink into ecru fabric shadows
                shade_factor = max(0.55, min(1.05, local_lum / 215.0))
                nr = min(255, int(r * shade_factor))
                ng = min(255, int(g * shade_factor))
                nb = min(255, int(b * shade_factor))
            else:
                # Black tee: highlight folds, deepen shadowed valleys
                crease_factor = max(0.65, min(1.35, 1.0 + (delta / 25.0) * 0.35))
                nr = min(255, max(0, int(r * crease_factor)))
                ng = min(255, max(0, int(g * crease_factor)))
                nb = min(255, max(0, int(b * crease_factor)))
                
            out_pix[x, y] = (nr, ng, nb, int(a))
            
    alpha = out_img.split()[-1].filter(ImageFilter.GaussianBlur(0.75))
    out_img.putalpha(alpha)
    
    result = base_garment.copy()
    result.alpha_composite(out_img, (pos_x, pos_y))
    return result

def clean_flat_white_tee():
    print("Preparing clean flat white tee (removing black patch completely)...")
    wf = get_git_img('84c403a:public/merch/white-rendezvous-front.png')
    wb = get_git_img('84c403a:public/merch/white-rendezvous-back.png')
    
    # Inpaint old black patch at x: 450..545, y: 310..400
    # using clean ecru fabric from x: 450..545, y: 410..500
    patch = wf.crop((450, 410, 545, 500))
    clean_wf = wf.copy()
    clean_wf.paste(patch, (450, 310))
    
    # For back base: use clean body + back collar
    clean_wb = clean_wf.copy()
    back_collar = wb.crop((280, 200, 440, 250))
    clean_wb.paste(back_collar, (280, 200))
    
    return clean_wf, clean_wb

def clean_flat_black_tee():
    print("Preparing clean flat black tee...")
    bf = get_git_img('84c403a:public/merch/black-noise-front.png')
    bb = get_git_img('84c403a:public/merch/black-noise-back.png')
    
    # Inpaint old logo at x: 450..545, y: 310..400
    patch = bf.crop((450, 410, 545, 500))
    clean_bf = bf.copy()
    clean_bf.paste(patch, (450, 310))
    
    # For back base: use clean body + back collar
    clean_bb = clean_bf.copy()
    back_collar = bb.crop((280, 200, 440, 250))
    clean_bb.paste(back_collar, (280, 200))
    
    return clean_bf, clean_bb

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

def build_all_cards():
    clean_wf, clean_wb = clean_flat_white_tee()
    clean_bf, clean_bb = clean_flat_black_tee()
    
    # 1. White Tee Front
    # Official circular MANZAR emblem with TRANSPARENT background (no black circle patch!)
    # Deep charcoal/black emblem rendered on clean ecru fabric
    logo_charcoal = Image.open('c:/DEVops/manzar/public/merch/logo_charcoal_pure.png')
    logo_w, logo_h = 80, 80
    logo_c_resized = logo_charcoal.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
    
    pos_logo_x = 495 - logo_w // 2
    pos_logo_y = 345 - logo_h // 2
    
    card1_front = clean_wf.copy()
    card1_front.alpha_composite(logo_c_resized, (pos_logo_x, pos_logo_y))
    
    # 1. White Tee Back (RENDEZVOUS A4 artwork with fabric folds - user approved)
    art_rendezvous = Image.open('c:/DEVops/manzar/public/assets/merchandise/01_WHITE_TEE_BACK_RENDEZVOUS.png')
    bbox_r = art_rendezvous.getbbox()
    art_r_cropped = art_rendezvous.crop(bbox_r)
    
    target_w_r = 300
    target_h_r = int(target_w_r * (art_r_cropped.height / art_r_cropped.width))
    r_x = 361 - target_w_r // 2
    r_y = 295
    
    card1_back = apply_flat_fabric_integration(
        art_r_cropped, clean_wb, target_w_r, target_h_r, r_x, r_y, is_white=True
    )
    
    # 2. Black Tee Front (Vibrant Metallic Gold MANZAR emblem on right chest)
    # Prominently sized at 84x84 on 723x1024 flat lay
    logo_gold = Image.open('c:/DEVops/manzar/public/merch/vibrant_gold_logo_pure.png')
    logo_g_resized = logo_gold.resize((logo_w, logo_h), Image.Resampling.LANCZOS)
    
    card2_front = clean_bf.copy()
    card2_front.alpha_composite(logo_g_resized, (pos_logo_x, pos_logo_y))
    card3_front = card2_front.copy()
    
    # 2. Black Tee 1 Back (LEAVE THE NOISE OUT Caravaggio artwork - user approved)
    art_noise = Image.open('c:/DEVops/manzar/public/assets/merchandise/02_BLACK_TEE_BACK_LEAVE_THE_NOISE_OUT.png')
    bbox_n = art_noise.getbbox()
    art_n_cropped = art_noise.crop(bbox_n)
    
    target_w_n = 290
    target_h_n = int(target_w_n * (art_n_cropped.height / art_n_cropped.width))
    n_x = 361 - target_w_n // 2
    n_y = 285
    
    card2_back = apply_flat_fabric_integration(
        art_n_cropped, clean_bb, target_w_n, target_h_n, n_x, n_y, is_white=False
    )
    
    # 3. Black Tee 2 Back (VAGUE artwork - user approved)
    art_vague = Image.open('c:/DEVops/manzar/public/assets/merchandise/03_BLACK_TEE_BACK_VAGUE.png')
    bbox_v = art_vague.getbbox()
    art_v_cropped = art_vague.crop(bbox_v)
    
    target_w_v = 295
    target_h_v = int(target_w_v * (art_v_cropped.height / art_v_cropped.width))
    v_x = 361 - target_w_v // 2
    v_y = 285
    
    card3_back = apply_flat_fabric_integration(
        art_v_cropped, clean_bb, target_w_v, target_h_v, v_x, v_y, is_white=False
    )
    
    # Save Card 1 (White - Rendezvous) - both standard and v2 filenames
    save_targets(card1_front, [
        'c:/DEVops/manzar/public/merch/white-rendezvous-front.png',
        'c:/DEVops/manzar/public/merch/white-rendezvous-front-v2.png',
        'c:/DEVops/manzar/public/merch/white-rendezvous-front.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-front-v2.webp',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-front-v2.png'
    ])
    save_targets(card1_back, [
        'c:/DEVops/manzar/public/merch/white-rendezvous-back.png',
        'c:/DEVops/manzar/public/merch/white-rendezvous-back-v2.png',
        'c:/DEVops/manzar/public/merch/white-rendezvous-back.webp',
        'c:/DEVops/manzar/public/merch/white-rendezvous-back-v2.webp',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/white-rendezvous-back-v2.png'
    ])
    
    # Save Card 2 (Black - Noise) - both standard and v2 filenames
    save_targets(card2_front, [
        'c:/DEVops/manzar/public/merch/black-noise-front.png',
        'c:/DEVops/manzar/public/merch/black-noise-front-v2.png',
        'c:/DEVops/manzar/public/merch/black-noise-front.webp',
        'c:/DEVops/manzar/public/merch/black-noise-front-v2.webp',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-front-v2.png'
    ])
    save_targets(card2_back, [
        'c:/DEVops/manzar/public/merch/black-noise-back.png',
        'c:/DEVops/manzar/public/merch/black-noise-back-v2.png',
        'c:/DEVops/manzar/public/merch/black-noise-back.webp',
        'c:/DEVops/manzar/public/merch/black-noise-back-v2.webp',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-noise-back-v2.png'
    ])
    
    # Save Card 3 (Black - Vague) - both standard and v2 filenames
    # NOTE: DO NOT overwrite black-vague-front.webp which belongs to the rail hero!
    save_targets(card3_front, [
        'c:/DEVops/manzar/public/merch/black-vague-front.png',
        'c:/DEVops/manzar/public/merch/black-vague-front-v2.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-front.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-front-v2.png'
    ])
    save_targets(card3_back, [
        'c:/DEVops/manzar/public/merch/black-vague-back.png',
        'c:/DEVops/manzar/public/merch/black-vague-back-v2.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-back.png',
        'c:/DEVops/manzar/public/assets/merchandise/black-vague-back-v2.png'
    ])
    
    # Also fix bone-front.webp on the rail hero: clean transparent logo on ecru jersey!
    bone_f = get_git_img('578dc7e:public/merch/bone-front.webp')
    # inpaint black patch on rail white tee (x: 410..470, y: 310..370 using fabric from 410..470, y: 390..450)
    rail_patch = bone_f.crop((410, 390, 470, 450))
    bone_f.paste(rail_patch, (410, 310))
    
    logo_rail = logo_charcoal.resize((58, 58), Image.Resampling.LANCZOS)
    bone_f.alpha_composite(logo_rail, (440 - 29, 338 - 29))
    save_targets(bone_f, [
        'c:/DEVops/manzar/public/merch/bone-front.webp',
        'c:/DEVops/manzar/public/assets/merchandise/bone-front.webp'
    ])
    
    print("All card and rail garment targets successfully updated!")

if __name__ == '__main__':
    build_all_cards()
