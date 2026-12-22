import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { forgotPassword } from "../api";

export const useForgotPass = () => {
  const { mutate: forgot, ...rest } = useMutation({
    mutationFn: (request: { email: string }) => forgotPassword(request),
    onSuccess: () => {
      toast.success(
        "Se ha enviado un email a tu dirección de correo para restablecer tu contraseña",
      );
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { forgot, ...rest };
};
