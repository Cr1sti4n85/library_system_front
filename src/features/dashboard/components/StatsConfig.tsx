import {
  EventAvailable,
  History,
  LibraryBooks,
  TrendingUp,
} from "@mui/icons-material";
import type {
  BookLoanCountByStatus,
  BookLoanDto,
} from "../../../types/bookLoan";
import type { ReservationDTO } from "../../../types/reservation";
import type { PageResponse } from "../../../types/pageResponse";

type StatsConfigProps = {
  myLoans: BookLoanCountByStatus[] | undefined;
  reservations: PageResponse<ReservationDTO> | undefined;
  latestMonthLoans: BookLoanDto[] | undefined;
};

export const StatsConfig = ({
  myLoans,
  reservations,
  latestMonthLoans,
}: StatsConfigProps) => [
  {
    id: "loans",
    title: "Mis préstamos",
    value:
      myLoans
        ?.filter(
          (loan) => loan.status === "OVERDUE" || loan.status === "CHECKED_OUT",
        )
        .reduce((acc, loan) => acc + loan.total, 0) || 0,
    subtitle: "Cantidad de préstamos actuales",
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-600",
    icon: <LibraryBooks sx={{ fontSize: 32, color: "#4F46E5" }} />,
  },

  {
    id: "reservations",
    title: "Mis reservaciones",
    value:
      reservations?.content.filter((item) => {
        return (
          item.status === "PENDING" ||
          item.status === "AVAILABLE" ||
          item.status === "FULFILLED"
        );
      }).length || 0,
    subtitle: "Libros reservados",
    bgColor: "bg-purple-100",
    textColor: "text-purple-600",
    icon: <EventAvailable sx={{ fontSize: 32, color: "#9333EA" }} />,
  },

  {
    id: "read",
    title: "Libros leídos",
    value:
      myLoans
        ?.filter(
          (loan) => loan.status === "RETURNED" || loan.status === "DAMAGED",
        )
        .reduce((acc, loan) => acc + loan.total, 0) || 0,
    subtitle: "Total de libros leídos hasta ahora",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    icon: <History sx={{ fontSize: 32, color: "#10B981" }} />,
  },

  {
    id: "streak",
    title: "Préstamos del mes",
    value: latestMonthLoans?.length || 0,
    subtitle: "Préstamos retornados del mes actual",
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    icon: <TrendingUp sx={{ fontSize: 32, color: "#F59E0B" }} />,
  },
];
