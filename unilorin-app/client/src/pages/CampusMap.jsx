import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import api from "../services/api";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";

// Default marker icons don't load correctly with bundlers unless re-pointed.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "faculty", label: "Faculties" },
  { value: "department", label: "Departments" },
  { value: "lecture_theatre", label: "Lecture Theatres" },
  { value: "hostel", label: "Hostels" },
  { value: "library", label: "Library" },
  { value: "administrative", label: "Admin" },
  { value: "health", label: "Health" },
  { value: "religious", label: "Religious" },
  { value: "sports", label: "Sports" },
  { value: "food", label: "Food" },
  { value: "bank_atm", label: "Bank/ATM" },
  { value: "transportation", label: "Transport" },
  { value: "student_services", label: "Services" },
];

const UNILORIN_CENTER = [8.4799, 4.5418]; // approximate, for map centering only

export default function CampusMap() {
  const [locations, setLocations] = useState([]);
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setError("");
    api
      .get("/campus-locations", { params: { category: category || undefined, q: query || undefined } })
      .then((res) => setLocations(res.data.locations))
      .catch((err) => setError(err.friendlyMessage));
  }, [category, query]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-ink-900">Campus Map</h1>
        <p className="text-sm text-ink-500">
          Search or filter to find faculties, hostels, offices, and other campus locations.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          placeholder="Search e.g. 'Faculty of Engineering'"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-xs rounded-lg border border-ink-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-ink-200 px-3 py-2 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-ink-500">{error}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-[420px] overflow-hidden rounded-xl2 border border-ink-100 md:col-span-2">
          <MapContainer center={UNILORIN_CENTER} zoom={15} scrollWheelZoom>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((loc) => (
              <Marker
                key={loc._id}
                position={[loc.latitude, loc.longitude]}
                eventHandlers={{ click: () => setSelected(loc) }}
              >
                <Popup>
                  <strong>{loc.name}</strong>
                  <br />
                  {loc.category.replace("_", " ")}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="max-h-[420px] space-y-3 overflow-y-auto">
          {locations.length === 0 && !error && (
            <Card className="text-sm text-ink-500">No locations match your search yet.</Card>
          )}
          {locations.map((loc) => (
            <Card
              key={loc._id}
              className={`cursor-pointer ${selected?._id === loc._id ? "border-brand-400" : ""}`}
              onClick={() => setSelected(loc)}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-ink-900">{loc.name}</h3>
                <Badge variant={loc.source}>{loc.source?.toUpperCase()}</Badge>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-400">
                {loc.category.replace("_", " ")}
              </p>
              {loc.description && <p className="mt-1 text-sm text-ink-500">{loc.description}</p>}
              {loc.openingHours && (
                <p className="mt-1 text-xs text-ink-400">Hours: {loc.openingHours}</p>
              )}
              <a
                className="mt-2 inline-block text-xs font-semibold text-brand-700 hover:underline"
                href={`https://www.openstreetmap.org/directions?to=${loc.latitude}%2C${loc.longitude}`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions →
              </a>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
