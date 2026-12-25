import API from "../../api/client";
import type { BookLoanCountByStatus, BookLoanDto } from "../../types/bookLoan";
import type { PageResponse } from "../../types/pageResponse";
import type { ReservationDTO } from "../../types/reservation";

export const getMyCurrentLoans = async () => {
  const response = await API.get<PageResponse<BookLoanDto>>("/api/loans");
  return response.data;
};

export const getLoansByStatus = async () => {
  const response = await API.get<BookLoanCountByStatus[]>("/api/loans/stats");
  return response.data;
};

export const getLatestMonthLoans = async () => {
  const response = await API.get<BookLoanDto[]>("/api/loans/latest");
  return response.data;
};

export const getMyReservations = async () => {
  const response =
    await API.get<PageResponse<ReservationDTO>>("/api/reservations");
  return response.data;
};
