import type { ReservationDTO } from "../../../types/reservation";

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
    <div>
      {activeReservations?.map((item) => (
        <div key={item.id}>{item.bookAuthor}</div>
      ))}
    </div>
  );
};

export default Reservations;
