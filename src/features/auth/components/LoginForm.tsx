import { useContext, useEffect, useState } from "react";
import { Alert, Button, Divider, TextField } from "@mui/material";
import { Email, MailOutlined } from "@mui/icons-material";
import { startIcon } from "./StartIcon";
import PasswordField from "./PasswordField";
import { Link, useNavigate } from "react-router";
import GoogleButton from "./GoogleButton";
import { inputSx, primaryButtonSx } from "../../../utils/sxStyles/authStyles";
import { useLogin } from "../hooks/useLogin";
import { toast } from "react-toastify";
import { LoginError } from "../LoginError";
import { useSendActivation } from "../hooks/useSendActivation";
import { UserContext } from "../../../context/userContext";
import type { UserProfileDTO } from "../../../types/userProfile";

type Props = {
  needsActivation: boolean;
  activationResent: boolean;
  setNeedsActivation: React.Dispatch<React.SetStateAction<boolean>>;
  setActivationResent: React.Dispatch<React.SetStateAction<boolean>>;
};

const LoginForm = ({
  needsActivation,
  setNeedsActivation,
  activationResent,
  setActivationResent,
}: Props) => {
  const navigate = useNavigate();
  const [loginEmail, setLoginEmail] = useState<string>("");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const ctx = useContext(UserContext);
  const { signIn, isPending: isLoginIn } = useLogin();
  const { resend, isPending: isResending } = useSendActivation();

  const canLogin = loginEmail.trim() !== "" && loginPassword !== "";
  const handleLogin = (e: React.SyntheticEvent) => {
    e.preventDefault();
    signIn(
      { email: loginEmail, password: loginPassword },
      {
        onSuccess: (data) => {
          handleLoginSuccess(data);
        },
        onError: (error) => {
          if (error instanceof LoginError && error.type === "BAD_CREDENTIALS") {
            toast.error("Credenciales inválidas");
          } else {
            setNeedsActivation(true);
            setActivationResent(false);
          }
        },
      },
    );
  };

  const handleLoginSuccess = (data: UserProfileDTO) => {
    ctx?.saveUserData({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      lastLogin: data.lastLogin,
      authProvider: data.authProvider,
      profileImage: data.profileImage,
    });
    navigate("/");
  };
  const handleResendActivation = () => {
    resend({ email: loginEmail });
    setActivationResent(true);
  };

  useEffect(() => {
    if (ctx?.userData) {
      navigate("/");
    }
  }, [ctx, navigate]);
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
                {isResending ? "Enviando" : "Enviar"}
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
        {isLoginIn ? "Entrando" : "Iniciar sesión"}
      </Button>

      <Divider sx={{ color: "#9ca3af", fontSize: 14 }}>o</Divider>

      <GoogleButton label="Continuar con Google" />
    </form>
  );
};

export default LoginForm;
