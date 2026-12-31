import { Routes, Route } from "react-router";
import "./App.css";
import { Dashboard } from "./pages/dashboard/Dashboard";
import UserLayout from "./layouts/UserLayout";
import Book from "./pages/books/Book";
import BookLoan from "./pages/loans/BookLoan";
import Reservation from "./pages/reservation/Reservation";
import Fines from "./pages/fines/Fines";
import Subscription from "./pages/subscription/Subscription";
import Wishlist from "./pages/wishlist/Wishlist";
import Profile from "./pages/profile/Profile";
import Auth from "./pages/auth/Auth";
import ForgotPassword from "./pages/forgot-password/ForgotPassword";
import Activation from "./pages/auth/Activation";
import ResetPassword from "./pages/forgot-password/ResetPassword";
import ProtectedRoute from "./features/auth/components/ProtectedRoutes";
import SubscriptionPlans from "./pages/plans/SubscriptionPlans";

function App() {
  return (
    <>
      <Routes>
        {/* user routes  */}
        <Route element={<ProtectedRoute allowedRoles={["USER", "ADMIN"]} />}>
          <Route element={<UserLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books" element={<Book />} />
            <Route path="/my-loans" element={<BookLoan />} />
            <Route path="/my-reservations" element={<Reservation />} />
            <Route path="/my-fines" element={<Fines />} />
            <Route path="/subscriptions" element={<Subscription />} />
            <Route path="/subscription-plans" element={<SubscriptionPlans />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
        {/* Admin routes */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          // TODO: create admin layout and corresponding routes
          {/* <Route element={<AdminLayout />}>
          </Route> */}
        </Route>
        {/* Public routes */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/activate-user/:token" element={<Activation />} />
        <Route path="/reset-token/:resetToken" element={<ResetPassword />} />
      </Routes>
    </>
  );
}

export default App;
