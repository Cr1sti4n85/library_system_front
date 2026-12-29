import { Box, Card, Tab, Tabs } from "@mui/material";
import { loanTabs } from "../../utils/constants";
import { useState } from "react";
import LoanCard from "../../features/loan/components/LoanCard";
import useGetBookLoans from "../../features/loan/hooks/useBookLoans";
import type { BookLoanStatus } from "../../types/bookLoan";

const BookLoan = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [status, setStatus] = useState<BookLoanStatus | null>(null);
  const { loansData } = useGetBookLoans({ status: status || null });
  const items = loansData?.content || [];

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    const newStatus = loanTabs[newValue].value as BookLoanStatus | null;
    setStatus(newStatus);
  };

  return (
    <div>
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-500 py-8">
        <div className="px-4 sm:px-6 lg:px-8">
          {/* header */}
          <div className="mb-8 ">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center space-x-5">
              <img
                src="/books-icon.png"
                alt="books icon"
                className="w-10 h-10"
              />
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Mis préstamos
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Gestiona, rastrea y renueva tus préstamos
            </p>
          </div>
          {/* tabs */}
          <Card className="mb-6">
            <Box
              sx={{
                borderBottom: 1,
                borderBottomColor: "divider",
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(_, newValue) => handleTabChange(_, newValue)}
                aria-label="loan tabs"
              >
                {loanTabs.map((tab) => (
                  <Tab key={tab.label} label={tab.label} />
                ))}
              </Tabs>
            </Box>
          </Card>
          {/* loan list */}
          <div className="space-y-4">
            {items.map((loan) => (
              <LoanCard key={loan.id} loan={loan} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookLoan;
