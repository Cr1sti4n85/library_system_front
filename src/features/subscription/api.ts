import API from "../../api/client";
import type { SubscriptionDTO } from "../../types/subscription";

export const getMyLatestSubscription = async () => {
  const response = await API.get<SubscriptionDTO>("/api/subscriptions");
  return response.data;
};
