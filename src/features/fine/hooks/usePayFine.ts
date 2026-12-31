import { useMutation } from "@tanstack/react-query";
import { payFine } from "../api";
import { toast } from "react-toastify";

export const usePayFine = () => {
  const { mutate: pay, ...rest } = useMutation({
    mutationFn: (id: number) => payFine(id),
    onSuccess: (data) => {
      window.location.replace(data.checkoutUrl);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { pay, ...rest };
};
