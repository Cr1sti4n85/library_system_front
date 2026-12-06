import { reservations } from "../data/mockData";
import type { Reservation } from "../types/reservation";

export const mapReservations = (index: number): Reservation[] => {
  const reservationMap = new Map();
  reservationMap.set(0, reservations);
  reservationMap.set(
    1,
    reservations.filter((r) => r.status === "PENDING"),
  );
  reservationMap.set(
    2,
    reservations.filter((r) => r.status === "AVAILABLE"),
  );
  reservationMap.set(
    3,
    reservations.filter((r) => r.status === "FULFILLED"),
  );
  reservationMap.set(
    4,
    reservations.filter((r) => r.status === "EXPIRED"),
  );
  return reservationMap.get(index);
};
