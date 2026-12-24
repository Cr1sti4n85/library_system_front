import API from "../../api/client";
import type { UserProfileDTO } from "../../types/userProfile";

export const getUserData = async (): Promise<UserProfileDTO> => {
  const response = await API.get("/api/users/profile");
  return response.data;
};
