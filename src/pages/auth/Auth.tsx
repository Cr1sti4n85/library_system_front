import { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import { MenuBook } from "@mui/icons-material";
import LoginForm from "../../features/auth/components/LoginForm";
import SignupForm from "../../features/auth/components/SignupForm";
import RegistrationMessage from "../../features/auth/components/RegistrationMessage";

export type Mode = "login" | "signup";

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
                activationResent={activationResent}
                setActivationResent={setActivationResent}
              />
            )}

            {/* ---------------- SIGNUP ---------------- */}
            {mode === "signup" && registeredEmail === null && (
              <SignupForm setRegisteredEmail={setRegisteredEmail} />
            )}

            {/* Succesful signup, ask user to activate account */}
            {mode === "signup" && registeredEmail !== null && (
              <RegistrationMessage
                registeredEmail={registeredEmail}
                activationResent={activationResent}
                setActivationResent={setActivationResent}
                setMode={setMode}
                setRegisteredEmail={setRegisteredEmail}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
