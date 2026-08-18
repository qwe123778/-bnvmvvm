import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth.jsx";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";

const quickActions = [
  { to: "/map", icon: "🗺️", label: "Campus Map" },
  { to: "/academics", icon: "📚", label: "My Courses" },
  { to: "/academics?tab=gpa", icon: "🧮", label: "GPA Calculator" },
  { to: "/timetable", icon: "📅", label: "Timetable" },
  { to: "/announcements", icon: "🔔", label: "Announcements" },
  { to: "/services", icon: "🏢", label: "Services" },
  { to: "/guide", icon: "🧭", label: "Student Guide" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/announcements", { params: { limit: 3 } })
      .then((res) => setAnnouncements(res.data.announcements))
      .catch((err) => setError(err.friendlyMessage));
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-xl2 bg-gradient-to-br from-brand-700 to-brand-900 p-6 text-white md:p-10">
        <h1 className="text-2xl font-bold md:text-3xl">Your Guide to Student Life at UNILORIN</h1>
        <p className="mt-2 max-w-xl text-brand-100">
          Everything you need to navigate campus, manage your academics and make university life
          easier.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/map" className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-800">
            Explore Campus
          </Link>
          <Link
            to="/academics"
            className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white"
          >
            Academic Tools
          </Link>
          <Link
            to="/guide"
            className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white"
          >
            I'm New Here
          </Link>
        </div>
        {user && <p className="mt-4 text-sm text-brand-200">Welcome back, {user.name.split(" ")[0]}.</p>}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-ink-900">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {quickActions.map((qa) => (
            <Link key={qa.label} to={qa.to}>
              <Card className="flex h-full flex-col items-center justify-center gap-2 py-6 text-center hover:border-brand-300 hover:shadow-md">
                <span className="text-2xl">{qa.icon}</span>
                <span className="text-sm font-medium text-ink-700">{qa.label}</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink-900">Latest Updates</h2>
          <Link to="/announcements" className="text-sm font-medium text-brand-700 hover:underline">
            View all
          </Link>
        </div>

        {error && <p className="text-sm text-ink-500">{error}</p>}
        {!error && announcements.length === 0 && (
          <Card className="text-sm text-ink-500">No announcements available.</Card>
        )}

        <div className="space-y-3">
          {announcements.map((a) => (
            <Card key={a._id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant={a.source}>{a.source?.toUpperCase()}</Badge>
                    {a.important && <Badge variant="important" />}
                    <span className="text-xs text-ink-400">{a.category}</span>
                  </div>
                  <h3 className="mt-1 font-semibold text-ink-900">{a.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-500">{a.description}</p>
                </div>
                <span className="shrink-0 text-xs text-ink-400">
                  {new Date(a.publishedAt).toLocaleDateString()}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-ink-900">Campus Shortcuts</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {["Faculties", "Lecture Theatres", "Hostels", "Library", "Health Centre", "Offices"].map(
            (label) => (
              <Link key={label} to="/map">
                <Card className="py-4 text-center text-sm font-medium text-ink-600 hover:border-brand-300">
                  {label}
                </Card>
              </Link>
            )
          )}
        </div>
      </section>
    </div>
  );
}
