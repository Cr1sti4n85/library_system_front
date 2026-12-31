import API from "../../api/client";
import type { PageResponse } from "../../types/pageResponse";
import type { WishlistItemDTO } from "../../types/wishlist";

export const getWishlist = async () => {
  const response =
    await API.get<PageResponse<WishlistItemDTO>>("/api/wishlist");
  return response.data;
};

export const removeFromWishlist = async () => {
  const response =
    await API.get<PageResponse<WishlistItemDTO>>("/api/wishlist");
  return response.data;
};
