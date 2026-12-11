export const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    "&:hover fieldset": { borderColor: "#4f46e5" },
    "&.Mui-focused fieldset": { borderColor: "#4f46e5" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#4f46e5" },
};

export const buttonSx = {
  textTransform: "none",
  fontWeight: 600,
  py: 1.2,
  background: "linear-gradient(to right, #4f46e5, #9333ea)",
  "&:hover": {
    background: "linear-gradient(to right, #4338ca, #7e22ce)",
  },
  "&.Mui-disabled": { background: "#e5e7eb", color: "#9ca3af" },
};
