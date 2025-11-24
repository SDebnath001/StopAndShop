import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useOrderStore = create(
  persist(
    (set) => ({
      orders: [],

      addOrder: (orderItems) =>
        set((state) => ({
          orders: [
            ...state.orders,
            {
              id: Date.now(),
              date: new Date().toLocaleString(),
              items: orderItems,
              status: "On the Way",
            },
          ],
        })),

      clearOrders: () => set({ orders: [] }),
    }),

    {
      name: "orders-storage",
    }
  )
);
