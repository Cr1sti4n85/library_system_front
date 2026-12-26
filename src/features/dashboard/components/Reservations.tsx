import type { ReservationDTO } from "../../../types/reservation";
import CurrentReservationsCard from "./CurrentReservationsCard";

type Props = {
  reservations: ReservationDTO[] | undefined;
};

const Reservations = ({ reservations }: Props) => {
  const activeReservations = reservations?.filter(
    (item) =>
      item.status === "AVAILABLE" ||
      item.status === "FULFILLED" ||
      item.status === "PENDING",
  );
  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Tus últimas reservaciones
      </h3>
      {activeReservations?.length ? (
        activeReservations?.map((item) => (
          <CurrentReservationsCard reservation={item} />
        ))
      ) : (
        <p>No tienes reservaciones</p>
      )}
    </div>
  );
};

export default Reservations;
