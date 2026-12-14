import { Button, Divider, TextField } from "@mui/material";
import { useState } from "react";
import { startIcon } from "./StartIcon";
import { Email, Person, Phone } from "@mui/icons-material";
import PasswordField from "./PasswordField";
import GoogleButton from "./GoogleButton";
import { inputSx, primaryButtonSx } from "../../../utils/sxStyles/authStyles";

type Props = {
  setRegisteredEmail: React.Dispatch<React.SetStateAction<string | null>>;
};

const SignupForm = ({ setRegisteredEmail }: Props) => {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const handleSignup = (e: React.SyntheticEvent) => {
    e.preventDefault();
    //TODO:
    setRegisteredEmail(email);
  };
  const passwordsMismatch =
    confirmPassword !== "" && password !== confirmPassword;
  const canSignup =
    fullName.trim() !== "" &&
    email.trim() !== "" &&
    password !== "" &&
    confirmPassword !== "" &&
    password === confirmPassword;

  return (
    <form onSubmit={handleSignup} className="space-y-4">
      <TextField
        fullWidth
        required
        label="Nombre completo"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        autoComplete="name"
        slotProps={{
          input: startIcon(<Person className="text-gray-400" />),
        }}
        sx={inputSx}
      />
      <TextField
        fullWidth
        required
        type="email"
        label="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        slotProps={{
          input: startIcon(<Email className="text-gray-400" />),
        }}
        sx={inputSx}
      />
      <TextField
        fullWidth
        type="tel"
        label="Teléfono (opcional)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        autoComplete="tel"
        slotProps={{
          input: startIcon(<Phone className="text-gray-400" />),
        }}
        sx={inputSx}
      />
      <PasswordField
        label="Contraseña"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
      />
      <PasswordField
        label="Confirmar contraseña"
        value={confirmPassword}
        onChange={setConfirmPassword}
        autoComplete="new-password"
        error={passwordsMismatch}
        helperText={passwordsMismatch ? "Las contraseñas no coinciden" : ""}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={!canSignup}
        sx={primaryButtonSx}
      >
        Crear cuenta
      </Button>

      <Divider sx={{ color: "#9ca3af", fontSize: 14 }}>o</Divider>

      <GoogleButton label="Registrarse con Google" />
    </form>
  );
};

export default SignupForm;
