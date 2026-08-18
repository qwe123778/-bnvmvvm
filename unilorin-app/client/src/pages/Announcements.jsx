import { useEffect, useState } from "react";
import api from "../services/api";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";

const CATEGORIES = [
  "", "university", "faculty", "department", "academic", "examination",
  "registration", "accommodation", "events", "emergency",
];

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    setError("");
    api
      .get("/announcements", { params: { category: category || undefined, limit: 50 } })
      .then((res) => setAnnouncements(res.data.announcements))
      .catch((err) => setError(err.friendlyMessage));
  }, [category]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-ink-900">Announcements</h1>
        <p className="text-sm text-ink-500">
          Every announcement is labeled by source — never treat COMMUNITY or UNVERIFIED items as official.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c || "all"}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
              category === c ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-600"
            }`}
          >
            {c || "All"}
          </button>
        ))}
      </div>

      {error && <p className="text-sm text-ink-500">{error}</p>}
      {!error && announcements.length === 0 && (
        <Card className="text-sm text-ink-500">No announcements available.</Card>
      )}

      <div className="space-y-3">
        {announcements.map((a) => (
          <Card key={a._id}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={a.source}>{a.source?.toUpperCase()}</Badge>
                  {a.important && <Badge variant="important" />}
                  <span className="text-xs capitalize text-ink-400">{a.category}</span>
                </div>
                <h3 className="mt-1 font-semibold text-ink-900">{a.title}</h3>
                <p className={`mt-1 text-sm text-ink-500 ${expanded === a._id ? "" : "line-clamp-2"}`}>
                  {a.description}
                </p>
                <button
                  onClick={() => setExpanded(expanded === a._id ? null : a._id)}
                  className="mt-1 text-xs font-semibold text-brand-700 hover:underline"
                >
                  {expanded === a._id ? "Show less" : "Read more"}
                </button>
              </div>
              <span className="shrink-0 text-xs text-ink-400">
                {new Date(a.publishedAt).toLocaleDateString()}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
