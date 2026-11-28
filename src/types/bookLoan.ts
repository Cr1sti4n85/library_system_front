export type BookLoan = {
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
  dueDate?: string;
  remainingDays?: number;
  returnDate: string;
  renewalCount?: number;
  maxRenewals?: number;
  fineAmount?: number;
  isFinePaid?: boolean;
  isOverdue?: boolean;
  overdueDays?: number;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type BookLoanType = "CHECKOUT" | "RENEWAL" | "RETURN";

export type BookLoanStatus =
  | "ACTIVE"
  | "RETURNED"
  | "OVERDUE"
  | "CANCELLED"
  | "LOST"
  | "DAMAGED";
