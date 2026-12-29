import api from ".";
import type { DeleteAllCartItemsResponse, DeleteCartItemResponse, GetCartResponse } from "@shop/contracts";

export const getCart = async () => {
  return api.get<GetCartResponse>("/cart");
};

export const addToCart = async (productId: number) => {
  return api.post<GetCartResponse>("/cart/add-to-cart", {
    productId,
  });
};

export const setProductQuantity = async (
  productId: number,
  quantity: number
) => {
  return api.patch<GetCartResponse>(`/cart/set-quantity/${productId}`, {
    quantity,
  });
};

export const deleteCartItem = async (cartItemId: number) => {
  return api.delete<DeleteCartItemResponse>(`cart/remove-item/${cartItemId}`);
};

export const clearCart = async () => {
  return api.delete<DeleteAllCartItemsResponse>("cart/clear");
}
