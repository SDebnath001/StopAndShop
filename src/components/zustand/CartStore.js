import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],

  addToCart: (product) => {
    const existing = get().cartItems.find((item) => item._id === product._id);
    if (existing) return;

    const updatedCart = [...get().cartItems, product];
    set({ cartItems: updatedCart });
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    alert("Item added to cart!")
  },

  removeFromCart: (id) => {
    const updatedCart = get().cartItems.filter((item) => item._id !== id);
    set({ cartItems: updatedCart });
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  },

  clearCart: () => {
    set({ cartItems: [] });
    localStorage.removeItem("cartItems");
  }
}));