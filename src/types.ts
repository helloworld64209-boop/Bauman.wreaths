export type ProductCategory = 'wreaths' | 'centerpieces' | 'pots';

export interface ProductOption {
  id: string;
  label: string;
  dimensions: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  basePrice: number;
  summary: string;
  description: string;
  materials: string[];
  careTip: string;
  ribbonChoices?: string[];
  options: ProductOption[];
  availabilityNote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  image: string;
  optionLabel: string;
  ribbon?: string;
  yardNote?: string;
  unitPrice: number;
  quantity: number;
}

export interface PickupOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  pickupWindow: string;
  paymentMethod: 'cash' | 'check' | 'venmo';
  notes: string;
  items: CartItem[];
  subtotal: number;
}

export interface CustomRequest {
  id: string;
  createdAt: string;
  name: string;
  contact: string;
  pieceType: string;
  sizeNote: string;
  ribbonNote: string;
  yardItems?: string;
  pickupWindow: string;
  details: string;
}
