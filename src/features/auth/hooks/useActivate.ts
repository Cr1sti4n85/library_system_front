import { useMutation } from "@tanstack/react-query";
import { activateAccount } from "../api";

export const useActivate = () => {
  const { mutate: activate, ...rest } = useMutation({
    mutationFn: (token: string) => activateAccount(token),
  });

  return { activate, ...rest };
};
