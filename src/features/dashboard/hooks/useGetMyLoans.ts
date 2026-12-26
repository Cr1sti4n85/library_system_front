import { useQuery } from "@tanstack/react-query";
import { getLoansByStatus } from "../api";
import type { BookLoanCountByStatus } from "../../../types/bookLoan";

const useGetMyLoans = () => {
  const { data: loansData, ...rest } = useQuery<BookLoanCountByStatus[]>({
    queryKey: ["my-loan-count"],
    queryFn: getLoansByStatus,
  });

  return { loansData, ...rest };
};

export default useGetMyLoans;
