import type { MerchProduct } from '@/data/merch-data';

export interface CartItem {
  product: MerchProduct;
  size: string;
  quantity: number;
}

export interface MerchOrderItem {
  product?: {
    id: string;
    name: string;
    price: number;
    colorName?: string;
    images?: {
      front?: string;
      back?: string;
    };
    customBackArtwork?: string;
  };
  size: string;
  quantity: number;
}

export interface MerchOrderRecord {
  id: string;
  orderNumber: string;
  userId?: string | null;
  customerName: string;
  customerRoll: string;
  customerPhone: string;
  customerEmail: string;
  pickupDay: string;
  items: CartItem[] | MerchOrderItem[] | any;
  subtotal: number | string;
  comboDiscount: number | string;
  couponDiscount?: number | string;
  appliedCoupon?: string | null;
  totalAmount: number | string;
  status: 'PENDING' | 'VERIFIED' | 'COLLECTED' | 'CANCELLED';
  paymentProofUrl: string;
  transactionRef?: string | null;
  notes?: string | null;
  createdAt: string | Date;
  timestamp?: string | null;
  user?: {
    name?: string;
    email?: string;
  } | null;
}
