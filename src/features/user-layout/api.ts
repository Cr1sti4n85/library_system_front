import API from "../../api/client";
import type { UserProfileDTO } from "../../types/userProfile";

export const getUserData = async (): Promise<UserProfileDTO> => {
  const response = await API.get("/api/users/profile");
  return response.data;
};

export const logout = async (): Promise<void> => {
  const response = await API.post("/api/auth/logout");
  return response.data;
};
