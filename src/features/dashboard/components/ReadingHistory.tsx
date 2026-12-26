import type { BookLoanDto } from "../../../types/bookLoan";
import CurrentLoanCard from "./CurrentLoanCard";

type Props = {
  loans: BookLoanDto[] | undefined;
};
const ReadingHistory = ({ loans }: Props) => {
  const returnedLoans = loans?.filter((item) => item.loanType === "RETURN");
  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Historial de tus últimas lecturas
      </h3>
      <div className="space-y-4">
        {returnedLoans?.map((loan, index) => (
          <CurrentLoanCard key={index} loan={loan} />
        ))}
      </div>
    </div>
  );
};

export default ReadingHistory;
