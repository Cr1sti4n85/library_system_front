export type SubscriptionPlanDTO = {
  id: number;
  planCode: string;
  planName: string;
  description: string;
  durationDays: number;
  price: number;
  currency: string;
  maxBooksAllowed: number;
  maxDaysPerBook: number;
  maxRenewals: number;
  createdAt: string;
  updatedAt: string;
};
