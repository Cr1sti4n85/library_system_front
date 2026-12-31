import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Typography,
} from "@mui/material";
import { formatPrice } from "../../utils/formatPrice";
import useSubscriptionPlans from "../../features/subscription/hooks/usePlans";
import { useSubscribe } from "../../features/subscription/hooks/useSubscribe";

const planImages: Record<string, string> = {
  BASIC_MONTHLY: "/plan-basic.webp",
  PREMIUM_MONTHLY: "/plan-premium.webp",
};

const SubscriptionPlans = () => {
  const { subscribe } = useSubscribe();
  const [subscribingId, setSubscribingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { subscriptionPlansData, isPending } = useSubscriptionPlans();

  const handleSubscribe = async (planId: number) => {
    setSubscribingId(planId);
    setError(null);
    subscribe(
      { planId },
      {
        onSuccess: (data) => {
          setSubscribingId(null);

          window.location.assign(data.checkoutUrl);
        },
        onError: (error) => {
          setError(error.message);
          setSubscribingId(null);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-500 py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Planes de suscripción
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Elige el plan que mejor se adapte a ti
          </p>
        </div>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {isPending ? (
          <div className="flex justify-center py-12">
            <CircularProgress />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {subscriptionPlansData?.map((plan) => (
              <Card
                key={plan.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: 3, flexGrow: 1 }}>
                  <Typography
                    variant="h5"
                    component="h2"
                    sx={{ fontWeight: 700 }}
                  >
                    {plan.planName}
                  </Typography>
                  {planImages[plan.planCode] && (
                    <img
                      src={planImages[plan.planCode]}
                      alt={`Imagen del plan ${plan.planName}`}
                      className="w-full h-40 object-contain my-4"
                    />
                  )}
                  <Typography sx={{ color: "text.secondary", mt: 1 }}>
                    {plan.description}
                  </Typography>

                  <Typography variant="h4" sx={{ fontWeight: 700, mt: 3 }}>
                    {formatPrice(plan.price, plan.currency)}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    por {plan.durationDays} días
                  </Typography>

                  <ul className="mt-4 space-y-2 text-gray-700">
                    <li>✓ Libros permitidos: {plan.maxBooksAllowed}</li>
                    <li>✓ Días máximos por libro: {plan.maxDaysPerBook}</li>
                    <li>✓ Renovaciones máximas: {plan.maxRenewals}</li>
                  </ul>
                </CardContent>

                <CardActions sx={{ p: 3, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    disabled={subscribingId !== null}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    {subscribingId === plan.id
                      ? "Suscribiendo..."
                      : "Suscribirme"}
                  </Button>
                </CardActions>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPlans;
