import { useState } from "react";
import { user } from "../../data/mockData";
import type { UserProfileDTO } from "../../types/userProfile";
import { Alert, Button, Divider, TextField } from "@mui/material";
import { Email, MailOutlined } from "@mui/icons-material";
import { startIcon } from "./StartIcon";
import PasswordField from "./PasswordField";
import { Link } from "react-router";
import GoogleButton from "./GoogleButton";

const LoginForm = ({
  needsActivation,
  setNeedsActivation,
}: {
  needsActivation: boolean;
  setNeedsActivation: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const inputSx = {
    marginBottom: "1rem",
    "& .MuiOutlinedInput-root": {
      "&:hover fieldset": { borderColor: "#4f46e5" },
      "&.Mui-focused fieldset": { borderColor: "#4f46e5" },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: "#4f46e5" },
  };

  const primaryButtonSx = {
    textTransform: "none",
    fontWeight: 600,
    py: 1.2,
    background: "linear-gradient(to right, #4f46e5, #9333ea)",
    "&:hover": {
      background: "linear-gradient(to right, #4338ca, #7e22ce)",
    },
    "&.Mui-disabled": {
      background: "#e5e7eb",
      color: "#9ca3af",
    },
  };

  const [loginEmail, setLoginEmail] = useState<string>("");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [activationResent, setActivationResent] = useState<boolean>(false);
  const canLogin = loginEmail.trim() !== "" && loginPassword !== "";
  const handleLogin = (e: React.SyntheticEvent) => {
    e.preventDefault();
    // TODO:
    handleLoginSuccess(user); //mock user
  };

  const handleLoginSuccess = (user: UserProfileDTO) => {
    if (!user.isActive) {
      setNeedsActivation(true);
      setActivationResent(false);
      return;
    }
    // TODO: save session and redirect
  };
  const handleResendActivation = () => {
    // TODO: resend activation email to user
    setActivationResent(true);
  };
  return (
    <form onSubmit={handleLogin} className="space-y-4">
      {needsActivation && (
        <Alert
          severity="warning"
          icon={<MailOutlined />}
          action={
            !activationResent && (
              <Button
                color="inherit"
                size="small"
                onClick={handleResendActivation}
                sx={{ textTransform: "none", fontWeight: 600 }}
              >
                Reenviar
              </Button>
            )
          }
        >
          {activationResent ? (
            <>
              Te enviamos un nuevo enlace de activación a{" "}
              <strong>{loginEmail}</strong>.
            </>
          ) : (
            <>
              Tu cuenta aún no está activa. Revisa tu correo y activa tu cuenta
              antes de iniciar sesión. ¿El enlace caducó?
            </>
          )}
        </Alert>
      )}

      <TextField
        fullWidth
        required
        type="email"
        label="Correo electrónico"
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
        autoComplete="email"
        slotProps={{
          input: startIcon(<Email className="text-gray-400" />),
        }}
        sx={inputSx}
      />
      <PasswordField
        label="Contraseña"
        value={loginPassword}
        onChange={setLoginPassword}
        autoComplete="current-password"
      />

      <div className="text-right">
        <Link
          to="/forgot-password"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={!canLogin}
        sx={primaryButtonSx}
      >
        Iniciar sesión
      </Button>

      <Divider sx={{ color: "#9ca3af", fontSize: 14 }}>o</Divider>

      <GoogleButton label="Continuar con Google" />
    </form>
  );
};

export default LoginForm;
