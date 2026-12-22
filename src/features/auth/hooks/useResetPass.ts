import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../api";

export const useResetPass = () => {
  const { mutate: resetPass, ...rest } = useMutation({
    mutationFn: (request: { resetToken: string; password: string }) =>
      resetPassword(request),
  });

  return { resetPass, ...rest };
};
