import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Alert, Button, CircularProgress } from "@mui/material";
import { CheckCircle, LockReset } from "@mui/icons-material";
import { useResetPass } from "../../features/auth/hooks/useResetPass";
import { primaryButtonSx } from "../../utils/sxStyles/authStyles";
import PasswordField from "../../features/auth/components/PasswordField";
import { REDIRECT_SECONDS } from "../../utils/constants";

const ResetPassword = () => {
  const { resetToken } = useParams<{ resetToken: string }>();
  const navigate = useNavigate();
  const { resetPass } = useResetPass();

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(REDIRECT_SECONDS);

  const passwordsMismatch =
    confirmPassword !== "" && password !== confirmPassword;
  const canSubmit =
    password !== "" && confirmPassword !== "" && password === confirmPassword;

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!canSubmit || !resetToken) return;

    setSubmitting(true);
    setError(null);
    resetPass(
      { resetToken, password },
      {
        onSuccess: () => {
          setSuccess(true);
        },
        onError: (error) => {
          setError(error.message || "Ocurrió un error inesperado.");
        },
      },
    );
    setSubmitting(false);
  };

  useEffect(() => {
    if (!success) return;

    if (secondsLeft <= 0) {
      navigate("/auth", { replace: true });
      return;
    }

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [success, secondsLeft, navigate]);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {!success && (
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg mb-4">
              <LockReset sx={{ fontSize: 36 }} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Restablecer{" "}
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                contraseña
              </span>
            </h1>
            <p className="text-gray-600 mt-1">
              Elige una contraseña nueva para tu cuenta
            </p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {!resetToken && (
                <Alert severity="error">
                  El enlace de restablecimiento no es válido.
                </Alert>
              )}
              {error && (
                <Alert severity="error" onClose={() => setError(null)}>
                  {error}{" "}
                  <Link
                    to="/forgot-password"
                    className="font-semibold underline"
                  >
                    Solicitar un nuevo enlace
                  </Link>
                </Alert>
              )}

              <PasswordField
                label="Nueva contraseña"
                value={password}
                onChange={setPassword}
                disabled={submitting}
              />
              <PasswordField
                label="Confirmar contraseña"
                value={confirmPassword}
                onChange={setConfirmPassword}
                error={passwordsMismatch}
                helperText={
                  passwordsMismatch ? "Las contraseñas no coinciden" : ""
                }
                disabled={submitting}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={!canSubmit || submitting || !resetToken}
                sx={primaryButtonSx}
              >
                {submitting ? (
                  <CircularProgress size={24} sx={{ color: "#4f46e5" }} />
                ) : (
                  "Restablecer contraseña"
                )}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600">
                <CheckCircle sx={{ fontSize: 40 }} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                ¡Contraseña{" "}
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  actualizada
                </span>
                !
              </h2>
              <p className="text-sm text-gray-600">
                Ya puedes iniciar sesión con tu nueva contraseña. Serás
                redirigido en {secondsLeft}{" "}
                {secondsLeft === 1 ? "segundo" : "segundos"}.
              </p>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/auth", { replace: true })}
                sx={primaryButtonSx}
              >
                Ir a iniciar sesión ahora
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
