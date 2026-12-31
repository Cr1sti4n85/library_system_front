import { useMutation } from "@tanstack/react-query";
import { subscribeToPlan } from "../api";

export const useSubscribe = () => {
  const { mutate: subscribe, ...rest } = useMutation({
    mutationFn: (request: { planId: number }) => subscribeToPlan(request),
  });

  return { subscribe, ...rest };
};
