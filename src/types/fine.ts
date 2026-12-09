export type FineType = "OVERDUE" | "DAMAGE" | "LOSS";

export type FineStatus = "PENDING" | "PAID" | "WAIVED";

export type FineDTO = {
  id: number;

  bookLoanId: number;
  userId: number;

  paymentIntentId?: string | null;

  bookTitle?: string | null;
  bookIsbn?: string | null;

  username?: string | null;
  userEmail?: string | null;

  type: FineType;
  amount: number;
  status: FineStatus;

  reason?: string | null;
  notes?: string | null;

  waivedByUserId?: number | null;
  waivedByUsername?: string | null;
  waivedAt?: string | null;
  waiverReason?: string | null;

  paidAt?: string | null;
  transactionId?: string | null;

  createdAt: string;
  updatedAt: string;
};
