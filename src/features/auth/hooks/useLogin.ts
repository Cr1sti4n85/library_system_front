import { useMutation } from "@tanstack/react-query";
// import { useNavigate } from "react-router";
import { login } from "../api";
import { toast } from "react-toastify";

export type LoginRequest = {
  email: string;
  password: string;
};

export const useLogin = () => {
  const { mutate: signIn, ...rest } = useMutation({
    mutationFn: (request: LoginRequest) => login(request),

    onError: (error) => {
      if (error) {
        toast.error("Credenciales inválidas");
      }
    },
  });

  return { signIn, ...rest };
};
