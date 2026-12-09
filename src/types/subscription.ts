export type SubscriptionDTO = {
  id: number;
  userId: number;
  userName: string;
  email: string;
  planId: number;
  planName: string;
  planCode: string;
  planDescription: string;
  price: number;
  currency: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  maxBooksAllowed: number;
  maxDaysPerBook: number;
  autoRenew: boolean;
  status: SubscriptionStatus;
  cancelledAt: string | null;
  cancellationReason: string | null;
  notes: string | null;
  daysRemaining: number;
  isValid: boolean;
  isExpired: boolean;
  createdAt: string;
  updatedAt: string;
};

export type SubscriptionStatus =
  | "ACTIVE"
  | "CANCELED"
  | "EXPIRED"
  | "PENDING"
  | "PAYMENT_FAILED";
