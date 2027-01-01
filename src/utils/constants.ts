import type { ReservationStatus } from "../types/reservation";

export const drawerWidth = 240;

export const loanTabs = [
  { label: "Todos", value: null },
  { label: "Activos", value: "CHECKED_OUT" },
  { label: "Atrasados", value: "OVERDUE" },
  { label: "Retornados", value: "RETURNED" },
  { label: "Perdidos", value: "LOST" },
  { label: "Dañados", value: "DAMAGED" },
];

export const REDIRECT_SECONDS = 5;

export const PAGE_SIZE = 9;

export const statusLabels: Record<ReservationStatus, string> = {
  PENDING: "Pendiente",
  AVAILABLE: "Disponible",
  FULFILLED: "Confirmada",
  CANCELED: "Cancelada",
  EXPIRED: "Expirada",
};
