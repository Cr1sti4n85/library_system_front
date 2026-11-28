import StatsCard from "../../components/StatsCard";
import { StatsConfig } from "../../components/StatsConfig";

export const Dashboard = () => {
  const statsData = StatsConfig({
    myLoans: [],
    reservations: [],
    stats: [],
  });
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to bg-purple-500 py-8">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-indigo-500 mb-2">
            Mi{" "}
            <span
              className="bg-gradient-to-r from-indigo-600 to-purple-600
            bg-clip-text text-transparent"
            >
              Dashboard
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Monitorea tu travesía lectora y administra tu biblioteca
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8 ">
          {statsData.map((item) => (
            <StatsCard
              key={item.id}
              bgColor={item.bgColor}
              icon={item.icon}
              value={item.value.toString()}
              title={item.title}
              subtitle={item.subtitle}
              textColor={item.textColor}
            />
          ))}
        </div>
      </div>
    </main>
  );
};
