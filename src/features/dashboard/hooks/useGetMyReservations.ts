import { useQuery } from "@tanstack/react-query";
import { getMyReservations } from "../api";
import type { PageResponse } from "../../../types/pageResponse";
import type { ReservationDTO } from "../../../types/reservation";

const useGetMyReservations = () => {
  const { data: allReservationsData, ...rest } = useQuery<
    PageResponse<ReservationDTO>
  >({
    queryKey: ["my-reservations"],
    queryFn: getMyReservations,
  });

  return { allReservationsData, ...rest };
};

export default useGetMyReservations;
