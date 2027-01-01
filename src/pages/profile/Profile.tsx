import { useContext, useRef, useState } from "react";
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
import { UserContext } from "../../context/userContext";
import { formatLastLogin } from "../../utils/formatLastLogin";
import { useUpdateProfile } from "../../features/profile/hooks/useUpdateProfile";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import { inputSx, primaryButtonSx } from "../../utils/sxStyles/profileStyles";
import { parseUpdatedUser } from "../../schemas/updateProfileSchema";

const Profile = () => {
  const { userData } = useAuth();
  const ctx = useContext(UserContext);
  const { update } = useUpdateProfile();
  const [error, setError] = useState<{
    message: string;
    path: string;
  } | null>(null);
  const [fullName, setFullName] = useState<string>(userData?.fullName || "");
  const [email, setEmail] = useState<string>(userData?.email || "");
  const [phone, setPhone] = useState<string | null>(userData?.phone ?? "");
  const [profileImage, setProfileImage] = useState<string | null>(
    userData?.profileImage ?? "",
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [showCurrent, setShowCurrent] = useState<boolean>(false);
  const [showNew, setShowNew] = useState<boolean>(false);

  // Validations
  const fullNameEmpty = fullName?.trim() === "";
  const emailEmpty = email?.trim() === "";
  const canSaveProfile = !fullNameEmpty && !emailEmpty;
  const canChangePassword =
    currentPassword.trim() !== "" && newPassword.trim() !== "";

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const result = parseUpdatedUser({
      fullName,
      email,
      phone: phone || null,
      profileImage: profileImage || null,
    });
    if (result.error && result.errors) {
      setError({
        message: result.errors[0].message,
        path: result.errors[0].path[0] as string,
      });
      return;
    }
    const updatedUser = { fullName, email, phone, profileImage };
    update(updatedUser, {
      onSuccess: (data) => {
        toast.success("Perfil actualizado con éxito.");
        ctx?.saveUserData(data);
        setError(null);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  const handleChangePassword = (e: React.SyntheticEvent) => {
    e.preventDefault();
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
                <span>
                  Último acceso:{" "}
                  {userData && formatLastLogin(userData?.lastLogin)}
                </span>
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
                  error={error?.path === "fullName"}
                  helperText={error?.path === "fullName" ? error.message : ""}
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
                  error={error?.path === "email"}
                  helperText={error?.path === "email" ? error.message : ""}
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
                  error={error?.path === "phone"}
                  helperText={error?.path === "phone" ? error.message : ""}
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
            {userData?.authProvider === "LOCAL" && (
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
