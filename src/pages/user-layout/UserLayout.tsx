import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router";
import { drawerWidth } from "../../utils/constants";
import UserSidebar from "../../features/user-layout/components/UserSidebar";
import Navbar from "../../features/user-layout/components/Navbar";

const UserLayout = () => {
  return (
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
  );
};

export default UserLayout;
