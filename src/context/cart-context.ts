import { createContext } from "react";

export type BaseCartProduct = {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  unit?: string;
  category: "session" | "card" | "shop";
  slug?: string;
  image?: string;
};

export type CartLine = {
  item: BaseCartProduct;
  quantity: number;
};

export type CartContextType = {
  items: CartLine[];
  totalCount: number;
  totalPrice: number;
  addToCart: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);