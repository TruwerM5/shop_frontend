import type { DeleteCartItemResponse, GetCartResponse } from "@shop/contracts";

export interface CartStore {
  cart: GetCartResponse;
  fetchCart: () => Promise<void>;
  getCartSize: () => number;
  setItems: (cart: GetCartResponse) => void;
  clearCart: () => void;
  isProductInCart: (productId: number) => boolean;
  getSingleProductCount: (productId: number) => number | null;
  changeProductQuantity: (productId: number, quantity: number) => Promise<void>;
  removeCartItem: (
    cartItemId: number
  ) => Promise<DeleteCartItemResponse | undefined>;
  removeCart: () => Promise<void>;
}
