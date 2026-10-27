import { Metadata } from 'next';
import { MerchClient } from './MerchClient';

export const metadata: Metadata = {
  title: 'Official Festival Merchandise | MANZAR 21.0',
  description:
    'Explore the exclusive MANZAR 21.0 festival merchandise. Interactive 3D clothing rail gallery featuring premium heavyweight hoodies, oversized tees, knitwear, and limited commemorative drops for ICT Mumbai.',
  keywords: [
    'MANZAR 21.0 Merch',
    'ICT Mumbai Merchandise',
    'Festival T-Shirt',
    'MANZAR Hoodie',
    'College Fest Merch',
    'Streetwear Drop',
  ],
};

export default function MerchPage() {
  return <MerchClient />;
}
