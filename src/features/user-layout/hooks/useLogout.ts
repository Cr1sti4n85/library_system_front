import { useMutation } from "@tanstack/react-query";
import { logout } from "../api";
import { useContext } from "react";
import { UserContext } from "../../../context/userContext";
import { useNavigate } from "react-router";

export const useLogout = () => {
  const ctx = useContext(UserContext);
  const navigate = useNavigate();
  const { mutate: signOut, ...rest } = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      ctx?.removeUserData();
      navigate("/auth");
    },
  });

  return { signOut, ...rest };
};
