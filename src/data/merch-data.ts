export interface MerchProduct {
  id: string;
  name: string;
  tagline: string;
  category: 'tees' | 'hoodies';
  categoryLabel: string;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice: number;
  discountBadge: string;
  rating: number;
  reviewsCount: number;
  images: {
    front: string;
    back: string;
    side: string;
  };
  gsm: number;
  fit: string;
  fabric: string;
  description: string;
  features: string[];
  careInstructions: string[];
  stockCount: Record<string, number>;
  badge?: string;
  coordinates: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  batch: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  productName: string;
}

export interface SizeMeasurement {
  size: string;
  chestInches: number;
  lengthInches: number;
  shoulderInches: number;
  sleeveInches: number;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  sleeveCm: number;
}

export const MERCH_PRODUCTS: MerchProduct[] = [
  // 1. White Tee: Rendezvous
  {
    id: 'bone-tee',
    name: 'Heavyweight Tee · Resonance Bone',
    tagline: 'Rendezvous × Denim Polygon Graphic',
    category: 'tees',
    categoryLabel: 'Oversized Streetwear Tee',
    colorName: 'Resonance White / Bone',
    colorHex: '#EFEBE2',
    price: 489,
    originalPrice: 1149,
    discountBadge: '57% OFF',
    rating: 4.9,
    reviewsCount: 142,
    images: {
      front: '/merch/white-rendezvous-front.jpg',
      back: '/merch/white-rendezvous-back.jpg',
      side: '/merch/bone-side.webp',
    },
    gsm: 180,
    fit: 'Relaxed Oversized Drop-Shoulder Fit',
    fabric: '180 GSM 100% Super-Combed Ring-Spun Cotton',
    description:
      "Crafted with breathable 180 GSM ecru/white cotton, featuring the black & gold circular MANZAR emblem on the chest and the 'RENDEZVOUS' dictionary definition denim patch graphic on the back. Pre-shrunk and bio-washed for lasting streetwear drape.",
    features: [
      '180 GSM breathable premium single jersey (exclusive standard)',
      'Front: Black & gold circular MANZAR chest emblem',
      'Back: "RENDEZVOUS" dictionary definition graphic with dance silhouette',
      'Thick 1-inch ribbed crewneck collar',
      'Twin-needle reinforced hems & drop shoulder',
      'ICT Mumbai Festival 2026 Commemorative Edition',
    ],
    careInstructions: [
      'Machine wash cold (30°C) inside out',
      'Do not iron directly over the graphic print',
      'Tumble dry low or hang dry in shade',
      'Do not bleach or dry clean',
    ],
    stockCount: {
      S: 18,
      M: 26,
      L: 14,
      XL: 9,
      XXL: 5,
    },
    badge: 'BESTSELLER',
    coordinates: '19.0222° N, 72.8561° E',
  },

  // 2. Black Tee 1: Noise Out
  {
    id: 'cc-graphic',
    name: 'Graphic Tee · Electric Noir',
    tagline: 'Leave The Noise Out × Narcissus Reflection',
    category: 'tees',
    categoryLabel: 'Boxy Fit Graphic Tee',
    colorName: 'Pitch Noir Washed Black',
    colorHex: '#101214',
    price: 489,
    originalPrice: 1149,
    discountBadge: '57% OFF',
    rating: 4.9,
    reviewsCount: 124,
    images: {
      front: '/merch/black-noise-front.jpg',
      back: '/merch/black-noise-back.jpg',
      side: '/merch/cc-side.webp',
    },
    gsm: 180,
    fit: 'Boxy Streetwear Fit with Relaxed Chest',
    fabric: '180 GSM 100% Cotton Washed Jersey (Vintage Fade Finish)',
    description:
      "Pitch noir washed black jersey featuring the official gold circular MANZAR chest emblem on the front and the iconic 'LEAVE THE NOISE OUT' Caravaggio Renaissance reflection poster across the back. Treated with specialized vintage mineral wash for broken-in softness from day one.",
    features: [
      '180 GSM breathable mineral-washed cotton (exclusive standard)',
      'Front: Official gold circular MANZAR chest emblem',
      'Back: "LEAVE THE NOISE OUT" Caravaggio Narcissus fine-art print',
      'Taped neck and reinforced drop-shoulder seams',
      'Custom woven MANZAR 21.0 hem label',
      'ICT Mumbai Festival 2026 Commemorative Edition',
    ],
    careInstructions: [
      'Gentle machine wash inside out in cold water',
      'Cool iron on reverse side only; do not iron on print',
      'Line dry away from direct scorching sun',
      'Do not wring forcefully',
    ],
    stockCount: {
      S: 12,
      M: 30,
      L: 19,
      XL: 11,
      XXL: 7,
    },
    badge: 'TRENDING DROP',
    coordinates: '19.0222° N, 72.8561° E',
  },

  // 3. Black Tee 2: Vague Prism
  {
    id: 'black-tee-vague',
    name: 'Graphic Tee · Vague Prism',
    tagline: 'V A G U E × Faceted Prism Reverie',
    category: 'tees',
    categoryLabel: 'Boxy Fit Graphic Tee',
    colorName: 'Pitch Noir Washed Black',
    colorHex: '#101214',
    price: 489,
    originalPrice: 1149,
    discountBadge: '57% OFF',
    rating: 4.8,
    reviewsCount: 96,
    images: {
      front: '/merch/black-vague-front.jpg',
      back: '/merch/black-vague-back.jpg',
      side: '/merch/cc-side.webp',
    },
    gsm: 180,
    fit: 'Boxy Streetwear Fit with Relaxed Chest',
    fabric: '180 GSM 100% Cotton Washed Jersey (Vintage Fade Finish)',
    description:
      "Pitch noir oversized graphic tee featuring the official gold circular MANZAR chest emblem and the surrealist 'V A G U E' iridescent pastoral prism artwork across the back. Bio-washed for ultimate comfort and drape.",
    features: [
      '180 GSM breathable mineral-washed cotton (exclusive standard)',
      'Front: Official gold circular MANZAR chest emblem',
      'Back: "V A G U E" surrealist prism rock artwork',
      'Reinforced twin-needle stitching and drop shoulder',
      'Custom woven MANZAR 21.0 hem label',
      'ICT Mumbai Festival 2026 Commemorative Edition',
    ],
    careInstructions: [
      'Gentle machine wash inside out in cold water',
      'Cool iron on reverse side; do not iron on prism print',
      'Line dry away from direct scorching sun',
      'Do not wring or dry clean',
    ],
    stockCount: {
      S: 14,
      M: 28,
      L: 20,
      XL: 12,
      XXL: 6,
    },
    badge: 'SURREALIST DROP',
    coordinates: '19.0222° N, 72.8561° E',
  },
];

export const FESTIVAL_HOODIE_PRODUCT: MerchProduct = {
  id: 'hoodie-heather',
  name: 'Signature Hoodie · MANZAR Stencil',
  tagline: 'Heavyweight Commemorative Fleece',
  category: 'hoodies',
  categoryLabel: 'Heavyweight Fleece Hoodie',
  colorName: 'Heather Chrome Grey',
  colorHex: '#A0A5AB',
  price: 649,
  originalPrice: 1299,
  discountBadge: '50% OFF',
  rating: 5.0,
  reviewsCount: 215,
  images: {
    front: '/merch/hoodie-front.webp',
    back: '/merch/hoodie-back.webp',
    side: '/merch/hoodie-side.webp',
  },
  gsm: 400,
  fit: 'Ultra-Heavy Oversized Streetwear Silhouette',
  fabric: '400 GSM Brushed Fleece (80% Cotton / 20% Poly for zero shrinkage)',
  description:
    'The crown jewel of MANZAR 21.0. Heavyweight 400 GSM brushed fleece engineered to survive chilly fest nights. Features the official stencil logo printed across the chest, double-layered hood with metallic aglets, and deep kangaroo pouch.',
  features: [
    '400 GSM ultra-heavyweight brushed interior fleece',
    'Double-lined hood with custom metal-tipped drawstrings',
    'Roomy seamless kangaroo front pocket',
    'Heavy 2x2 ribbed spandex cuffs and bottom band',
    'High-density MANZAR Stencil chest print',
  ],
  careInstructions: [
    'Wash inside out in cold water',
    'Do not tumble dry on high heat',
    'Reshape while damp and dry flat',
    'Iron on low heat if needed, avoiding prints',
  ],
  stockCount: {
    S: 8,
    M: 15,
    L: 8,
    XL: 6,
    XXL: 3,
  },
  badge: '50% MEGA FEST DROP',
  coordinates: '19.0222° N, 72.8561° E',
};

export const TEE_SIZE_CHART: SizeMeasurement[] = [
  { size: 'S', chestInches: 40, lengthInches: 28, shoulderInches: 20, sleeveInches: 8.5, chestCm: 102, lengthCm: 71, shoulderCm: 51, sleeveCm: 22 },
  { size: 'M', chestInches: 42, lengthInches: 29, shoulderInches: 21, sleeveInches: 9.0, chestCm: 107, lengthCm: 74, shoulderCm: 53, sleeveCm: 23 },
  { size: 'L', chestInches: 44, lengthInches: 30, shoulderInches: 22, sleeveInches: 9.5, chestCm: 112, lengthCm: 76, shoulderCm: 56, sleeveCm: 24 },
  { size: 'XL', chestInches: 46, lengthInches: 31, shoulderInches: 23, sleeveInches: 10.0, chestCm: 117, lengthCm: 79, shoulderCm: 58, sleeveCm: 25 },
  { size: 'XXL', chestInches: 48, lengthInches: 32, shoulderInches: 24, sleeveInches: 10.5, chestCm: 122, lengthCm: 81, shoulderCm: 61, sleeveCm: 27 },
];

export const HOODIE_SIZE_CHART: SizeMeasurement[] = [
  { size: 'S', chestInches: 42, lengthInches: 27, shoulderInches: 21, sleeveInches: 24.5, chestCm: 107, lengthCm: 69, shoulderCm: 53, sleeveCm: 62 },
  { size: 'M', chestInches: 44, lengthInches: 28, shoulderInches: 22, sleeveInches: 25.0, chestCm: 112, lengthCm: 71, shoulderCm: 56, sleeveCm: 64 },
  { size: 'L', chestInches: 46, lengthInches: 29, shoulderInches: 23, sleeveInches: 25.5, chestCm: 117, lengthCm: 74, shoulderCm: 58, sleeveCm: 65 },
  { size: 'XL', chestInches: 48, lengthInches: 30, shoulderInches: 24, sleeveInches: 26.0, chestCm: 122, lengthCm: 76, shoulderCm: 61, sleeveCm: 66 },
  { size: 'XXL', chestInches: 50, lengthInches: 31, shoulderInches: 25, sleeveInches: 26.5, chestCm: 127, lengthCm: 79, shoulderCm: 64, sleeveCm: 67 },
];

export const MERCH_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aryan S.',
    role: 'Chemical Engineering',
    batch: "Class of '25",
    rating: 5,
    comment:
      'The 400 GSM hoodie is unreal quality. You usually pay ₹2,500+ for something this heavy on Represent or Souled Store. Best fest merch ICT has ever dropped.',
    date: '2 days ago',
    verified: true,
    productName: 'Signature Hoodie · MANZAR Stencil',
  },
  {
    id: 'rev-2',
    author: 'Tanvi K.',
    role: 'Pharmaceutical Tech',
    batch: "Class of '26",
    rating: 5,
    comment:
      "Picked the Resonance Bone tee in size L for an oversized fit. The ecru tone is clean, neck ribbing doesn't sag, and print looks fire in daylight.",
    date: '3 days ago',
    verified: true,
    productName: 'Heavyweight Tee · Resonance Bone',
  },
  {
    id: 'rev-3',
    author: 'Devansh P.',
    role: 'Dyestuff & Intermediates',
    batch: "Class of '24",
    rating: 5,
    comment:
      'Electric Noir graphic tee has that legit acid wash vibe. Fabric has great drape and feels super breathable even in crowded auditorium nights.',
    date: '5 days ago',
    verified: true,
    productName: 'Graphic Tee · Electric Noir',
  },
  {
    id: 'rev-4',
    author: 'Meera N.',
    role: 'Oils & Surfactants',
    batch: "Class of '25",
    rating: 4.8,
    comment:
      'Loved the smooth pre-order process. Locked in my piece early and collected it directly at the ICT lounge on fest day 1. Super smooth experience.',
    date: '1 week ago',
    verified: true,
    productName: 'Signature Hoodie · MANZAR Stencil',
  },
];

export const MERCH_FAQS = [
  {
    question: 'How does festival merch pre-order & pickup work?',
    answer:
      'Select your pieces and place your pre-order online to lock in your drop. You receive an instant Digital Order Pass with your unique Pass ID. During MANZAR festival dates, head to the official Merch Lounge at the ICT Mumbai Main Foyer, present your pass at the collection desk, and pick up your pieces.',
  },
  {
    question: 'Can I try on or exchange my size at the counter?',
    answer:
      'Yes! We keep a dedicated fitting and exchange buffer at the counter. If you feel you need a size up or down when collecting, our team will exchange it on the spot subject to availability.',
  },
  {
    question: 'Can students from other colleges or alumni reserve merch?',
    answer:
      'Absolutely! MANZAR 21.0 welcomes visitors from all participating colleges across India as well as ICT Mumbai alumni. Simply enter your college name or alumni year in the reservation form.',
  },
  {
    question: 'What happens if I miss festival pickup?',
    answer:
      'Reserved orders are held until 6:00 PM on the final day of the festival (Day 3). Unclaimed pieces will then be released to the general spot-sale queue.',
  },
  {
    question: 'Are there bundle discounts or coupon codes?',
    answer:
      'Yes! Use code MANZAR10 for an extra 10% off your entire order, or grab the Festival Power Combo (Hoodie + Any T-shirt) to automatically unlock maximum festival savings and a complimentary sticker pack.',
  },
];
