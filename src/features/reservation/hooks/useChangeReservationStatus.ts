import { useMutation } from "@tanstack/react-query";
import { changeReservationStatus } from "../api";
import type { ReservationStatus } from "../../../types/reservation";
import queryClient from "../../../config/queryClient";
import { toast } from "react-toastify";

export const useChangeReservationStatus = () => {
  const { mutate: changeStatus, ...rest } = useMutation({
    mutationFn: ({ id, status }: { id: number; status: ReservationStatus }) =>
      changeReservationStatus(id, status),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["my-reservations"] });
      if (data.status === "CANCELED") {
        toast.success("Has cancelado la reservación");
      } else if (data.status === "FULFILLED") {
        toast.success("Has confirmado la reservación");
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return { changeStatus, ...rest };
};
