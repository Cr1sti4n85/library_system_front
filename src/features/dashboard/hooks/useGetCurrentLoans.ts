import { useQuery } from "@tanstack/react-query";
import { getMyCurrentLoans } from "../api";
import type { BookLoanDto } from "../../../types/bookLoan";
import type { PageResponse } from "../../../types/pageResponse";

const useGetCurrentLoans = () => {
  const { data: currentLoanData, ...rest } = useQuery<
    PageResponse<BookLoanDto>
  >({
    queryKey: ["my-current-loans"],
    queryFn: getMyCurrentLoans,
  });

  return { currentLoanData, ...rest };
};

export default useGetCurrentLoans;
