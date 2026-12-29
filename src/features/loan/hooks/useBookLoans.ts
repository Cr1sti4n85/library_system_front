import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { PageResponse } from "../../../types/pageResponse";
import type { BookLoanDto, BookLoanStatus } from "../../../types/bookLoan";
import { getBookLoans } from "../api";

const useGetBookLoans = ({ status }: { status: BookLoanStatus | null }) => {
  const { data: loansData, ...rest } = useQuery<PageResponse<BookLoanDto>>({
    queryKey: ["book-loans", status],
    queryFn: async () => await getBookLoans(status),
    placeholderData: keepPreviousData,
  });

  return { loansData, ...rest };
};

export default useGetBookLoans;
