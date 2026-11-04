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
    "₹280",
    "₹599",
    "53% OFF",
    "180 GSM ecru cotton with black & gold chest emblem and 'RENDEZVOUS' denim polygon back graphic.",
    ["180 GSM", "Oversized fit", "Rendezvous Back Graphic", "53% Festival Discount"],
    "/assets/merchandise/white-rendezvous-front.png",
    "/assets/merchandise/white-rendezvous-back.png",
    "/assets/merchandise/bone-side.webp",
  ],
  [
    "cc-graphic",
    "Graphic Tee · Electric Noir",
    "tee",
    "#101214",
    "₹280",
    "₹599",
    "53% OFF",
    "180 GSM washed black jersey with gold chest crest and 'LEAVE THE NOISE OUT' Caravaggio back art.",
    ["180 GSM", "Boxy fit", "Caravaggio Narcissus Back", "53% Festival Discount"],
    "/assets/merchandise/black-noise-front.png",
    "/assets/merchandise/black-noise-back.png",
    "/assets/merchandise/cc-side.webp",
  ],
  [
    "black-tee-vague",
    "Graphic Tee · Vague Prism",
    "tee",
    "#101214",
    "₹280",
    "₹599",
    "53% OFF",
    "180 GSM pitch noir washed jersey with gold chest crest and surrealist 'V A G U E' prism rock back art.",
    ["180 GSM", "Drop shoulder", "V A G U E Prism Back", "53% Festival Discount"],
    "/assets/merchandise/black-vague-front.png",
    "/assets/merchandise/black-vague-back.png",
    "/assets/merchandise/cc-side.webp",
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
        hanger="silver"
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

