import { useMutation } from "@tanstack/react-query";
import { login } from "../api";

export type LoginRequest = {
  email: string;
  password: string;
};

export const useLogin = () => {
  const { mutate: signIn, ...rest } = useMutation({
    mutationFn: (request: LoginRequest) => login(request),
  });

  return { signIn, ...rest };
};
