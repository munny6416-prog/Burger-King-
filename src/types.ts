export type Category = 'burgers' | 'sides' | 'drinks' | 'desserts';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  isFeatured?: boolean;
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  role: 'user' | 'admin';
  createdAt: any;
}

export interface Order {
  id?: string;
  userId: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  address: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: any;
}
