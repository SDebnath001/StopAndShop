import { create } from "zustand";

export const useWishlistStore = create((set, get) => ({
  WishlistItems: JSON.parse(localStorage.getItem("WishlistItems")) || [],

  addToWishlist: (product) => {
    const existing = get().WishlistItems.find((item) => item._id === product._id);
    if (existing) return;

    const updatedWishlist = [...get().WishlistItems, product];
    set({ WishlistItems: updatedWishlist });
    localStorage.setItem("WishlistItems", JSON.stringify(updatedWishlist));
    alert("Item added to Wishlist!")
  },

  removeFromWishlist: (id) => {
    const updatedWishlist = get().WishlistItems.filter((item) => item._id !== id);
    set({ WishlistItems: updatedWishlist });
    localStorage.setItem("WishlistItems", JSON.stringify(updatedWishlist));
  }
}));