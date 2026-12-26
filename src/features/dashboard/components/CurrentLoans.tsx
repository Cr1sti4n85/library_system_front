import CurrentLoanCard from "./CurrentLoanCard";
import type { BookLoanDto } from "../../../types/bookLoan";

type Props = {
  loans: BookLoanDto[] | undefined;
};

const CurrentLoans = ({ loans }: Props) => {
  const activeLoans = loans?.filter((item) => !item.returnDate);
  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Libros que estás leyendo actualmente
      </h3>
      <div className="space-y-4">
        {activeLoans?.map((loan, index) => (
          <CurrentLoanCard key={index} loan={loan} />
        ))}
      </div>
    </div>
  );
};

export default CurrentLoans;
