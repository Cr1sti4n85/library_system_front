import { useState } from "react";
import { Alert, Button, Tab, Tabs } from "@mui/material";
import { MarkEmailRead, MenuBook } from "@mui/icons-material";
import LoginForm from "../../components/auth/LoginForm";
import SignupForm from "../../components/auth/SignupForm";

type Mode = "login" | "signup";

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

const outlinedButtonSx = {
  textTransform: "none",
  fontWeight: 600,
  py: 1.2,
  borderColor: "#4f46e5",
  color: "#4f46e5",
  "&:hover": { borderColor: "#4338ca", bgcolor: "#eef2ff" },
};

const Auth = () => {
  const [mode, setMode] = useState<Mode>("login");

  const [needsActivation, setNeedsActivation] = useState<boolean>(false);
  const [activationResent, setActivationResent] = useState<boolean>(false);

  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const handleModeChange = (_: React.SyntheticEvent, value: Mode) => {
    setMode(value);
    setNeedsActivation(false);
    setActivationResent(false);
    setRegisteredEmail(null);
  };

  const handleResendActivation = () => {
    // TODO: resend activation email to user
    setActivationResent(true);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg mb-4">
            <MenuBook sx={{ fontSize: 36 }} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenido a la{" "}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Biblioteca
            </span>
          </h1>
          <p className="text-gray-600 mt-1">
            {mode === "login"
              ? "Inicia sesión para continuar"
              : "Crea tu cuenta en unos pasos"}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
          <Tabs
            value={mode}
            onChange={handleModeChange}
            variant="fullWidth"
            slotProps={{ indicator: { style: { backgroundColor: "#4f46e5" } } }}
            sx={{
              borderBottom: "1px solid #e5e7eb",
              "& .MuiTab-root": { textTransform: "none", fontWeight: 600 },
              "& .Mui-selected": { color: "#4f46e5 !important" },
            }}
          >
            <Tab value="login" label="Iniciar sesión" />
            <Tab value="signup" label="Registrarse" />
          </Tabs>

          <div className="p-6">
            {/* ---------------- LOGIN ---------------- */}
            {mode === "login" && (
              <LoginForm
                needsActivation={needsActivation}
                setNeedsActivation={setNeedsActivation}
              />
            )}

            {/* ---------------- SIGNUP ---------------- */}
            {mode === "signup" && registeredEmail === null && <SignupForm />}

            {/* Succesful signup, ask user to activate account */}
            {mode === "signup" && registeredEmail !== null && (
              <div className="text-center space-y-4 py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600">
                  <MarkEmailRead sx={{ fontSize: 36 }} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  ¡Revisa tu correo!
                </h2>
                <p className="text-sm text-gray-600">
                  Te enviamos un enlace de activación a{" "}
                  <strong className="text-gray-900">{registeredEmail}</strong>.
                  Debes activar tu cuenta antes de poder iniciar sesión.
                </p>
                {activationResent && (
                  <Alert severity="success">
                    Enviamos un nuevo enlace de activación.
                  </Alert>
                )}
                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    variant="outlined"
                    onClick={handleResendActivation}
                    sx={outlinedButtonSx}
                  >
                    Reenviar correo de activación
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => {
                      setMode("login");
                      setRegisteredEmail(null);
                      setActivationResent(false);
                    }}
                    sx={primaryButtonSx}
                  >
                    Ir a iniciar sesión
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
