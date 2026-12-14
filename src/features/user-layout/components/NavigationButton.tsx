import { alpha, ListItemButton, ListItemIcon } from "@mui/material";
import type { NavigationItem } from "../../../types/navigationItem";

const NavigationButton = ({
  item,
  isActive,
}: {
  item: NavigationItem;
  isActive: (path: string) => boolean;
}) => {
  return (
    <ListItemButton
      sx={{
        borderRadius: 2.5,
        py: 1.5,
        px: 2,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        bgcolor: isActive(item.path)
          ? "linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)"
          : "transparent",
        border: isActive(item.path)
          ? "1px solid rgba(99, 102, 241, 0.3)"
          : "1px solid transparent",
        backdropFilter: isActive(item.path) ? "blur(10px)" : "none",
        "&:hover": {
          bgcolor: isActive(item.path)
            ? alpha("#6366f1", 0.3)
            : "rgba(255, 255, 255, 0.05)",
          transform: "translateX(6px)",
          border: "1px solid rgba(255,255,255,0.08)",
        },
        "&::before": isActive(item.path)
          ? {
              content: '""',
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 4,
              height: "70%",
              borderRadius: "0 4px 4px 0",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              boxShadow: "0 0 12px rgba(102, 126, 234, 0.6)",
            }
          : {},
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 48,
          color: isActive(item.path) ? "#818cf8" : "rgba(255,255,255,0.7)",
          transition: "all 0.3s ease",
        }}
      >
        {item.icon}
      </ListItemIcon>
      {item.title}
    </ListItemButton>
  );
};

export default NavigationButton;
