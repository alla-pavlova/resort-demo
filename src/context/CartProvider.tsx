import { useEffect, useMemo, useState, type ReactNode } from "react";
import { getItemById } from "../data/shopItems";
import { shopProducts } from "../data/shopData";
import {
  CartContext,
  type CartContextType,
  type CartLine,
  type BaseCartProduct,
} from "./cart-context";

const STORAGE_KEY = "ALLSANUM-cart";

type StoredCartItem = {
  id: string;
  quantity: number;
};

function getShopProductById(id: string) {
  return shopProducts.find((product) => String(product.id) === String(id));
}

function normalizeShopProduct(
  product: (typeof shopProducts)[number]
): BaseCartProduct {
  return {
    id: String(product.id),
    title: product.title,
    subtitle: "Товар магазину",
    price: product.price,
    unit: "",
    category: "shop",
    slug: product.slug,
    image: product.image,
  };
}

function resolveItemById(id: string): BaseCartProduct | null {
  const baseItem = getItemById(String(id));

  if (baseItem) {
    return {
      id: String(baseItem.id),
      title: baseItem.title,
      subtitle: baseItem.subtitle,
      price: baseItem.price,
      unit: baseItem.unit,
      category: baseItem.category,
    };
  }

  const shopProduct = getShopProductById(String(id));

  if (shopProduct) {
    return normalizeShopProduct(shopProduct);
  }

  return null;
}

function getInitialCart(): CartLine[] {
  if (typeof window === "undefined") return [];

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed: StoredCartItem[] = JSON.parse(raw);

    return parsed
      .map(({ id, quantity }) => {
        const item = resolveItemById(id);
        if (!item) return null;
        return { item, quantity };
      })
      .filter(Boolean) as CartLine[];
  } catch (error) {
    console.error("Помилка читання корзини:", error);
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(getInitialCart);

  useEffect(() => {
    const serialized: StoredCartItem[] = items.map(({ item, quantity }) => ({
      id: String(item.id),
      quantity,
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  }, [items]);

  const addToCart = (itemId: string) => {
    const item = resolveItemById(String(itemId));
    if (!item) return;

    setItems((prev) => {
      const existing = prev.find(
        (line) => String(line.item.id) === String(itemId)
      );

      if (existing) {
        return prev.map((line) =>
          String(line.item.id) === String(itemId)
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }

      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) =>
      prev.filter((line) => String(line.item.id) !== String(itemId))
    );
  };

  const decreaseQuantity = (itemId: string) => {
    setItems((prev) =>
      prev
        .map((line) =>
          String(line.item.id) === String(itemId)
            ? { ...line, quantity: line.quantity - 1 }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalCount = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, line) => sum + line.item.price * line.quantity, 0),
    [items]
  );

  const value: CartContextType = {
    items,
    totalCount,
    totalPrice,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}