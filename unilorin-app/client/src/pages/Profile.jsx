import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth.jsx";
import Card from "../components/Card.jsx";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ level: user?.level || "N/A" });

  useEffect(() => {
    api
      .get("/users/me/dashboard")
      .then((res) => setDashboard(res.data))
      .catch((err) => setError(err.friendlyMessage));
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.patch("/users/me", form);
      setUser(data.user);
    } catch (err) {
      setError(err.friendlyMessage);
    } finally {
      setSaving(false);
    }
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card>
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-2xl font-bold text-brand-700">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-lg font-bold text-ink-900">{user.name}</h1>
            <p className="text-sm text-ink-500">{user.email}</p>
            <p className="text-xs text-ink-400 capitalize">{user.role.replace("_", " ")}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-semibold text-ink-900">Academic summary</h2>
        {dashboard ? (
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <Stat label="Level" value={user.level} />
            <Stat label="Courses tracked" value={dashboard.courses.length} />
            <Stat label="CGPA" value={dashboard.cgpa ?? "—"} />
          </div>
        ) : (
          <p className="mt-2 text-sm text-ink-500">{error || "Loading..."}</p>
        )}
      </Card>

      <Card>
        <h2 className="font-semibold text-ink-900">Update level</h2>
        <form onSubmit={saveProfile} className="mt-3 flex items-center gap-2">
          <select
            value={form.level}
            onChange={(e) => setForm({ level: e.target.value })}
            className="rounded-lg border border-ink-200 px-3 py-2 text-sm"
          >
            {["100", "200", "300", "400", "500"].map((l) => (
              <option key={l} value={l}>{l} level</option>
            ))}
          </select>
          <button
            disabled={saving}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            Save
          </button>
        </form>
      </Card>

      <Card>
        <h2 className="font-semibold text-ink-900">Privacy</h2>
        <p className="mt-1 text-sm text-ink-500">
          Your matric number is always private. GPA visibility to other students is off by default.
        </p>
      </Card>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-ink-50 p-3 text-center">
      <p className="text-lg font-bold text-brand-700">{value}</p>
      <p className="text-xs text-ink-500">{label}</p>
    </div>
  );
}
