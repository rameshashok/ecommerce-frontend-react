import type { AuthResponse, Product, Category, Order, User } from '../types/index';

const API_BASE_URL = 'http://localhost:8081/api';

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  // Auth
  async signup(userData: { email: string; password: string; firstName: string; lastName: string }): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return response.json();
  }

  async signin(credentials: { email: string; password: string }): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
  }

  // Products
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      console.log('Products response:', response.status);
      if (!response.ok) throw new Error('Failed to fetch products');
      const text = await response.text();
      console.log('Raw response:', text.substring(0, 200));
      const data = JSON.parse(text);
      console.log('Products data:', data);
      return data;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  }

  async getProduct(id: number): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return response.json();
  }

  async searchProducts(name: string): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products/search?name=${encodeURIComponent(name)}`);
    return response.json();
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return response.json();
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: this.getAuthHeaders(),
    });
    return response.json();
  }

  async createOrder(orderData: { orderItems: { productId: number; quantity: number; price: number }[] }): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(orderData),
    });
    return response.json();
  }
}

export const apiService = new ApiService();