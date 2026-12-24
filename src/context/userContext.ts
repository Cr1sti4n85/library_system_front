import { createContext } from "react";

export type SavedUserData = {
  email: string;
  phone: string | undefined | null;
  fullName: string;
  lastLogin: string;
};

export type UserContextType = {
  saveUserData: (user: SavedUserData) => void;
  removeUserData: () => void;
  userData: SavedUserData | null;
};

export const UserContext = createContext<UserContextType | null>(null);
