import { Box, CircularProgress, Toolbar } from "@mui/material";
import { Navigate, Outlet } from "react-router";
import { drawerWidth } from "../../utils/constants";
import UserSidebar from "../../features/user-layout/components/UserSidebar";
import Navbar from "../../features/user-layout/components/Navbar";
import useAuth from "../../hooks/useAuth";

const UserLayout = () => {
  const { userData, isLoading } = useAuth();

  return (
    <>
      {isLoading ? (
        <div className="flex justify-center items-center py-20 h-screen">
          <CircularProgress sx={{ color: "#4f46e5" }} />
        </div>
      ) : userData ? (
        <Box
          component={"main"}
          sx={{ display: "flex", minHeight: "100vh", bgColor: "white" }}
        >
          {/* app bar */}
          <Navbar />

          {/* profile */}

          {/* user side bar */}
          <UserSidebar />
          {/* main content */}
          <Box
            component="section"
            sx={{
              flexGrow: 1,
              width: { md: `calc(100% - ${drawerWidth}px)` },
              minHeight: "100vh",
            }}
          >
            <Toolbar />

            <Box>
              <Outlet />
            </Box>
          </Box>
        </Box>
      ) : (
        <Navigate to={"/"} />
      )}
    </>
  );
};

export default UserLayout;
