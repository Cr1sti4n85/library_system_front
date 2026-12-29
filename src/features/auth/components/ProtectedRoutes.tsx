import { Navigate, Outlet } from "react-router";
import useAuth from "../../../hooks/useAuth";
import { CircularProgress } from "@mui/material";

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { userData, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20 h-screen">
        <CircularProgress sx={{ color: "#4f46e5" }} />
      </div>
    );
  }

  if (userData) {
    if (allowedRoles && !allowedRoles.includes(userData?.role)) {
      return <Navigate to="/" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
