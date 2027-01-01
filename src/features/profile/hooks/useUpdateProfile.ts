import { useMutation } from "@tanstack/react-query";
import { updateProfile } from "../api";
import type { UpdateProfileRequest } from "../../../types/userProfile";

export const useUpdateProfile = () => {
  const { mutate: update, ...rest } = useMutation({
    mutationFn: (request: UpdateProfileRequest) => updateProfile(request),
  });

  return { update, ...rest };
};
