import { create } from "zustand";

export const useCheckoutStore = create((set) => ({
  checkoutItems: [],

  setCheckoutItems: (items) => set({ checkoutItems: items }),
  clearCheckout: () => set({ checkoutItems: [] }),
}));