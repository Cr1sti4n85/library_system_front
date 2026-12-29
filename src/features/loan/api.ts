import API from "../../api/client";
import type { BookLoanDto, BookLoanStatus } from "../../types/bookLoan";
import type { PageResponse } from "../../types/pageResponse";

export const getBookLoans = async (
  status: BookLoanStatus | null,
): Promise<PageResponse<BookLoanDto>> => {
  const endpoint = `/api/loans?${status ? `status=${status}` : ``}`;

  const response = await API.get(endpoint);

  return response.data;
};
