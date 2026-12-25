import { useQuery } from "@tanstack/react-query";
import { getLatestMonthLoans } from "../api";
import type { BookLoanDto } from "../../../types/bookLoan";

const useGetLatestMonthLoans = () => {
  const { data: latestMonthData, ...rest } = useQuery<BookLoanDto[]>({
    queryKey: ["latest-month-loans"],
    queryFn: getLatestMonthLoans,
  });

  return { latestMonthData, ...rest };
};

export default useGetLatestMonthLoans;
