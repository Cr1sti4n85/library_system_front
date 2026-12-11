import { useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Button,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import {
  AccessTime,
  Email,
  Lock,
  Person,
  PhotoCamera,
  Phone,
  Save,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { user } from "../../data/mockData";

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
  background: "linear-gradient(to right, #4f46e5, #9333ea)",
  "&:hover": {
    background: "linear-gradient(to right, #4338ca, #7e22ce)",
  },
  "&.Mui-disabled": {
    background: "#e5e7eb",
    color: "#9ca3af",
  },
};

const formatLastLogin = (iso: string) =>
  new Date(iso).toLocaleString("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
  });

const Profile = () => {
  const [fullName, setFullName] = useState<string>(user.fullName);
  const [email, setEmail] = useState<string>(user.email);
  const [phone, setPhone] = useState<string>(user.phone ?? "");
  const [profileImage, setProfileImage] = useState<string | null>(
    user.profileImage ?? null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [showCurrent, setShowCurrent] = useState<boolean>(false);
  const [showNew, setShowNew] = useState<boolean>(false);

  // Validations
  const fullNameEmpty = fullName.trim() === "";
  const emailEmpty = email.trim() === "";
  const canSaveProfile = !fullNameEmpty && !emailEmpty;
  const canChangePassword =
    currentPassword.trim() !== "" && newPassword.trim() !== "";

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Solo vista previa local; la subida real va en la lógica.
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <div className="bg-white border-b border-gray-200 text-center">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-4xl text-gray-900 mb-2">
            <h1 className="font-bold">
              Mi{" "}
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Perfil
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Administra tu información personal y tu seguridad
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          {/* Tarjeta lateral: avatar */}
          <aside className="lg:w-72">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 text-center">
              <div className="relative inline-block mb-4">
                <Avatar
                  src={profileImage ?? undefined}
                  alt={fullName}
                  sx={{
                    width: 128,
                    height: 128,
                    bgcolor: "#e0e7ff",
                    color: "#4f46e5",
                    border: "4px solid #eef2ff",
                  }}
                >
                  <Person sx={{ fontSize: 72 }} />
                </Avatar>
                <IconButton
                  aria-label="Cambiar imagen"
                  onClick={() => fileInputRef.current?.click()}
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    bgcolor: "#4f46e5",
                    color: "#fff",
                    border: "3px solid #fff",
                    "&:hover": { bgcolor: "#4338ca" },
                  }}
                  size="small"
                >
                  <PhotoCamera fontSize="small" />
                </IconButton>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </div>

              <h2 className="text-lg font-bold text-gray-900 line-clamp-2">
                {fullName || "Sin nombre"}
              </h2>
              <p className="text-sm text-gray-600 mb-4 break-all">{email}</p>

              <div className="pt-4 border-t border-gray-200 flex  justify-center gap-2 text-xs text-gray-500">
                <AccessTime sx={{ fontSize: 16 }} />
                <span>Último acceso: {formatLastLogin(user.lastLogin)}</span>
              </div>
            </div>
          </aside>

          {/* Forms */}
          <section className="flex-1 space-y-6">
            {/* Personal Info */}
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                Información personal
              </h3>

              <div className="space-y-4">
                <TextField
                  fullWidth
                  required
                  label="Nombre completo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  error={fullNameEmpty}
                  helperText={fullNameEmpty ? "El nombre es obligatorio" : ""}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person className="text-gray-400" />
                        </InputAdornment>
                      ),
                    },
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
                  error={emailEmpty}
                  helperText={emailEmpty ? "El correo es obligatorio" : ""}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email className="text-gray-400" />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={inputSx}
                />
                <TextField
                  fullWidth
                  type="tel"
                  label="Teléfono"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone className="text-gray-400" />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={inputSx}
                />
              </div>

              <div className="flex justify-end mt-6">
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!canSaveProfile}
                  startIcon={<Save />}
                  sx={primaryButtonSx}
                >
                  Guardar cambios
                </Button>
              </div>
            </form>

            {/* Change Password */}
            {user.authProvider === "LOCAL" && (
              <form
                onSubmit={handleChangePassword}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                  Cambiar contraseña
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Contraseña actual"
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    autoComplete="current-password"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock className="text-gray-400" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="Mostrar u ocultar contraseña"
                              onClick={() => setShowCurrent((v) => !v)}
                              edge="end"
                            >
                              {showCurrent ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={inputSx}
                  />
                  <TextField
                    fullWidth
                    label="Nueva contraseña"
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock className="text-gray-400" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="Mostrar u ocultar contraseña"
                              onClick={() => setShowNew((v) => !v)}
                              edge="end"
                            >
                              {showNew ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={inputSx}
                  />
                </div>

                {!canChangePassword && (currentPassword || newPassword) && (
                  <Alert severity="info" sx={{ mt: 3 }}>
                    Completa ambos campos para cambiar tu contraseña.
                  </Alert>
                )}

                <div className="flex justify-end mt-6">
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={!canChangePassword}
                    startIcon={<Lock />}
                    sx={primaryButtonSx}
                  >
                    Cambiar contraseña
                  </Button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
