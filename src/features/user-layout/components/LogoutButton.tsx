import { Logout } from "@mui/icons-material";
import { ListItemButton, ListItemIcon } from "@mui/material";

const LogoutButton = () => {
  return (
    <ListItemButton
      sx={{
        borderRadius: 2.5,
        px: 2,
        background:
          "linear-gradient(135deg, rgba(239, 68,68, 0.15) 0%, rgba(220, 38, 38, 0.15) 100%)",
        border: "1px solid rgba(239, 68, 68, 0.2)",
        transition: "all 0.3s ease",
        "&:hover": {
          background:
            "linear-gradient(135deg, rgba(239, 68, 68, 0.25) 0%, rgba(220, 38, 38, 0.25) 100%)",
          border: "1px solid rgba(239, 68,68,0.4)",
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(239, 68, 68, 0.25)",
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 48,
          color: "#f87171",
          transition: "all 0.3s ease",
        }}
      >
        <Logout />
      </ListItemIcon>
      Logout
    </ListItemButton>
  );
};

export default LogoutButton;
