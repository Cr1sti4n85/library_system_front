import { MarkEmailRead } from "@mui/icons-material";
import { Alert, Button } from "@mui/material";
import type { Mode } from "../../../pages/auth/Auth";
import {
  outlinedButtonSx,
  primaryButtonSx,
} from "../../../utils/sxStyles/authStyles";

type Props = {
  registeredEmail: string | null;
  activationResent: boolean;
  setActivationResent: (value: React.SetStateAction<boolean>) => void;
  setMode: (value: React.SetStateAction<Mode>) => void;
  setRegisteredEmail: React.Dispatch<React.SetStateAction<string | null>>;
};

const RegistrationMessage = ({
  registeredEmail,
  activationResent,
  setActivationResent,
  setMode,
  setRegisteredEmail,
}: Props) => {
  const handleResendActivation = () => {
    // TODO: resend activation email to user
    setActivationResent(true);
  };
  return (
    <div className="text-center space-y-4 py-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600">
        <MarkEmailRead sx={{ fontSize: 36 }} />
      </div>
      <h2 className="text-xl font-bold text-gray-900">¡Revisa tu correo!</h2>
      <p className="text-sm text-gray-600">
        Te enviamos un enlace de activación a{" "}
        <strong className="text-gray-900">{registeredEmail}</strong>. Debes
        activar tu cuenta antes de poder iniciar sesión.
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
  );
};

export default RegistrationMessage;
