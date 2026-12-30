import { AccessAlarm, Book, CalendarMonth } from "@mui/icons-material";
import { useState } from "react";
import ReservationCard from "../../features/reservation/components/ReservationCard";
import type {
  ReservationDTO,
  ReservationStatus,
} from "../../types/reservation";
import { reservationTabs } from "./reservationsTabs";
import useReservations from "../../features/reservation/hooks/useReservations";
import useGetMyReservations from "../../features/dashboard/hooks/useGetMyReservations";
import ReservationModal from "../../features/reservation/components/ReservationModal";
import { useChangeReservationStatus } from "../../features/reservation/hooks/useChangeReservationStatus";

const Reservation = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [status, setStatus] = useState<ReservationStatus | null>(null);
  const [selected, setSelected] = useState<ReservationDTO | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { reservationsData } = useReservations({ status });
  const { allReservationsData } = useGetMyReservations();
  const items = reservationsData?.content || [];
  const { changeStatus } = useChangeReservationStatus();

  const handleTabChange = (status: ReservationStatus | null, index: number) => {
    setActiveTab(index);
    setStatus(status);
  };

  const handleCardClick = (reservation: ReservationDTO) => {
    setSelected(reservation);
    setModalOpen(true);
  };

  const handleCancel = (id: number) => {
    changeStatus({ id, status: "CANCELED" });
  };
  const handleConfirm = (id: number) => {
    changeStatus({ id, status: "FULFILLED" });
  };
  return (
    <div className="min-h-screen py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mb-8 ">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center space-x-5">
            <img src="/books-icon.png" alt="books icon" className="w-10 h-10" />
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Mis reservaciones
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Reserva, confirma o cancela tus reservaciones
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Total reservations */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  Total de reservas
                </p>
                <p className="text-4xl font-extrabold text-gray-900 mt-1">
                  {allReservationsData?.content.length}
                </p>
              </div>
              <div className="p-4 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                <Book className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Available reservations */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  Reservas disponibles
                </p>
                <p className="text-4xl font-extrabold text-gray-900 mt-1">
                  {
                    allReservationsData?.content.filter(
                      (r) => r.status === "AVAILABLE",
                    ).length
                  }
                </p>
              </div>
              <div className="p-4 bg-linear-to-br from-yellow-500 to-amber-600 rounded-xl shadow-lg">
                <AccessAlarm className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
          {/* Fulfilled reservations */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  Reservas confirmadas
                </p>
                <p className="text-4xl font-extrabold text-gray-900 mt-1">
                  {
                    allReservationsData?.content.filter(
                      (r) => r.status === "FULFILLED",
                    ).length
                  }
                </p>
              </div>
              <div className="p-4 bg-linear-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
                <CalendarMonth className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
          <div className="flex border-b border-gray-200">
            {reservationTabs.map((tab, index) => (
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
        {/* Cards */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((reservation) => (
              <ReservationCard
                key={reservation.id}
                reservation={reservation}
                onClick={() => handleCardClick(reservation)}
              />
            ))}
          </div>
        ) : (
          <p>No hay resultados</p>
        )}
      </div>
      <ReservationModal
        open={modalOpen}
        reservation={selected}
        onClose={() => setModalOpen(false)}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </div>
  );
};

export default Reservation;
