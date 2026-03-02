export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  whatsapp_message: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: CartItem[];
  total: number;
  status: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  email: string;
}
