import { useState, type PropsWithChildren } from "react";
import { UserContext, type SavedUserData } from "./userContext";

type StoreContextProviderProps = PropsWithChildren;

export const UserContextProvider = (props: StoreContextProviderProps) => {
  const [userData, setUserData] = useState<SavedUserData | null>(() => {
    const stored = localStorage.getItem("userData");
    return stored ? (JSON.parse(stored) as SavedUserData) : null;
  });

  const saveUserData = (foundUser: SavedUserData) => {
    setUserData(foundUser);
    localStorage.setItem("userData", JSON.stringify(foundUser));
  };

  const removeUserData = () => {
    setUserData(null);
    localStorage.removeItem("userData");
  };

  const contextValue = {
    userData,
    saveUserData,
    removeUserData,
  };

  return (
    <UserContext.Provider value={contextValue}>
      {props.children}
    </UserContext.Provider>
  );
};
