import { useMutation } from "@tanstack/react-query";
import { signup } from "../api";
import type { RegisterRequest } from "../../../types/registerDtos";
import { toast } from "react-toastify";

export const useSignup = () => {
  const { mutate: signUp, ...rest } = useMutation({
    mutationFn: (request: RegisterRequest) => signup(request),
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { signUp, ...rest };
};
