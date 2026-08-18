import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

const ADMIN_ROLES = ["moderator", "content_admin", "super_admin"];

export default function AdminLayout() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user || !ADMIN_ROLES.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <div className="border-b border-ink-800 px-6 py-4">
        <h1 className="text-lg font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-ink-400">Signed in as {user.name} · {user.role}</p>
      </div>
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}
