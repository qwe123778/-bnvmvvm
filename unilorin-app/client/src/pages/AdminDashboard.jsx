import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data)).catch((err) => setError(err.friendlyMessage));
    api.get("/admin/users").then((res) => setUsers(res.data.users)).catch(() => {});
  }, []);

  async function changeRole(id, role) {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      setUsers((u) => u.map((usr) => (usr._id === id ? { ...usr, role } : usr)));
    } catch (err) {
      setError(err.friendlyMessage);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Users" value={stats?.userCount} />
        <StatCard label="Announcements" value={stats?.announcementCount} />
        <StatCard label="Campus locations" value={stats?.locationCount} />
        <StatCard label="Unverified locations" value={stats?.unverifiedLocationCount} warn />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="rounded-xl border border-ink-800 bg-ink-900 p-4">
        <h2 className="mb-3 font-semibold">User management</h2>
        <p className="mb-3 text-xs text-ink-400">
          Role changes require super_admin. Roles: student → moderator → content_admin → super_admin.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-ink-400">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-ink-800">
                  <td className="py-2">{u.name}</td>
                  <td className="py-2 text-ink-400">{u.email}</td>
                  <td className="py-2">
                    <select
                      value={u.role}
                      onChange={(e) => changeRole(u._id, e.target.value)}
                      className="rounded-lg border border-ink-700 bg-ink-950 px-2 py-1 text-xs text-white"
                    >
                      {["student", "moderator", "content_admin", "super_admin"].map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 text-center text-ink-500">
                    No users to show (requires content_admin role to view).
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, warn }) {
  return (
    <div className="rounded-xl border border-ink-800 bg-ink-900 p-4">
      <p className={`text-2xl font-bold ${warn ? "text-amber-400" : "text-brand-400"}`}>{value ?? "—"}</p>
      <p className="text-xs text-ink-400">{label}</p>
    </div>
  );
}
