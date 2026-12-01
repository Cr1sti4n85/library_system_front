import { Routes, Route } from "react-router";
import "./App.css";
import { Dashboard } from "./pages/dashboard/Dashboard";
import UserLayout from "./pages/user-layout/UserLayout";

function App() {
  return (
    <>
      <Routes>
        {/* user routes  */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
