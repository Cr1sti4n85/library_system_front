import { useQuery } from "@tanstack/react-query";

import { getWishlist } from "../api";
import type { PageResponse } from "../../../types/pageResponse";
import type { WishlistItemDTO } from "../../../types/wishlist";

const useWishlist = () => {
  const { data: wishlistData, ...rest } = useQuery<
    PageResponse<WishlistItemDTO>
  >({
    queryKey: ["my-wishlist"],
    queryFn: getWishlist,
  });

  return { wishlistData, ...rest };
};

export default useWishlist;
