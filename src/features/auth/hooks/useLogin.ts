import { useMutation } from "@tanstack/react-query";
import { login } from "../api";
import type { LoginRequest } from "../../../types/loginDto";

export const useLogin = () => {
  const { mutate: signIn, ...rest } = useMutation({
    mutationFn: (request: LoginRequest) => login(request),
  });

  return { signIn, ...rest };
};
