"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

type GarmentData = [
  id: string,
  name: string,
  kind: RailGarment["kind"],
  color: string,
  tag: string,
  originalPrice: string,
  discount: string,
  description: string,
  details: string[],
  front: string,
  back: string,
  side: string
];

const RAW_ITEMS: GarmentData[] = [
  [
    "bone-tee",
    "Heavyweight Tee · Resonance Bone",
    "tee",
    "#EFEBE2",
    "₹489",
    "₹1,149",
    "57% OFF",
    "180 gsm ecru cotton with 'HIGH VOLTAGE STATE OF MIND' chest stamp and 'WHERE THE BEAT DROPS, THE WORLD STOPS' back print.",
    ["180 gsm", "Oversized fit", "Minimal screenprint", "57% Festival Discount"],
    "/merch/bone-front.webp",
    "/merch/bone-back.webp",
    "/merch/bone-side.webp",
  ],
  [
    "cc-graphic",
    "Graphic Tee · Electric Noir",
    "tee",
    "#101214",
    "₹489",
    "₹1,149",
    "57% OFF",
    "Washed black jersey with 'SYNTHETIC LIGHTS · RAW ELECTRICITY' chest print and 'VOLUME UP. REALITY DOWN.' back anthem.",
    ["180 gsm", "Boxy fit", "Minimalist print", "57% Festival Discount"],
    "/merch/cc-front.webp",
    "/merch/cc-back.webp",
    "/merch/cc-side.webp",
  ],
  [
    "hoodie-heather",
    "Hoodie · MANZAR",
    "hoodie",
    "#A0A5AB",
    "₹649",
    "₹1,299",
    "50% OFF",
    "Heather fleece hoodie with the official MANZAR stencil logo across the chest.",
    ["400 gsm fleece", "Kangaroo pocket", "Stencil print", "50% Festival Discount"],
    "/merch/hoodie-front.webp",
    "/merch/hoodie-back.webp",
    "/merch/hoodie-side.webp",
  ],
];

export const RAIL_DEMO_ITEMS: RailGarment[] = RAW_ITEMS.map(
  ([id, name, kind, color, tag, originalPrice, discount, description, details, front, back, side]) => ({
    id,
    name,
    kind,
    color,
    tag,
    originalPrice,
    discount,
    description,
    details,
    image: front,
    backImage: back,
    sideImage: side,
  })
);

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <div data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="Official drop · Three pieces on the rail"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={autoplay}
        action={
          <button type="button" className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none">
            Shop the edit
          </button>
        }
      />
    </div>
  );
}

