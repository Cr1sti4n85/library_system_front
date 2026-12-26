import { AccessTime, Book } from "@mui/icons-material";
import GetStatusChip from "./GetStatusChip";
import { Button } from "@mui/material";
import type { ReservationDTO } from "../../../types/reservation";

type Props = {
  reservation: ReservationDTO;
};

const CurrentReservationsCard = ({ reservation }: Props) => {
  return (
    <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl">
      <div className="flex items-center space-x-4 flex-1">
        <div className="p-4 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
          <Book className="w-8 h-8 text-white" />
        </div>
        <div className="">
          <h4 className="text-lg font-bold text-gray-900 mb-1">
            {reservation.bookTitle}
          </h4>
          <p className="text-gray-600">escrito por {reservation.bookAuthor}</p>

          <div className="flex items-center space-x-4 text-sm mt-1">
            <div className="flex items-center space-x-4 text-sm">
              <AccessTime sx={{ fontSize: 16 }} />
              <span>
                Fecha de Reservación:{" "}
                {reservation.reservedAt &&
                  new Date(reservation.reservedAt).toLocaleDateString()}
              </span>
            </div>
            <GetStatusChip status={reservation.status} />
            {/* <Chip
              size="small"
              variant="outlined"
              label={`#${reservation.remainingDays >= 0 ? reservation.remainingDays : reservation.overdueDays} días ${reservation.remainingDays >= 0 ? "restantes" : "de retraso"}`}
            /> */}
          </div>
        </div>
      </div>
      <div>
        <Button variant="outlined">Ver</Button>
      </div>
    </div>
  );
};

export default CurrentReservationsCard;
