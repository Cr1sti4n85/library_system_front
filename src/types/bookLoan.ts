export type BookLoanDto = {
  id?: number;
  userId?: number;
  userName?: string;
  userEmail?: string;
  bookId?: number;
  bookTitle?: string;
  bookAuthor?: string;
  bookIsbn?: string;
  bookCoverImage?: string;
  loanType: BookLoanType;
  status: BookLoanStatus;
  checkoutDate: string;
  dueDate: string;
  remainingDays: number;
  returnDate?: string | null;
  renewalCount?: number;
  maxRenewals?: number;
  fineAmount?: number;
  isFinePaid?: boolean;
  isOverdue?: boolean;
  overdueDays: number;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type BookLoanType = "CHECKOUT" | "RENEWAL" | "RETURN";

export type BookLoanStatus =
  | "CHECKED_OUT"
  | "RETURNED"
  | "OVERDUE"
  | "LOST"
  | "DAMAGED";

export type BookLoanCountByStatus = {
  status: BookLoanStatus;
  total: number;
};
