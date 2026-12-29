import API from "../../api/client";
import type { PageResponse } from "../../types/pageResponse";
import type {
  ReservationDTO,
  ReservationStatus,
} from "../../types/reservation";

export const getMyReservations = async (status: ReservationStatus | null) => {
  const endpoint = `/api/reservations?${status ? `status=${status}` : ""}`;
  const response = await API.get<PageResponse<ReservationDTO>>(endpoint);
  return response.data;
};
