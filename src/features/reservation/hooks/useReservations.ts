import { useQuery } from "@tanstack/react-query";
import type { PageResponse } from "../../../types/pageResponse";
import type {
  ReservationDTO,
  ReservationStatus,
} from "../../../types/reservation";
import { getMyReservations } from "../api";

const useReservations = ({ status }: { status: ReservationStatus | null }) => {
  const { data: reservationsData, ...rest } = useQuery<
    PageResponse<ReservationDTO>
  >({
    queryKey: ["my-reservations", status],
    queryFn: () => getMyReservations(status),
  });

  return { reservationsData, ...rest };
};

export default useReservations;
