import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { getWishlist } from "../api";
import type { PageResponse } from "../../../types/pageResponse";
import type { WishlistItemDTO } from "../../../types/wishlist";

const useWishlist = (page = 0, size = 9) => {
  const { data: wishlistData, ...rest } = useQuery<
    PageResponse<WishlistItemDTO>
  >({
    queryKey: ["my-wishlist", page, size],
    queryFn: () => getWishlist(page, size),
    placeholderData: keepPreviousData,
  });

  return { wishlistData, ...rest };
};

export default useWishlist;
