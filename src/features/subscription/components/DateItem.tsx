import { Box, Typography } from "@mui/material";

export const DateItem = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) => (
  <Box>
    <Typography
      variant="caption"
      sx={{ color: "text.secondary", display: "block", mb: 0.5 }}
    >
      {label}
    </Typography>
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      {icon}
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  </Box>
);
