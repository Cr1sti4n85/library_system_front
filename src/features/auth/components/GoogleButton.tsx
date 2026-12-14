import { Google } from "@mui/icons-material";
import { Button } from "@mui/material";

const outlinedButtonSx = {
  textTransform: "none",
  fontWeight: 600,
  py: 1.2,
  borderColor: "#4f46e5",
  color: "#4f46e5",
  "&:hover": { borderColor: "#4338ca", bgcolor: "#eef2ff" },
};

const GoogleButton = ({ label }: { label: string }) => {
  const GOOGLE_OAUTH = import.meta.env.VITE_GOOGLE_OAUTH as string;

  return (
    <Button
      fullWidth
      variant="outlined"
      startIcon={<Google />}
      onClick={() => {
        window.location.replace(GOOGLE_OAUTH);
      }}
      sx={outlinedButtonSx}
    >
      {label}
    </Button>
  );
};

export default GoogleButton;
