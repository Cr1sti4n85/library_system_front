import { useQuery } from "@tanstack/react-query";
import { getUserData } from "../features/user-layout/api";
import type { UserProfileDTO } from "../types/userProfile";

const useAuth = () => {
  const { data: userData, ...rest } = useQuery<UserProfileDTO>({
    queryKey: ["auth"],
    queryFn: getUserData,
    staleTime: Infinity,
  });

  return { userData, ...rest };
};

export default useAuth;
