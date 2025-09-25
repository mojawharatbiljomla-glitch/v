export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  addresses: string[];
  isAdmin?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingCost: number;
  status: 'قيد المعالجة' | 'تم الشحن' | 'تم التوصيل';
}

export enum Language {
  AR = 'ar',
  FR = 'fr',
  EN = 'en',
}

export enum Currency {
  AED = 'AED',
  USD = 'USD',
  EUR = 'EUR',
}

export interface HomepageSettings {
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    imageUrl: string;
  };
  featuredProductsTitle: string;
}

export type AppState = {
  theme: 'light' | 'dark';
  language: Language;
  currency: Currency;
  cart: CartItem[];
  user: User | null;
  wishlist: number[]; // array of product IDs
  products: Product[];
  categories: Category[];
  homepageSettings: HomepageSettings;
};

export type Action =
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'SET_CURRENCY'; payload: Currency }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_WISHLIST'; payload: number }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }
  | { type: 'UPDATE_HOMEPAGE_SETTINGS'; payload: HomepageSettings }
  | { type: 'SET_CATEGORIES'; payload: Category[] }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string };