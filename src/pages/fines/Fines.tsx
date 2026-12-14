import { useNavigate } from "react-router";
import {
  Block,
  CheckCircle,
  Gavel,
  HourglassBottom,
} from "@mui/icons-material";
import FineCard from "../../features/fine/components/FineCard";
import type { FineDTO } from "../../types/fine";
import { fines } from "../../data/mockData";

// declare const fines: FineDTO[];

const formatAmount = (amount: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);

const Fines = () => {
  const navigate = useNavigate();

  const pendingFines = fines.filter((f) => f.status === "PENDING");
  const paidFines = fines.filter((f) => f.status === "PAID");
  const waivedFines = fines.filter((f) => f.status === "WAIVED");
  const pendingTotal = pendingFines.reduce((acc, f) => acc + f.amount, 0);

  const handlePay = (fine: FineDTO) => {
    navigate(`/fines/${fine.id}/payment`);
  };

  const stats = [
    {
      label: "Total de multas",
      value: fines.length,
      icon: <Gavel className="w-8 h-8 text-white" />,
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      label: "Multas pagadas",
      value: paidFines.length,
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      gradient: "from-green-500 to-emerald-600",
    },
    {
      label: "Multas pendientes",
      value: pendingFines.length,
      icon: <HourglassBottom className="w-8 h-8 text-white" />,
      gradient: "from-yellow-500 to-amber-600",
    },
    {
      label: "Multas canceladas",
      value: waivedFines.length,
      icon: <Block className="w-8 h-8 text-white" />,
      gradient: "from-gray-500 to-slate-600",
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center space-x-5">
            <Gavel className="w-10 h-10 text-indigo-600" />
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Mis multas
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Consulta tus multas y paga las que estén pendientes
          </p>
        </div>

        {/* stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-4xl font-extrabold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`p-4 bg-linear-to-br ${stat.gradient} rounded-xl shadow-lg`}
                >
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* pending section */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <HourglassBottom className="text-amber-600" />
            Multas pendientes
          </h2>
          {pendingFines.length > 0 && (
            <p className="text-sm font-semibold text-gray-600">
              Total a pagar:{" "}
              <span className="text-lg font-extrabold text-amber-700">
                {formatAmount(pendingTotal)}
              </span>
            </p>
          )}
        </div>

        {pendingFines.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingFines.map((fine) => (
              <FineCard key={fine.id} fine={fine} onPay={handlePay} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mb-2" />
            <p className="text-gray-700 font-semibold">
              No tienes multas pendientes
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fines;
