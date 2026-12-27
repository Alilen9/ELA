import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  category?: string;
  colors?: string[];
  sizes?: string[];
  selectedColor?: string;
  selectedSize?: string;
}

interface CartContextProps {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateColor: (id: string, color: string) => void;
  updateSize: (id: string, size: string) => void;
  paymentMethod: "mpesa" | "card" | null;
  setPaymentMethod: (method: "mpesa" | "card") => void;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] =
    useState<"mpesa" | "card" | null>(null);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existingItem = prev.find(
        (i) =>
          i.id === item.id &&
          i.selectedColor === item.selectedColor &&
          i.selectedSize === item.selectedSize
      );

      if (existingItem) {
        return prev.map((i) =>
          i === existingItem
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }

      return [...prev, item];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.max(1, quantity) }
          : i
      )
    );
  };
  const updateColor=(id:string,color:string)=>{
    setItems((prev)=>
      prev.map((i)=>
        i.id===id?{...i,selectedColor:color}:i
      )
    );
  };
  const updateSize = (id: string, size: string) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, selectedSize: size } : i
      )
    );
  };
  return(
    <CartContext.Provider
    value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      updateColor,
      updateSize,
      paymentMethod,
      setPaymentMethod,
    }}
    >
      {children}
    </CartContext.Provider>
  );
};