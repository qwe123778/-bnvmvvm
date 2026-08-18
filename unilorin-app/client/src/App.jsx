import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth.jsx";

import MainLayout from "./layouts/MainLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";

import Landing from "./pages/Landing.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CampusMap from "./pages/CampusMap.jsx";
import Academics from "./pages/Academics.jsx";
import Timetable from "./pages/Timetable.jsx";
import Announcements from "./pages/Announcements.jsx";
import StudentGuide from "./pages/StudentGuide.jsx";
import ServicesDirectory from "./pages/ServicesDirectory.jsx";
import Profile from "./pages/Profile.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-ink-400">Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Auth />} />

      {!user && <Route path="/" element={<Landing />} />}

      <Route
        element={
          <RequireAuth>
            <MainLayout />
          </RequireAuth>
        }
      >
        {user && <Route path="/" element={<Dashboard />} />}
        <Route path="/map" element={<CampusMap />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/guide" element={<StudentGuide />} />
        <Route path="/services" element={<ServicesDirectory />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<AdminDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
