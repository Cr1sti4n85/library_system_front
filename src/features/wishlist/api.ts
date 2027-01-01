import API from "../../api/client";
import type { PageResponse } from "../../types/pageResponse";
import type { WishlistItemDTO } from "../../types/wishlist";

export const getWishlist = async (page: number, pageSize: number) => {
  const response = await API.get<PageResponse<WishlistItemDTO>>(
    "/api/wishlist",
    { params: { page, pageSize } },
  );
  return response.data;
};

export const removeFromWishlist = async (bookId: number) => {
  const response = await API.delete<PageResponse<WishlistItemDTO>>(
    `/api/wishlist/${bookId}`,
  );
  return response.data;
};
