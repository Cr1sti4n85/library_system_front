import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography,
} from "@mui/material";
import {
  CalendarToday,
  Event,
  Inventory2,
  ManageAccounts,
  Schedule,
  WorkspacePremium,
} from "@mui/icons-material";
import type {
  SubscriptionDTO,
  SubscriptionStatus,
} from "../../../types/subscription";
import { formatDate } from "../../../utils/formatDate";
import { DateItem } from "./DateItem";
import { formatPrice } from "../../../utils/formatPrice";

const CUSTOMER_PORTAL_URL = import.meta.env.VITE_CUSTOMER_PORTAL_URL as string;

const statusConfig: Record<
  SubscriptionStatus,
  { label: string; color: "success" | "error" | "warning" | "default" | "info" }
> = {
  ACTIVE: { label: "Activa", color: "success" },
  CANCELED: { label: "Cancelada", color: "default" },
  EXPIRED: { label: "Vencida", color: "error" },
  PENDING: { label: "Pendiente", color: "info" },
  PAYMENT_FAILED: { label: "Pago fallido", color: "warning" },
};

export const SubscriptionCard = ({
  subscription,
}: {
  subscription: SubscriptionDTO;
}) => {
  const status = statusConfig[subscription.status];
  const description = subscription.planDescription;

  const goToPortal = () => {
    window.location.href = CUSTOMER_PORTAL_URL;
  };

  return (
    <Card component="article">
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* plan icon */}
          <Box
            sx={{
              width: 80,
              height: 120,
              borderRadius: 2,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <WorkspacePremium
              sx={{ fontSize: 40, color: "white", opacity: 0.9 }}
            />
          </Box>

          {/* plan info */}
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
                mb: 0.5,
              }}
            >
              <Typography variant="h6">{subscription.planName}</Typography>
              <Chip
                size="small"
                label={status.label}
                color={status.color}
                variant="outlined"
              />
            </Box>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              {description}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#667eea" }}>
              {formatPrice(subscription.price, subscription.currency)}
              <Typography
                component="span"
                variant="caption"
                sx={{ color: "text.secondary", ml: 0.5 }}
              >
                {subscription.currency}
              </Typography>
            </Typography>
          </Box>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", md: "block" } }}
          />

          {/* subscription details */}
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 2,
                mb: 2,
              }}
            >
              <DateItem
                label="Fecha de inicio"
                value={formatDate(subscription.startDate)}
                icon={<CalendarToday sx={{ fontSize: 14, color: "#667eea" }} />}
              />
              <DateItem
                label="Fecha de término"
                value={formatDate(subscription.endDate)}
                icon={<Event sx={{ fontSize: 14, color: "#667eea" }} />}
              />
              <DateItem
                label="Días restantes"
                value={`${Math.max(subscription.daysRemaining, 0)} días`}
                icon={<Schedule sx={{ fontSize: 14, color: "#10b981" }} />}
              />
              <DateItem
                label="Libros permitidos"
                value={`${subscription.maxBooksAllowed} (${subscription.maxDaysPerBook} días c/u)`}
                icon={<Inventory2 sx={{ fontSize: 14, color: "#667eea" }} />}
              />
            </Box>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Renovación automática:{" "}
              <strong>{subscription.autoRenew ? "Sí" : "No"}</strong>
            </Typography>
          </Box>
        </Box>

        {/* notes */}
        {subscription.notes && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              bgcolor: "rgba(59, 130, 246, 0.05)",
              border: "1px solid rgba(59, 130, 246, 0.2)",
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", fontStyle: "italic" }}
            >
              <strong>Nota: </strong>
              {subscription.notes}
            </Typography>
          </Box>
        )}

        <Divider sx={{ my: 2 }} />

        {/* action buttons */}
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          <Button
            size="small"
            variant="outlined"
            startIcon={<ManageAccounts />}
            onClick={goToPortal}
            sx={{ borderColor: "#667eea" }}
          >
            Administrar suscripción
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};
