import { useQuery } from "@tanstack/react-query";

import { getMyLatestSubscription } from "../api";
import type { SubscriptionDTO } from "../../../types/subscription";

const useSubscription = () => {
  const { data: subscriptionData, ...rest } = useQuery<SubscriptionDTO>({
    queryKey: ["my-subscription"],
    queryFn: getMyLatestSubscription,
  });

  return { subscriptionData, ...rest };
};

export default useSubscription;
