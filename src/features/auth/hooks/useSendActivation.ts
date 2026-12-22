import { useMutation } from "@tanstack/react-query";
import { resendActivation } from "../api";
import { toast } from "react-toastify";

export const useSendActivation = () => {
  const { mutate: resend, ...rest } = useMutation({
    mutationFn: (request: { email: string }) => resendActivation(request),
    onSuccess: () => {
      toast.success("Se ha enviado un email a tu dirección de correo");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { resend, ...rest };
};
