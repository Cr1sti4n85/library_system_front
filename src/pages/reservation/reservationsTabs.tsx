import {
  AccessAlarm,
  Book,
  Cancel,
  CheckCircle,
  HourglassBottom,
} from "@mui/icons-material";
import type { ReservationStatus } from "../../types/reservation";

type ReservationTabs = {
  label: string;
  icon: React.JSX.Element;
  status: ReservationStatus | null;
};

export const reservationTabs: ReservationTabs[] = [
  { label: "Todas", icon: <Book className="w-5 h-5" />, status: null },
  {
    label: "Pendientes",
    icon: <HourglassBottom className="w-5 h-5" />,
    status: "PENDING",
  },
  {
    label: "Disponibles",
    icon: <AccessAlarm className="w-5 h-5" />,
    status: "AVAILABLE",
  },
  {
    label: "Confirmadas",
    icon: <CheckCircle className="w-5 h-5" />,
    status: "FULFILLED",
  },
  {
    label: "Expiradas",
    icon: <Cancel className="w-5 h-5" />,
    status: "EXPIRED",
  },
];
