"use client";

import React from "react";
import InfiniteGallery from "@/components/ui/3d-gallery-photography";

export default function DemoOne() {
  const sampleImages = [
    {
      src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      alt: "Festival Lights & Arena Spectacle",
    },
    {
      src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
      alt: "Concert Euphoria",
    },
    {
      src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
      alt: "Live Acoustic & Band Showcase",
    },
    {
      src: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80",
      alt: "Dynamic Choreography",
    },
    {
      src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      alt: "Vogue & Fashion Runway",
    },
    {
      src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80",
      alt: "Creative Art & Canvas Retreat",
    },
    {
      src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
      alt: "Open Mic & Spoken Word",
    },
    {
      src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
      alt: "Ceremonial Stage Illuminations",
    },
  ];

  return (
    <main className="min-h-screen h-full w-full bg-black relative overflow-hidden">
      <InfiniteGallery
        images={sampleImages}
        speed={1.2}
        zSpacing={3}
        visibleCount={8}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full rounded-lg overflow-hidden"
      />
      <div className="h-screen inset-0 pointer-events-none fixed flex flex-col items-center justify-center text-center px-4 mix-blend-exclusion text-white z-10">
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-zinc-300 mb-2">
          MANZAR 21.0 Visual Archive
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight font-black">
          <span className="italic">KALEIDOSCOPE</span>
        </h1>
        <p className="text-xs sm:text-sm tracking-widest uppercase font-mono mt-3 text-zinc-400">
          3D Infinite Photographic Experience
        </p>
      </div>

      <div className="text-center fixed bottom-8 left-0 right-0 font-mono uppercase text-[11px] font-semibold text-zinc-400 z-10 pointer-events-none space-y-1">
        <p>Use mouse wheel, arrow keys, or touch to navigate</p>
        <p className="opacity-60 text-[10px]">
          Auto-play resumes after 3 seconds of inactivity • Hover on images for cloth wave effect
        </p>
      </div>
    </main>
  );
}
