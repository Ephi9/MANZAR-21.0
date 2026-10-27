"use client";

import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

type GarmentData = [
  id: string,
  name: string,
  kind: RailGarment["kind"],
  color: string,
  tag: string,
  description: string,
  details: string[],
  front: string,
  back: string,
  side: string
];

const RAW_ITEMS: GarmentData[] = [
  [
    "bone-tee",
    "Heavyweight tee · Bone",
    "tee",
    "#EFEBE2",
    "₹699",
    "240 gsm organic cotton with a tonal DHxWHY embroidery on the chest.",
    ["240 gsm", "Regular fit", "Tonal embroidery"],
    "/merch/bone-front.webp",
    "/merch/bone-back.webp",
    "/merch/bone-side.webp",
  ],
  [
    "cc-graphic",
    "Graphic tee · CCgather",
    "tee",
    "#101214",
    "₹699",
    "Black tee with the CCgather wordmark printed front and back.",
    ["240 gsm", "Regular fit", "Screen print"],
    "/merch/cc-front.webp",
    "/merch/cc-back.webp",
    "/merch/cc-side.webp",
  ],
  [
    "hoodie-heather",
    "Hoodie · MANZAR",
    "hoodie",
    "#A0A5AB",
    "₹1,299",
    "Heather fleece hoodie with the official MANZAR stencil logo across the chest.",
    ["400 gsm fleece", "Kangaroo pocket", "Stencil print"],
    "/merch/hoodie-front.webp",
    "/merch/hoodie-back.webp",
    "/merch/hoodie-side.webp",
  ],
];

export const RAIL_DEMO_ITEMS: RailGarment[] = RAW_ITEMS.map(
  ([id, name, kind, color, tag, description, details, front, back, side]) => ({
    id,
    name,
    kind,
    color,
    tag,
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

