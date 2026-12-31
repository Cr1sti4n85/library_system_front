import {
  Block,
  CheckCircle,
  Gavel,
  HourglassBottom,
} from "@mui/icons-material";
import FineCard from "../../features/fine/components/FineCard";
import type { FineDTO, FineStatus } from "../../types/fine";
import { useState } from "react";
import { fineTabs } from "./finesTabs";
import useFines from "../../features/fine/hooks/useFines";
import useFinesByStatus from "../../features/fine/hooks/useFinesByStatus";
import { formatPrice } from "../../utils/formatPrice";
import { usePayFine } from "../../features/fine/hooks/usePayFine";

const Fines = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [status, setStatus] = useState<FineStatus>("PENDING");
  const { allFines } = useFines();
  const { myFinesByStatus } = useFinesByStatus(status);
  const { pay, isPending } = usePayFine();
  const pendingFines = myFinesByStatus?.content.filter(
    (f) => f.status === "PENDING",
  );
  const pendingTotal = pendingFines?.reduce((acc, f) => acc + f.amount, 0);
  const items = allFines?.content || [];

  const handleTabChange = (fineStatus: FineStatus, index: number) => {
    setActiveTab(index);
    setStatus(fineStatus);
  };

  const handlePay = (fine: FineDTO) => {
    pay(fine.id);
  };

  const stats = [
    {
      label: "Total de multas",
      value: items.length,
      icon: <Gavel className="w-8 h-8 text-white" />,
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      label: "Multas pagadas",
      value: items.filter((i) => i.status === "PAID").length,
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      gradient: "from-green-500 to-emerald-600",
    },
    {
      label: "Multas pendientes",
      value: items.filter((i) => i.status === "PENDING").length,
      icon: <HourglassBottom className="w-8 h-8 text-white" />,
      gradient: "from-yellow-500 to-amber-600",
    },
    {
      label: "Multas canceladas",
      value: items.filter((i) => i.status === "WAIVED").length,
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
        {/* TABS */}
        <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
          <div className="flex border-b border-gray-200">
            {fineTabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => handleTabChange(tab.status, index)}
                className={`flex-1 px-6 py-3 font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer
                            ${
                              activeTab === index
                                ? "text-indigo-600 border-b-4 border-indigo-600 bg-indigo-50"
                                : "text-gray-600 hover:bg-gray-50"
                            }
                            `}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* pending section */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <HourglassBottom className="text-amber-600" />
            Multas pendientes
          </h2>
          {pendingFines && pendingFines.length > 0 && (
            <p className="text-sm font-semibold text-gray-600">
              Total a pagar:{" "}
              <span className="text-lg font-extrabold text-amber-700">
                {pendingTotal && formatPrice(pendingTotal, "MXN")}
              </span>
            </p>
          )}
        </div>

        {myFinesByStatus && myFinesByStatus.content.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myFinesByStatus.content.map((fine) => (
              <FineCard
                key={fine.id}
                fine={fine}
                onPay={handlePay}
                isPending={isPending}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mb-2" />
            <p className="text-gray-700 font-semibold">No hay resultados</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fines;
