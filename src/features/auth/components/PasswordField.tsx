import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { useState } from "react";
import { startIcon } from "./StartIcon";

const inputSx = {
  marginBottom: "1rem",
  "& .MuiOutlinedInput-root": {
    "&:hover fieldset": { borderColor: "#4f46e5" },
    "&.Mui-focused fieldset": { borderColor: "#4f46e5" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#4f46e5" },
};

const PasswordField = ({
  label,
  value,
  onChange,
  autoComplete,
  error,
  helperText,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
}) => {
  const [show, setShow] = useState<boolean>(false);
  return (
    <TextField
      fullWidth
      required
      label={label}
      type={show ? "text" : "password"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      autoComplete={autoComplete}
      error={error}
      helperText={helperText}
      slotProps={{
        input: {
          ...startIcon(<Lock className="text-gray-400" />),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="Mostrar u ocultar contraseña"
                onClick={() => setShow((v) => !v)}
                edge="end"
              >
                {show ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      sx={inputSx}
    />
  );
};

export default PasswordField;
