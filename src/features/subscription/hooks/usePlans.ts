import { useQuery } from "@tanstack/react-query";
import { getSubscriptionPlans } from "../api";
import type { SubscriptionPlanDTO } from "../../../types/subscriptionPlan";

const useSubscriptionPlans = () => {
  const { data: subscriptionPlansData, ...rest } = useQuery<
    SubscriptionPlanDTO[]
  >({
    queryKey: ["subscription-plans"],
    queryFn: getSubscriptionPlans,
  });

  return { subscriptionPlansData, ...rest };
};

export default useSubscriptionPlans;
