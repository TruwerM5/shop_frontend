import api from ".";
import type { GetCartResponse } from "@shop/contracts";

export const getCart = async () => {
  return api.get<GetCartResponse>("/cart");
};

export const addToCart = async (productId: number) => {
  return api.post<GetCartResponse>("/cart/add-to-cart", {
    productId,
  });
};
