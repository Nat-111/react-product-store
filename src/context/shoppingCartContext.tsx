import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ShoppingCart } from "../components/ShoppingCart";

/* ================= TYPES ================= */
type ShoppingCartProviderProps = {
  children: ReactNode;
};

type CartItem = {
  id: number;
  quantity: number;
};

type ShoppingCartContextType = {
  openCart: () => void;
  closeCart: () => void;
  cartItems: CartItem[];
  cartQuantity: number;
  getItemQuantity: (id: number) => number;
  increaseCartQuantity: (id: number) => void;
  decreaseCartQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
};

/* ================= CONTEXT ================= */
const ShoppingCartContext = createContext({} as ShoppingCartContextType);

export function useShoppingCart() {
  return useContext(ShoppingCartContext);
}

/* ================= PROVIDER ================= */
export function ShoppingCartProvider({ children }: ShoppingCartProviderProps) {
  // ✅ FIXED: Safe localStorage parsing (no more crashes!)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("cart");
      if (!stored) return [];
      
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];
      
      // Filter valid items only (prevents corrupted data)
      return parsed.filter((item): item is CartItem => 
        typeof item.id === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
      );
    } catch (error) {
      console.warn("Corrupted cart data in localStorage, resetting:", error);
      localStorage.removeItem("cart"); // Clean up bad data
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);

  /* ================= SIDE EFFECTS ================= */
  // ✅ Save to localStorage safely
  useEffect(() => {
    if (cartItems.length === 0) {
      localStorage.removeItem("cart");
    } else {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  // ✅ Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // ✅ ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  /* ================= FUNCTIONS ================= */
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const getItemQuantity = (id: number): number => {
    return cartItems.find(i => i.id === id)?.quantity || 0;
  };

  const increaseCartQuantity = (id: number) => {
    setCartItems(items => {
      const existingItem = items.find(i => i.id === id);
      if (!existingItem) {
        return [...items, { id, quantity: 1 }];
      }
      return items.map(i =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      );
    });
  };

  const decreaseCartQuantity = (id: number) => {
    setCartItems(items => {
      const existingItem = items.find(i => i.id === id);
      if (existingItem?.quantity === 1) {
        return items.filter(i => i.id !== id);
      }
      return items.map(i =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(items => items.filter(i => i.id !== id));
  };

  return (
    <ShoppingCartContext.Provider
      value={{
        openCart,
        closeCart,
        cartItems,
        cartQuantity,
        getItemQuantity,
        increaseCartQuantity,
        decreaseCartQuantity,
        removeFromCart,
      }}
    >
      {children}
      {isOpen && <ShoppingCart key="shopping-cart" />}
    </ShoppingCartContext.Provider>
  );
}