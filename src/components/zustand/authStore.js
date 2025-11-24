import { create } from "zustand";
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  logout: async () => {
    await signOut(auth);
  },

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
}));

// Listen to Firebase auth changes once on app load
onAuthStateChanged(auth, (user) => {
  const store = useAuthStore.getState();
  store.setUser(user);
  store.setLoading(false);
});
