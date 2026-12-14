import {
  EventAvailable,
  History,
  LibraryBooks,
  TrendingUp,
} from "@mui/icons-material";
import type { BookLoan } from "../../../types/bookLoan";
import type { ReservationDTO } from "../../../types/reservation";

type StateConfigProps = {
  myLoans: BookLoan[];
  reservations: ReservationDTO[];
  stats: number[];
};

export const StatsConfig = ({
  myLoans,
  reservations,
  stats,
}: StateConfigProps) => [
  {
    id: "loans",
    title: "Mis préstamos",
    value: myLoans.length,
    subtitle: "Cantidad de libros que tienes prestados actualmente",
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-600",
    icon: <LibraryBooks sx={{ fontSize: 32, color: "#4F46E5" }} />,
  },

  {
    id: "reservations",
    title: "Mis reservaciones",
    value: reservations?.length || 0,
    subtitle: "Libros reservados",
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
    icon: <EventAvailable sx={{ fontSize: 32, color: "#9333EA" }} />,
  },

  {
    id: "read",
    title: "Libros leídos",
    value: myLoans?.length || 0,
    subtitle: "Este año",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    icon: <History sx={{ fontSize: 32, color: "#10B981" }} />,
  },

  {
    id: "streak",
    title: "Racha de lectura",
    value: stats?.length || 0,
    subtitle: "Sigue así para mantener tu racha",
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    icon: <TrendingUp sx={{ fontSize: 32, color: "#F59E0B" }} />,
  },
];
