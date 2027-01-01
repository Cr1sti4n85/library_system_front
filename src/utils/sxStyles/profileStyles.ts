export const inputSx = {
  marginBottom: "1rem",
  "& .MuiOutlinedInput-root": {
    "&:hover fieldset": { borderColor: "#4f46e5" },
    "&.Mui-focused fieldset": { borderColor: "#4f46e5" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#4f46e5" },
};

export const primaryButtonSx = {
  textTransform: "none",
  fontWeight: 600,
  background: "linear-gradient(to right, #4f46e5, #9333ea)",
  "&:hover": {
    background: "linear-gradient(to right, #4338ca, #7e22ce)",
  },
  "&.Mui-disabled": {
    background: "#e5e7eb",
    color: "#9ca3af",
  },
};
