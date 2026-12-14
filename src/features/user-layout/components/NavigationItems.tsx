import {
  Dashboard,
  Person,
  MenuBook,
  Settings,
  EventNote,
  Receipt,
  CardMembership,
  Favorite,
} from "@mui/icons-material";
import type { NavigationItem } from "../../../types/navigationItem";

export const navigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    description: "Vista general de tu cuenta",
    path: "/",
    icon: <Dashboard />,
    badge: "dashboard",
  },
  {
    title: "Buscar libros",
    description: "Explora la biblioteca",
    path: "/books",
    icon: <MenuBook />,
    badge: "books",
  },
  {
    title: "Préstamos",
    description: "Solicita préstamos y revisa sus estado",
    path: "/my-loans",
    icon: <EventNote />,
    badge: "loans",
  },
  {
    title: "Reservaciones",
    description: "Revisa el estado de reservaciones",
    path: "/my-reservations",
    icon: <EventNote />,
    badge: "reservations",
  },
  {
    title: "Multas",
    description: "Revisa y paga tus multas",
    path: "/my-fines",
    icon: <Receipt />,
    badge: "fines",
  },
  {
    title: "Suscripciones",
    description: "Gestiona tus suscripciones",
    icon: <CardMembership />,
    path: "/subscriptions",
    badge: "subscriptions",
  },
  {
    title: "Wishlist",
    description: "Administra favoritos en tu Wishlist",
    icon: <Favorite />,
    path: "/wishlist",
    badge: "wishlist",
  },
];

export const secondaryItems: NavigationItem[] = [
  {
    title: "Perfil",
    description: "Tu perfil de usuario",
    path: "/profile",
    icon: <Person />,
    badge: "profile",
  },
  {
    title: "Configuración",
    description: "Gestiona tu configuración",
    path: "/settings",
    icon: <Settings />,
    badge: "settings",
  },
];
