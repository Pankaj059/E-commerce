import { create } from "zustand";

export type Product = {
  id: number;
  title: string;
  description: string;
  price: string;
  images: string[]
};
type CartStore = {
  cart: Product[];
  addToCart: (product: Product) => void;
  RemoveFromCart: (id: number) => void;
  isInCart: (id: number) => boolean;
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  addToCart: (product) => {
    const { cart } = get();
    if (!cart.find((item) => item.id === product.id)) {
      set({ cart: [...cart, product] });
    }
  },
  isInCart: (id) => {
    return get().cart.some((item) => item.id === id);
  },
  RemoveFromCart: (id) => {
    const { cart } = get();
    set({ cart: cart.filter((item) => item.id !== id) });
  },
}));
