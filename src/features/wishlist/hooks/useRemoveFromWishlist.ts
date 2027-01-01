import { useMutation } from "@tanstack/react-query";
import queryClient from "../../../config/queryClient";
import { toast } from "react-toastify";
import { removeFromWishlist } from "../api";

export const useRemoveFromWishlist = () => {
  const { mutate: remove, ...rest } = useMutation({
    mutationFn: (bookId: number) => removeFromWishlist(bookId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-wishlist"] });
      toast.success("Se ha eliminado el libro de tu wishlist");
    },
  });

  return { remove, ...rest };
};
