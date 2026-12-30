import { Close } from "@mui/icons-material";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";
import type { ReservationDTO } from "../../../types/reservation";
import { formatDate } from "../../../utils/formatDate";
import { getStatusColor } from "../../../utils/getStatusColor";
import { statusLabels } from "../../../utils/constants";

type Props = {
  open: boolean;
  reservation: ReservationDTO | null;
  onClose: () => void;
  onCancel: (id: number) => void;
  onConfirm: (id: number) => void;
};

const Field = ({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) => {
  if (value === undefined || value === null || value === "") return null;

  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase">{label}</p>
      <p className="text-sm font-semibold text-gray-800 wrap-break-word">
        {value}
      </p>
    </div>
  );
};

const ReservationModal = ({
  open,
  reservation,
  onClose,
  onCancel,
  onConfirm,
}: Props) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<"cancel" | "confirm" | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!reservation) return null;

  const { id, bookId, status } = reservation;
  const statusColor = getStatusColor(status);
  const canCancel = status === "PENDING" || status === "AVAILABLE";
  const date = (value?: string | null) => (value ? formatDate(value) : null);

  const handleClose = () => {
    if (loading) return; // avoids closing modal while making a query
    setError(null);
    onClose();
  };

  const runAction = (
    type: "cancel" | "confirm",
    action: (id: number) => void,
  ) => {
    if (id === undefined) return;
    setLoading(type);
    setError(null);
    try {
      action(id);
      onClose();
    } catch {
      setError(
        type === "cancel"
          ? "No se pudo cancelar la reservación. Inténtalo de nuevo."
          : "No se pudo confirmar la reservación. Inténtalo de nuevo.",
      );
    } finally {
      setLoading(null);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      {/* header */}
      <div
        className={`bg-linear-to-r ${statusColor.gradient} px-6 py-4 flex items-start justify-between gap-4`}
      >
        <div>
          <p
            className={`${statusColor.text} font-bold text-sm uppercase tracking-wider`}
          >
            {statusLabels[status]}
          </p>
          <h2 className="text-xl font-bold text-gray-900">
            {reservation.bookTitle ?? "Reservación"}
          </h2>
        </div>
        <IconButton
          onClick={handleClose}
          disabled={loading !== null}
          aria-label="Cerrar"
        >
          <Close />
        </IconButton>
      </div>

      <DialogContent>
        <div className="space-y-5">
          {error && <Alert severity="error">{error}</Alert>}

          <section>
            <h3 className="font-bold text-gray-900 mb-2">Libro</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Autor" value={reservation.bookAuthor} />
              <Field label="ISBN" value={reservation.bookIsbn} />
              <Field label="Id del libro" value={bookId} />
              <Field
                label="Disponibilidad"
                value={
                  reservation.isBookAvailable ? "Disponible" : "No disponible"
                }
              />
            </div>
          </section>

          <section>
            <h3 className="font-bold text-gray-900 mb-2">Reservación</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Folio" value={id} />
              <Field
                label="Posición en la fila"
                value={status === "PENDING" ? reservation.queuePosition : null}
              />
              <Field label="Usuario" value={reservation.username} />
              <Field label="Correo" value={reservation.email} />
              <Field label="Reservada" value={date(reservation.reservedAt)} />
              <Field
                label="Disponible desde"
                value={date(reservation.availableAt)}
              />
              <Field
                label="Disponible hasta"
                value={date(reservation.availableUntil)}
              />
              <Field label="Confirmada" value={date(reservation.fulfilledAt)} />
              <Field label="Cancelada" value={date(reservation.cancelledAt)} />
              <Field
                label="Notificación"
                value={reservation.notificationSent ? "Enviada" : "No enviada"}
              />
              <Field label="Notas" value={reservation.notes} />
            </div>
          </section>
        </div>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, flexWrap: "wrap", gap: 1 }}>
        {canCancel && (
          <Button
            color="error"
            variant="outlined"
            loading={loading === "cancel"}
            disabled={loading !== null || id === undefined}
            onClick={() => runAction("cancel", onCancel)}
          >
            Cancelar reservación
          </Button>
        )}
        {status === "AVAILABLE" && (
          <Button
            variant="contained"
            loading={loading === "confirm"}
            disabled={loading !== null || id === undefined}
            onClick={() => runAction("confirm", onConfirm)}
          >
            Confirmar reservación
          </Button>
        )}
        {status === "FULFILLED" && (
          <Button
            variant="contained"
            disabled={bookId === undefined}
            onClick={() => navigate(`/books/${bookId}`)}
          >
            Ir al libro
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ReservationModal;
