import { createContext } from "react";

export type SavedUserData = {
  email: string;
  phone: string | null;
  profileImage: string | null;
  authProvider: "LOCAL" | "GOOGLE";
  fullName: string;
  lastLogin: string;
};

export type UserContextType = {
  saveUserData: (user: SavedUserData) => void;
  removeUserData: () => void;
  userData: SavedUserData | null;
};

export const UserContext = createContext<UserContextType | null>(null);
