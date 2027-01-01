import API from "../../api/client";
import type { UpdateProfileRequest } from "../../types/userProfile";

export const updateProfile = async (request: UpdateProfileRequest) => {
  const response = await API.put("/api/users/profile", request);
  return response.data;
};
