import { create } from "zustand";
import type { GetCartResponse } from "@shop/contracts";
import type { CartStore } from "../../types/cart";
import { getCart } from "~/api/cart.api";

export const useCartStore = create<CartStore>((set, get) => ({
  cart: <GetCartResponse>{
    cartId: null,
    items: null,
  },
  fetchCart: async () => {
    const { data: cart } = await getCart();
    if (!cart) {
      return;
    }
    set({ cart });
  },
  getCartSize: (): number => {
    const cart = get().cart;
    if (!cart.items) {
      return 0;
    }
    return cart.items.reduce((acc, item) => acc + item.quantity, 0);
  },
  setItems: (cart: GetCartResponse) => {
    set({ cart });
  },
  clearCart: () => {
    set({
      cart: {
        cartId: null,
        items: null,
      },
    });
  },
}));
