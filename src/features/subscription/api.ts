import API from "../../api/client";
import type { PaymentSession } from "../../types/paymentSession";
import type { SubscriptionDTO } from "../../types/subscription";
import type { SubscriptionPlanDTO } from "../../types/subscriptionPlan";

export const getSubscriptionPlans = async () => {
  const response = await API.get<SubscriptionPlanDTO[]>(
    "/api/subscription-plans",
  );
  return response.data;
};

export const getMyLatestSubscription = async () => {
  const response = await API.get<SubscriptionDTO>("/api/subscriptions");
  return response.data;
};

export const subscribeToPlan = async (request: { planId: number }) => {
  const response = await API.post<PaymentSession>(
    "/api/subscriptions",
    request,
  );

  return response.data;
};
