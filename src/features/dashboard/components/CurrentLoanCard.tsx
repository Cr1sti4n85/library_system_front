import { AccessTime } from "@mui/icons-material";
import type { BookLoanDto } from "../../../types/bookLoan";
import GetStatusChip from "./GetStatusChip";
import { Button, Chip } from "@mui/material";

const CurrentLoanCard = ({ loan }: { loan: BookLoanDto }) => {
  return (
    <div className="flex items-center justify-between p-6 border border-gray-200 rounded-2xl">
      <div className="flex items-center space-x-4 flex-1">
        <div className="">
          <img
            src={loan.bookCoverImage}
            alt={loan.bookTitle}
            className="w-16 h-24 object-cover rounded-lg"
          />
        </div>
        <div className="">
          <h4 className="text-lg font-bold text-gray-900 mb-1">
            {loan.bookTitle}
          </h4>
          <p className="text-gray-600">escrito por {loan.bookAuthor}</p>

          <div className="flex items-center space-x-4 text-sm mt-1">
            <div className="flex items-center space-x-4 text-sm">
              <AccessTime sx={{ fontSize: 16 }} />
              {loan.returnDate ? (
                <span>
                  Devuelto: {new Date(loan.returnDate).toLocaleDateString()}
                </span>
              ) : (
                <span>
                  Plazo: {new Date(loan.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
            <GetStatusChip status={loan.status} />
            {loan.loanType !== "RETURN" && (
              <Chip
                size="small"
                variant="outlined"
                label={`#${loan.remainingDays >= 0 ? loan.remainingDays : loan.overdueDays} días ${loan.remainingDays >= 0 ? "restantes" : "de retraso"}`}
              />
            )}
          </div>
        </div>
      </div>
      <div>
        <Button variant="outlined">Ver</Button>
      </div>
    </div>
  );
};

export default CurrentLoanCard;
