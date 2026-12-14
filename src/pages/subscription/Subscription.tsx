import { Card, CardContent, Typography } from "@mui/material";

import type {} from "../../types/subscription";
import { dummySubscription } from "../../data/mockData";
import { SubscriptionCard } from "../../features/subscription/components/SubscriptionCard";

const Subscription = () => {
  const subscription = dummySubscription;

  return (
    <div>
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-500 py-8">
        <div className="px-4 sm:px-6 lg:px-8">
          {/* header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center space-x-5">
              <img
                src="/books-icon.png"
                alt="books icon"
                className="w-10 h-10"
              />
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Mi suscripción
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Consulta el estado de tu plan y administra tu cuenta
            </p>
          </div>

          {/* current subscription */}
          {subscription ? (
            <SubscriptionCard subscription={subscription} />
          ) : (
            <Card>
              <CardContent sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="body1" sx={{ color: "text.secondary" }}>
                  No tienes una suscripción activa.
                </Typography>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Subscription;
