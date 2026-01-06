export type User = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'USER' | 'ADMIN';
}

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl: string;
  categoryId: number;
  category?: Category;
}

export type Category = {
  id: number;
  name: string;
  description: string;
}

export type Order = {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  orderItems: OrderItem[];
}

export type OrderItem = {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  product?: Product;
}

export type CartItem = {
  product: Product;
  quantity: number;
}

export type AuthResponse = {
  token: string;
  user: User;
}