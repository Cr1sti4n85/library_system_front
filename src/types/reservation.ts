export type ReservationDTO = {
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
  availableAt?: string | null;
  availableUntil?: string | null;
  fulfilledAt?: string | null;
  cancelledAt?: string | null;

  queuePosition?: number;

  notificationSent: boolean;

  notes?: string;

  createdAt?: string;
  updatedAt?: string;
};

export type ReservationStatus =
  | "PENDING"
  | "AVAILABLE"
  | "FULFILLED"
  | "CANCELED"
  | "EXPIRED";
