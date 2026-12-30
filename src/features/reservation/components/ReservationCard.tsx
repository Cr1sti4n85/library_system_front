import {
  AccessAlarm,
  Book,
  CalendarMonth,
  CheckCircle,
  Close,
  HourglassBottom,
  Notifications,
} from "@mui/icons-material";
import type {
  ReservationDTO,
  ReservationStatus,
} from "../../../types/reservation";
import { getStatusColor } from "../../../utils/getStatusColor";
import { Divider } from "@mui/material";
import { formatDate } from "../../../utils/formatDate";
import { statusLabels } from "../../../utils/constants";

type Props = {
  reservation: ReservationDTO;
  onClick: () => void;
};

const ReservationCard = ({ reservation, onClick }: Props) => {
  const statusColor = getStatusColor(reservation.status);

  const getStatusIcon = (status: ReservationStatus) => {
    const iconClass = "w-5 h-5";
    const icons = {
      PENDING: <HourglassBottom className={iconClass} />,
      AVAILABLE: <CalendarMonth className={iconClass} />,
      FULFILLED: <CheckCircle className={iconClass} />,
      CANCELED: <Close className={iconClass} />,
      EXPIRED: <AccessAlarm className={iconClass} />,
    };
    return icons[status] || <AccessAlarm className={iconClass} />;
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100"
    >
      {/* status banner */}
      <div
        className={`bg-linear-to-r ${statusColor.gradient} p-4 px-4 py-3 flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <span>{getStatusIcon(reservation.status)}</span>
          <span
            className={`${statusColor.text} font-bold text-sm uppercase tracking-wider`}
          >
            {statusLabels[reservation.status]}
          </span>
        </div>
      </div>
      {/* book header */}
      <div className="p-6">
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 shadow-lg">
              <Book className="w-6 h-4 text-white" />
            </div>
            <div>
              <p>Id del libro</p>
              <h3>#{reservation.bookId}</h3>
            </div>
          </div>
          <p>{reservation.bookTitle}</p>
        </div>
        <Divider />
        {/* Timeline */}
        <div className="space-y-3 mt-3">
          <div className="flex items-start gap-2">
            <AccessAlarm className="w-4 h-4 text-gray-400 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase">
                Reservada
              </p>
              <p className="text-sm font-semibold text-gray-700">
                {reservation.reservedAt && formatDate(reservation.reservedAt)}
              </p>
            </div>
          </div>
          {reservation.availableAt && (
            <div className="flex items-start gap-2">
              <CalendarMonth className="w-4 h-4 text-green-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-green-600 uppercase">
                  Disponible
                </p>
                <p className="text-sm font-semibold text-green-700">
                  {formatDate(reservation.availableAt)}
                </p>
              </div>
            </div>
          )}
          {reservation.status === "EXPIRED" && (
            <div className="flex items-start gap-2">
              <Notifications className="w-4 h-4 text-red-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-red-600 uppercase">
                  Expiró
                </p>
                <p className="text-sm font-semibold text-red-700">
                  {reservation.availableUntil &&
                    formatDate(reservation.availableUntil)}
                </p>
              </div>
            </div>
          )}
          {reservation.fulfilledAt && (
            <div className="flex items-start gap-2">
              <Notifications className="w-4 h-4 text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase">
                  Confirmada
                </p>
                <p className="text-sm font-semibold text-blue-700">
                  {reservation.fulfilledAt &&
                    formatDate(reservation.fulfilledAt)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationCard;
