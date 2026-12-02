import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  Tooltip,
  Typography,
} from "@mui/material";

import NavigationButton from "./NavigationButton";
import { MenuBook } from "@mui/icons-material";
import { navigationItems, secondaryItems } from "./NavigationItems";
import { useLocation, useNavigate } from "react-router";
import LogoutButton from "./LogoutButton";

const SidebarDrawer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    //TODO IMPLEMENT LOGOUT PROCESS
  };
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "300px",
          background:
            "radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.15) 0%, transparent 100%)",
          pointerEvents: "none",
        },
      }}
    >
      <Box
        sx={{
          p: 3,
          display: "flex",
          alignItems: "left",
          gap: 2,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              fontWeight: "bold",
              fontSize: "1.3rem",
              boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
            }}
          >
            <MenuBook />
          </Avatar>
        </Box>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              letterSpacing: 0.5,
              background: "linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            LectoLand
          </Typography>
          <Typography
            variant="caption"
            sx={{
              opacity: 0.7,
              fontWeight: 500,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            Library hub
          </Typography>
        </Box>
      </Box>
      <List>
        {navigationItems.map((item, index) => (
          <ListItem key={index}>
            <Tooltip title={item.description} placement="right" arrow>
              <div
                className="w-full"
                onClick={() => handleNavigation(item.path)}
              >
                <NavigationButton item={item} isActive={isActive} />
              </div>
            </Tooltip>
          </ListItem>
        ))}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.25)", mx: 2 }} />
        {secondaryItems.map((item, index) => (
          <ListItem key={index}>
            <Tooltip title={item.description} placement="right" arrow>
              <div
                className="w-full"
                onClick={() => handleNavigation(item.path)}
              >
                <NavigationButton item={item} isActive={isActive} />
              </div>
            </Tooltip>
          </ListItem>
        ))}
        <Box sx={{ p: 2 }}>
          <div className="w-full" onClick={handleLogout}>
            <LogoutButton />
          </div>
          <p className="pt-2 text-xs text-gray-600 text-center">
            &copy; 2026 Todos los derechos reservados
          </p>
        </Box>
      </List>
    </Box>
  );
};

export default SidebarDrawer;
