// hooks/useIsActive.ts
import { useCallback } from "react";
import { useLocation } from "react-router";

export function useIsActive() {
  const { pathname } = useLocation();

  const isActive = useCallback(
    (path: string): boolean => {
      if (path === "/") {
        return pathname === "/";
      }
      return pathname.startsWith(path);
    },
    [pathname],
  );

  return isActive;
}
