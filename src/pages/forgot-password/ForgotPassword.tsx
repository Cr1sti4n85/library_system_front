import { useState } from "react";
import { Link } from "react-router";
import { Alert, Button, InputAdornment, TextField } from "@mui/material";
import {
  ArrowBack,
  Email,
  LockReset,
  MarkEmailRead,
} from "@mui/icons-material";
import { buttonSx, textFieldSx } from "../../utils/sxStyles/forgotPassStyles";
import { useForgotPass } from "../../features/auth/hooks/useForgotPass";

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const [sent, setSent] = useState<boolean>(false);
  const { forgot } = useForgotPass();

  const canSubmit = email.trim() !== "" && email.includes("@");

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    forgot(
      { email },
      {
        onSuccess: () => {
          setSent(true);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg mb-4">
            <LockReset sx={{ fontSize: 36 }} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Recupera tu{" "}
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              contraseña
            </span>
          </h1>
          <p className="text-gray-600 mt-1">
            Te enviaremos un enlace para restablecerla
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-gray-600">
                Ingresa el correo con el que te registraste y te enviaremos las
                instrucciones.
              </p>
              <TextField
                fullWidth
                required
                type="email"
                label="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email className="text-gray-400" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={textFieldSx}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={!canSubmit}
                sx={buttonSx}
              >
                Enviar enlace
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600">
                <MarkEmailRead sx={{ fontSize: 36 }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                ¡Correo enviado!
              </h2>
              <p className="text-sm text-gray-600">
                Si <strong className="text-gray-900">{email}</strong> está
                registrado, recibirás un enlace para restablecer tu contraseña.
              </p>
              <Alert severity="info" sx={{ textAlign: "left" }}>
                ¿No lo ves? Revisa tu carpeta de spam o{" "}
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="font-semibold text-indigo-600 hover:text-indigo-800 underline"
                >
                  intenta con otro correo
                </button>
                .
              </Alert>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <Link
              to="/auth"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <ArrowBack sx={{ fontSize: 16 }} />
              Volver a iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
