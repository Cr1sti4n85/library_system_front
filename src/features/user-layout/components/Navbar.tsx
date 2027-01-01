import {
  AppBar,
  //   IconButton,
  Toolbar,
  Typography,
  Tooltip,
  Box,
  Avatar,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import { drawerWidth } from "../../../utils/constants";
import { Contrast, Menu, Notifications, Search } from "@mui/icons-material";
import { useIsActive } from "../../../hooks/useIsActive";
import { navigationItems } from "./NavigationItems";
import { useContext } from "react";
import { UserContext } from "../../../context/userContext";

const Navbar = () => {
  const user = useContext(UserContext)?.userData;
  const isActive = useIsActive();
  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
        bgcolor: "white",
        color: "text.primary",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          sx={{ mr: 2, display: { md: "none" } }}
        >
          <Menu />
        </IconButton>
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, fontWeight: 600 }}
        >
          {navigationItems.find((item) => {
            return isActive(item.path);
          })?.title || "Dashboard"}
        </Typography>
        <Tooltip title="Buscar">
          <IconButton>
            <Search />
          </IconButton>
        </Tooltip>
        <Notifications />
        <Box sx={{ ml: 2 }}>
          <Contrast />
        </Box>
        <Tooltip title="Cuenta">
          <IconButton sx={{ ml: 1 }} onClick={() => console.log("Cuenta")}>
            <Avatar
              src={user?.profileImage || undefined}
              sx={{ width: 36, height: 36 }}
            >
              {user?.fullName?.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
