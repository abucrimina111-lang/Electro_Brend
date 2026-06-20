export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  price: number; // in Uzbek Soums (UZS)
  image: string; // or beautiful SVG representation
  rating: number;
  reviewsCount: number;
  amps?: string; // Amperage
  volts?: string; // Voltage
  poles?: string; // Kutblar soni (e.g., 1P, 2P, 3P, 4P)
  description: string;
  features: string[];
  stock: number;
  isPopular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryType: 'delivery' | 'pickup';
  paymentMethod: 'payme' | 'click' | 'cash';
  items: CartItem[];
  totalPrice: number;
  date: string;
  status: 'pending' | 'assembling' | 'delivered';
}

export type Category = 'all' | 'mcb' | 'protection' | 'automatic' | 'smart' | 'power';
