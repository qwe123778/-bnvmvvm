import { useEffect, useState } from "react";
import api from "../services/api";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";

export default function ServicesDirectory() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/services")
      .then((res) => setServices(res.data.services))
      .catch((err) => setError(err.friendlyMessage));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-ink-900">Student Services Directory</h1>
        <p className="text-sm text-ink-500">Library, health centre, ICT, admissions, and more.</p>
      </div>

      {error && <p className="text-sm text-ink-500">{error}</p>}
      {!error && services.length === 0 && (
        <Card className="text-sm text-ink-500">No services listed yet.</Card>
      )}

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {services.map((s) => (
          <Card key={s._id}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-ink-900">{s.name}</h3>
              <Badge variant={s.verified ? "official" : "unverified"}>
                {s.verified ? "OFFICIAL" : "UNVERIFIED"}
              </Badge>
            </div>
            <p className="text-xs uppercase tracking-wide text-ink-400">{s.category}</p>
            {s.description && <p className="mt-1 text-sm text-ink-500">{s.description}</p>}
            {s.openingHours && <p className="mt-1 text-xs text-ink-400">Hours: {s.openingHours}</p>}
            {s.contact && <p className="mt-1 text-xs text-ink-400">Contact: {s.contact}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}
