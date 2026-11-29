'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  Upload,
  Check,
  AlertCircle,
  Trash2,
  ShoppingBag,
} from 'lucide-react';
import { MerchProduct } from '@/data/merch-data';
import { useMerchCart } from '@/components/merch/MerchCartContext';

type BaseColor = 'white' | 'black';
type ViewAngle = 'back' | 'front';
type TeeSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export function MerchCustomizerSection() {
  const { addToCart, setIsCartOpen } = useMerchCart();

  const [baseColor, setBaseColor] = useState<BaseColor>('black');
  const [viewAngle, setViewAngle] = useState<ViewAngle>('back');
  const [selectedSize, setSelectedSize] = useState<TeeSize>('L');
  const [customPng, setCustomPng] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Actual authentic t-shirt photos: front and 100% clean plain back
  const frontImage =
    baseColor === 'white'
      ? '/merch/bone-front.webp'
      : '/merch/cc-front.webp';

  const plainBackImage =
    baseColor === 'white'
      ? '/merch/clean-blank-bone-back-v2.webp'
      : '/merch/clean-blank-black-back-v2.webp';

  const handleFile = (file: File) => {
    setErrorMessage(null);

    // 1. Strict PNG Format Verification
    const isPngMime = file.type === 'image/png';
    const hasPngExt = file.name.toLowerCase().endsWith('.png');

    if (!isPngMime && !hasPngExt) {
      setErrorMessage('Invalid file format. Only PNG images (.png) are supported for the custom A4 back print.');
      return;
    }

    // 2. File size limit (15MB)
    if (file.size > 15 * 1024 * 1024) {
      setErrorMessage('File size exceeds 15MB limit. Please upload a lighter PNG.');
      return;
    }

    // 3. Read image and strictly verify true A4 Aspect Ratio (1:1.414 / ~0.707)
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      const img = new window.Image();
      img.onload = () => {
        const { width, height } = img;
        // In portrait A4: height > width and ratio height / width ≈ 1.414 (tolerance 10%)
        // Also support landscape if user intends portrait printing
        const minDim = Math.min(width, height);
        const maxDim = Math.max(width, height);
        const aspect = maxDim / minDim;
        const targetA4Aspect = Math.SQRT2; // 1.4142

        // Reject if aspect ratio deviates significantly (> 18%) from standard A4 proportions (1:1.414)
        const deviation = Math.abs(aspect - targetA4Aspect);
        if (deviation > 0.25) {
          setErrorMessage(
            `Artwork rejected: Image aspect ratio (${width}×${height}) is not A4 proportions (1:1.414). Please upload an A4 size PNG design.`
          );
          return;
        }

        // Downsample oversized A4 PNGs so checkout payload stays well under serverless limits
        let finalDataUrl = dataUrl;
        try {
          const MAX_DIM = 1400;
          if (maxDim > MAX_DIM || dataUrl.length > 900_000) {
            const scale = Math.min(1, MAX_DIM / maxDim);
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              const optimizedPng = canvas.toDataURL('image/png');
              if (optimizedPng && optimizedPng.length < finalDataUrl.length) {
                finalDataUrl = optimizedPng;
              }
            }
          }
        } catch {
          // Keep original dataUrl if canvas optimization fails
        }

        // Verified A4 PNG
        setCustomPng(finalDataUrl);
        setFileName(file.name);
        setImageDimensions({ width, height });
        setViewAngle('back');
      };
      img.onerror = () => {
        setErrorMessage('Failed to decode image dimensions. Please provide a valid PNG.');
      };
      img.src = dataUrl;
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read image file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleRemoveArtwork = () => {
    setCustomPng(null);
    setFileName('');
    setImageDimensions(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddToCart = () => {
    if (!customPng) {
      setErrorMessage('Please upload your choice of A4 design (PNG only) to customize your back print.');
      setViewAngle('back');
      return;
    }

    const colorLabel = baseColor === 'white' ? 'Resonance Bone' : 'Pitch Noir';
    const customProduct: MerchProduct = {
      id: `custom-a4-${baseColor}-${Date.now().toString(36)}`,
      name: `Custom A4 Print Tee · ${colorLabel}`,
      tagline: 'Custom Bespoke A4 Back Print × Official Front Emblem',
      category: 'tees',
      categoryLabel: 'Custom Bespoke Tee',
      colorName: baseColor === 'white' ? 'Resonance White / Bone' : 'Pitch Noir Washed Black',
      colorHex: baseColor === 'white' ? '#EFEBE2' : '#101214',
      price: 300,
      originalPrice: 599,
      discountBadge: '50% OFF',
      rating: 5.0,
      reviewsCount: 1,
      images: {
        front: frontImage,
        back: customPng, // Store custom back print once to keep payload compact
        side: baseColor === 'white' ? '/merch/bone-side.webp' : '/merch/cc-side.webp',
      },
      customArtworkFileName: fileName || 'custom-artwork.png',
      gsm: 180,
      fit: 'Relaxed Oversized Drop-Shoulder Fit',
      fabric: '180 GSM 100% Super-Combed Ring-Spun Cotton',
      description: `Bespoke MANZAR 21.0 Tee on ${colorLabel} base with official chest emblem on the front and custom client A4 back print.`,
      features: [
        '180 GSM breathable combed cotton',
        'Front: Official MANZAR festival chest emblem (Standard)',
        `Back: Client Custom A4 Print (${fileName || 'Custom PNG'})`,
        'High-density Direct-to-Garment (DTG) print on demand',
        'Eligible for 10% OFF festival perk on any 3 tees',
      ],
      careInstructions: [
        'Machine wash cold inside out',
        'Do not iron directly over the custom back print',
      ],
      stockCount: { S: 50, M: 50, L: 50, XL: 50, XXL: 50 },
      badge: 'BESPOKE CUSTOM',
      coordinates: '19.0222° N, 72.8561° E',
    };

    addToCart(customProduct, selectedSize, 1);
    setSuccessToast(`Added Custom ${colorLabel} Tee (Size ${selectedSize}) to your bag!`);
    setTimeout(() => {
      setSuccessToast(null);
      setIsCartOpen(true);
    }, 900);
  };

  return (
    <section id="custom-studio" className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 scroll-mt-28">
      {/* Studio Header: Strict Dual-Tone Monochrome */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            Design Your <span className="text-white">Custom A4 Tee</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
            Upload your choice of A4 design (PNG only) for the back print over a base white or black tee. The front remains the official MANZAR festival emblem.
          </p>
        </div>

        {/* Price Pill */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end">
              <span className="text-xs font-mono text-zinc-500 line-through">₹599</span>
              <span className="text-2xl font-black text-white font-heading">₹300</span>
            </div>
            <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
              50% OFF · Includes Custom Printing
            </span>
          </div>
        </div>
      </div>

      {/* Main Studio Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Authentic T-Shirt Preview Canvas (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          {/* Angle Switcher Controls */}
          <div className="w-full flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setViewAngle('front')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                  viewAngle === 'front'
                    ? 'bg-white text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Front View (Fixed)
              </button>
              <button
                type="button"
                onClick={() => setViewAngle('back')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  viewAngle === 'back'
                    ? 'bg-white text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Back View (Custom A4)</span>
                {customPng && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </button>
            </div>
          </div>

          {/* Realistic T-Shirt Mockup Canvas Container */}
          <div className="relative w-full max-w-120 aspect-4/5 rounded-3xl border border-white/10 bg-linear-to-b from-neutral-900/80 via-black to-neutral-950 p-4 sm:p-6 flex items-center justify-center overflow-hidden shadow-2xl backdrop-blur-xl group">
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 pointer-events-none opacity-20 blur-3xl bg-white/5 transition-opacity" />

            {/* FRONT VIEW: Real T-Shirt Front Photo */}
            {viewAngle === 'front' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center animate-fadeIn">
                <div className="relative w-[90%] h-[90%]">
                  <Image
                    src={frontImage}
                    alt={`Base ${baseColor} tee front`}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
                    priority
                  />
                </div>
              </div>
            )}

            {/* BACK VIEW: 100% EMPTY TEE INITIALLY, REALISTIC A4 BLEND WHEN UPLOADED */}
            {viewAngle === 'back' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center animate-fadeIn select-none">
                {/* 1. Authentic Plain T-Shirt Garment (No Graphic Initially) */}
                <div className="relative w-[90%] h-[90%] flex items-center justify-center">
                  <Image
                    src={plainBackImage}
                    alt={`Base ${baseColor} tee clean back garment`}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
                    unoptimized
                    priority
                  />

                  {/* 2. Realistic A4 Print Layer Positioned Exactly in the Official Print Zone */}
                  <div className="absolute top-[24.6%] left-[31.6%] w-[36.8%] h-[33.2%] flex items-center justify-center pointer-events-none overflow-hidden">
                    {customPng ? (
                      <div className="relative w-full h-full">
                        {/* Custom Client Artwork rendered with realistic DTG textile blending & fabric crease overlay */}
                        <div className="relative w-full h-full">
                          <Image
                            src={customPng}
                            alt="Custom A4 Back Artwork"
                            fill
                            className={`object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${
                              baseColor === 'black' ? 'mix-blend-screen opacity-95' : 'mix-blend-multiply opacity-90'
                            }`}
                            unoptimized
                          />
                        </div>

                        {/* Photorealistic Screen-Print Cloth & Crease Texture Overlay */}
                        <div
                          className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30 bg-linear-to-b from-white/20 via-transparent to-black/50"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 1px, transparent 1px, transparent 2px)',
                          }}
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Customizer Controls (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* STEP 1: Base T-Shirt Color */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                1. Select Base T-Shirt
              </span>
              <span className="text-xs font-mono text-zinc-400">
                {baseColor === 'white' ? 'Resonance Bone (White)' : 'Pitch Noir (Black)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Black Tee Option */}
              <button
                type="button"
                onClick={() => setBaseColor('black')}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  baseColor === 'black'
                    ? 'border-white/40 bg-white/10 shadow-lg'
                    : 'border-white/10 bg-black/40 hover:border-white/20'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-[#101214] border border-white/20 shrink-0 shadow-inner" />
                <div>
                  <div className="text-xs font-bold text-white">Pitch Noir</div>
                  <div className="text-[10px] text-zinc-400">Mineral Black 180 GSM</div>
                </div>
                {baseColor === 'black' && <Check className="w-4 h-4 text-white ml-auto shrink-0" />}
              </button>

              {/* White Tee Option */}
              <button
                type="button"
                onClick={() => setBaseColor('white')}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  baseColor === 'white'
                    ? 'border-white/40 bg-white/10 shadow-lg'
                    : 'border-white/10 bg-black/40 hover:border-white/20'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-[#EFEBE2] border border-black/20 shrink-0 shadow-inner" />
                <div>
                  <div className="text-xs font-bold text-white">Resonance Bone</div>
                  <div className="text-[10px] text-zinc-400">Ecru White 180 GSM</div>
                </div>
                {baseColor === 'white' && <Check className="w-4 h-4 text-white ml-auto shrink-0" />}
              </button>
            </div>
          </div>

          {/* STEP 2: Dedicated Single Upload Zone */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                2. Upload A4 Back Print
              </span>
              <span className="text-[10px] font-mono bg-white/5 border border-white/10 text-zinc-400 px-2 py-0.5 rounded">
                PNG ONLY
              </span>
            </div>

            {/* Hidden native file input */}
            <input
              id="custom-a4-file-input"
              ref={fileInputRef}
              type="file"
              accept=".png,image/png"
              onChange={handleFileChange}
              className="hidden"
            />

            {customPng ? (
              /* Uploaded State Card */
              <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-black/60 border border-white/10 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image src={customPng} alt="Preview" width={32} height={32} unoptimized className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate max-w-50">{fileName}</p>
                    <span className="text-[10px] font-mono text-zinc-300 flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" /> PNG Verified · A4 Aspect Ratio Validated
                    </span>
                    {imageDimensions && (
                      <span className="text-[9px] font-mono text-zinc-500 block">
                        {imageDimensions.width} × {imageDimensions.height} px
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-mono font-semibold transition-colors cursor-pointer"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveArtwork}
                    aria-label="Remove artwork"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* Single Drag & Drop Upload Zone */
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-5 text-center transition-all cursor-pointer group ${
                  isDragging
                    ? 'border-white/60 bg-black/60'
                    : 'border-white/15 hover:border-white/30 bg-black/30 hover:bg-black/50'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-zinc-400 group-hover:text-white group-hover:bg-white/10 mx-auto flex items-center justify-center mb-2 transition-colors">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-white transition-colors">
                  Click to Browse or Drag & Drop PNG
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Upload your full-res A4 design. Strictly verified for A4 dimensions.
                </p>
                <div className="mt-2 inline-flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                  <span>A4 Proportions (1:1.414)</span>
                  <span>·</span>
                  <span>Max 15MB</span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/20 text-white text-xs flex items-center gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-white" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* STEP 3: Size Selection */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                3. Select Size
              </span>
              <span className="text-xs font-mono text-zinc-400">Streetwear Drop Cut</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {(['S', 'M', 'L', 'XL', 'XXL'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-white text-black shadow-md'
                      : 'bg-black/40 text-zinc-400 hover:text-white border border-white/10 hover:border-white/25'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Success Feedback Toast */}
          {successToast && (
            <div className="p-3.5 rounded-xl bg-white text-black border border-white text-xs font-mono font-bold flex items-center gap-2 animate-fadeIn shadow-lg">
              <Check className="w-4 h-4 text-black shrink-0" />
              <span>{successToast}</span>
            </div>
          )}

          {/* Add to Bag CTA */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full py-4 rounded-2xl bg-white text-black hover:bg-neutral-200 font-extrabold text-xs uppercase tracking-wider transition-all duration-200 shadow-xl cursor-pointer flex items-center justify-center gap-2.5"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {customPng
                ? `Add Custom Tee to Bag · ₹300`
                : 'Upload A4 PNG Artwork to Customize · ₹300'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
