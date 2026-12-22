import { create } from "zustand";
import type { GetCartResponse } from "@shop/contracts";
import type { CartStore } from "../../types/cart";
import { getCart, setProductQuantity } from "~/api/cart.api";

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
  isProductInCart: (productId: number) => {
    const items = get().cart.items;
    if(!items) {
      return false;
    }
    return Boolean(items.find(product => product.productId === productId));
  },
  getSingleProductCount: (productId: number) => {
    const items = get().cart.items;
    if(!items) {
      return null;
    }
    const item = items.find(product => product.productId === productId);
    if(!item) {
      return null;
    }
    return item.quantity;

  },
  changeProductQuantity: async (productId: number, quantity: number) => {
    const item = get().cart.items?.find(item => item.productId === productId);
    if(!item) {
      throw new Error("Product is not found in cart");
    }
    const request = await setProductQuantity(productId, quantity);
    
    if(request.data) {
      set({
        cart: request.data,
      });
    }
  }
}));
