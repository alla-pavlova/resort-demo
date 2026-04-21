import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CartContext, type CartContextType } from "./cart-context";
import { getItemById } from "../data/shopItems";
import { shopProducts } from "../data/shopData";

type BaseCartProduct = {
  id: string;
  title: string;
  subtitle?: string;
  price: number;
  unit?: string;
  category: "session" | "card" | "shop";
  slug?: string;
  image?: string;
};

type CartRow = {
  item: BaseCartProduct;
  quantity: number;
};

const CART_STORAGE_KEY = "ALLSANUM-unified-cart";

function getShopProductById(id: string) {
  return shopProducts.find((product) => String(product.id) === id);
}

function normalizeShopProduct(product: (typeof shopProducts)[number]): BaseCartProduct {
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

function resolveCartItem(id: string): BaseCartProduct | null {
  const healthItem = getItemById(id);

  if (healthItem) {
    return {
      id: String(healthItem.id),
      title: healthItem.title,
      subtitle: healthItem.subtitle,
      price: healthItem.price,
      unit: healthItem.unit,
      category: healthItem.category,
    };
  }

  const shopProduct = getShopProductById(id);

  if (shopProduct) {
    return normalizeShopProduct(shopProduct);
  }

  return null;
}

type StoredCartRow = {
  item: BaseCartProduct;
  quantity: number;
};

function readStoredCart(): StoredCartRow[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartRow[]>(() => readStoredCart());

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (id: string) => {
    const resolvedItem = resolveCartItem(String(id));
    if (!resolvedItem) return;

    setItems((prev) => {
      const existing = prev.find((row) => row.item.id === resolvedItem.id);

      if (existing) {
        return prev.map((row) =>
          row.item.id === resolvedItem.id
            ? { ...row, quantity: row.quantity + 1 }
            : row
        );
      }

      return [...prev, { item: resolvedItem, quantity: 1 }];
    });
  };

  const decreaseQuantity = (id: string) => {
    setItems((prev) =>
      prev
        .map((row) =>
          row.item.id === String(id)
            ? { ...row, quantity: row.quantity - 1 }
            : row
        )
        .filter((row) => row.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((row) => row.item.id !== String(id)));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = useMemo(
    () => items.reduce((sum, row) => sum + row.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, row) => sum + row.item.price * row.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextType>(
    () => ({
      items,
      totalCount,
      totalPrice,
      addToCart,
      decreaseQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totalCount, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}