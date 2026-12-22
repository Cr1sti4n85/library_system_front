import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Button, CircularProgress } from "@mui/material";
import { CheckCircle, ErrorOutlineOutlined } from "@mui/icons-material";
import { useActivate } from "../../features/auth/hooks/useActivate";
import { toast } from "react-toastify";
import { REDIRECT_SECONDS } from "../../utils/constants";

type Status = "loading" | "success" | "error";

const Activation = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const [status, setStatus] = useState<Status>("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [secondsLeft, setSecondsLeft] = useState<number>(REDIRECT_SECONDS);
  const { activate } = useActivate();

  const requestSent = useRef<boolean>(false);

  useEffect(() => {
    if (requestSent.current) return;
    requestSent.current = true;

    if (token) {
      activate(token, {
        onSuccess: () => {
          toast.success("Se ha activado la cuenta");
          setStatus("success");
        },
        onError: (error) => {
          setErrorMessage(error.message);
          setStatus("error");
        },
      });
    }
  }, [token, activate]);

  useEffect(() => {
    if (status !== "success") return;

    if (secondsLeft <= 0) {
      navigate("/auth", { replace: true });
      return;
    }

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [status, secondsLeft, navigate]);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 text-center">
          {status === "loading" && (
            <div className="space-y-4 py-4">
              <CircularProgress sx={{ color: "#4f46e5" }} size={56} />
              <h1 className="text-xl font-bold text-gray-900">
                Activando tu cuenta...
              </h1>
              <p className="text-sm text-gray-600">
                Esto solo tomará un momento.
              </p>
            </div>
          )}

          {status === "success" && (
            <div className="space-y-4 py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600">
                <CheckCircle sx={{ fontSize: 40 }} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                ¡Cuenta{" "}
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  activada
                </span>
                !
              </h1>
              <p className="text-sm text-gray-600">
                Tu cuenta se activó correctamente. Serás redirigido para iniciar
                sesión en {secondsLeft}{" "}
                {secondsLeft === 1 ? "segundo" : "segundos"}.
              </p>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate("/auth", { replace: true })}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  background: "linear-gradient(to right, #4f46e5, #9333ea)",
                  "&:hover": {
                    background: "linear-gradient(to right, #4338ca, #7e22ce)",
                  },
                }}
              >
                Ir a iniciar sesión ahora
              </Button>
            </div>
          )}

          {status === "error" && (
            <div className="space-y-4 py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600">
                <ErrorOutlineOutlined sx={{ fontSize: 40 }} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                No pudimos activar tu cuenta
              </h1>
              <p className="text-sm text-gray-600">{errorMessage}</p>
              <p className="text-sm text-gray-500">
                Es posible que el enlace haya caducado o ya se haya usado.
                Inicia sesión para solicitar un nuevo enlace de activación.
              </p>
              <Link to="/auth" className="block">
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    py: 1.2,
                    borderColor: "#4f46e5",
                    color: "#4f46e5",
                    "&:hover": { borderColor: "#4338ca", bgcolor: "#eef2ff" },
                  }}
                >
                  Ir a iniciar sesión
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Activation;
