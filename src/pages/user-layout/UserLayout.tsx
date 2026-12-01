import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router";
import { drawerWidth } from "../../utils/constants";
import UserSidebar from "../../components/user-layout/UserSidebar";

const UserLayout = () => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgColor: "white" }}>
      {/* app bar */}

      {/* profile */}

      {/* user side bar */}
      <UserSidebar />
      {/* main content */}
      <Box
        component="main"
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
