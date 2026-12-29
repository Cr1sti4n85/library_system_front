import { AutoAwesome } from "@mui/icons-material";
import StatsCard from "../../features/dashboard/components/StatsCard";
import { StatsConfig } from "../../features/dashboard/components/StatsConfig";
import { Box, LinearProgress, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import CurrentLoans from "../../features/dashboard/components/CurrentLoans";
import Reservations from "../../features/dashboard/components/Reservations";
import ReadingHistory from "../../features/dashboard/components/ReadingHistory";
import Recommendations from "../../features/dashboard/components/Recommendations";
import useGetMyLoans from "../../features/dashboard/hooks/useGetMyLoans";
import useGetMyReservations from "../../features/dashboard/hooks/useGetMyReservations";
import useGetLatestMonthLoans from "../../features/dashboard/hooks/useGetLatestMonthLoans";
import useGetCurrentLoans from "../../features/dashboard/hooks/useGetCurrentLoans";

export const Dashboard = () => {
  const { loansData } = useGetMyLoans();
  const { allReservationsData } = useGetMyReservations();
  const { latestMonthData } = useGetLatestMonthLoans();
  const { currentLoanData } = useGetCurrentLoans();
  const [activeTab, setActiveTab] = useState<number>(0);
  const statsData = StatsConfig({
    myLoans: loansData,
    reservations: allReservationsData,
    latestMonthLoans: latestMonthData,
  });

  const handleTabChange = (
    _: React.SyntheticEvent<Element, Event>,
    newTab: number,
  ) => {
    setActiveTab(newTab);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to bg-purple-500 py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        <header className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-indigo-500 mb-2">
            Mi{" "}
            <span
              className="bg-linear-to-r from-indigo-600 to-purple-600
            bg-clip-text text-transparent"
            >
              Dashboard
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Monitorea tu travesía lectora y administra tu biblioteca
          </p>
        </header>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8 ">
          {statsData.map((item) => (
            <StatsCard
              key={item.id}
              bgColor={item.bgColor}
              icon={item.icon}
              value={item.value?.toString()}
              title={item.title}
              subtitle={item.subtitle}
              textColor={item.textColor}
            />
          ))}
        </section>
        <section className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
          <div className="flex items-Center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Objetivos de lectura de 2027
              </h3>
              <p className="text-gray-600">{25} de 30 libros leídos</p>
            </div>
            <div className="p-3 bg-linear-to-br from-indigo-100 to-purple-100 rounded-full ">
              <AutoAwesome sx={{ fontSize: 32, color: "#4F46E5" }} />
            </div>
          </div>
          <LinearProgress
            variant="determinate"
            value={(25 / 30) * 100}
            sx={{
              height: 10,
              borderRadius: 6,
              backgroundColor: "#E0E7FF",
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg, #4F46E5 0%, #9333EA 100%)",
                borderRadius: 6,
              },
            }}
          />
          <p className="text-sm text-gray-600 mt-2">{83.3}%</p>
        </section>
        <section className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                },
                "& .Mui-selected": {
                  color: "#4F46E5",
                },
                "& .MuiTabs-indicator": {
                  backgroundColor: "#4F46E5",
                },
              }}
              value={activeTab}
              onChange={handleTabChange}
              aria-label="informacion lecturas, préstamos y reservas"
            >
              <Tab label="Préstamos actuales" />
              <Tab label="Reservaciones" />
              <Tab label="Historial de lecturas" />
              <Tab label="Recomendaciones" />
            </Tabs>
          </Box>
          {activeTab === 0 && <CurrentLoans loans={currentLoanData?.content} />}
          {activeTab === 1 && (
            <Reservations reservations={allReservationsData?.content} />
          )}
          {activeTab === 2 && (
            <ReadingHistory loans={currentLoanData?.content} />
          )}
          {activeTab === 3 && <Recommendations />}
        </section>
      </div>
    </div>
  );
};
