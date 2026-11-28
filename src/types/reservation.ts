export type Reservation = {
  id?: number;

  userId?: number;
  username?: string;
  email?: string;

  bookId?: number;
  bookTitle?: string;
  bookIsbn?: string;
  bookAuthor?: string;
  isBookAvailable: boolean;

  status: ReservationStatus;

  reservedAt?: string;
  availableAt?: string;
  availableUntil?: string;
  fulfilledAt?: string;
  cancelledAt?: string;

  queuePosition?: number;

  notificationSent: boolean;

  notes?: string;

  createdAt?: string;
  updatedAt?: string;

  isExpired: boolean;
  canBeCancelled: boolean;
  hoursUntilExpiry: number;
};

export type ReservationStatus =
  | "PENDING"
  | "AVAILABLE"
  | "FULFILLED"
  | "CANCELLED"
  | "EXPIRED";
