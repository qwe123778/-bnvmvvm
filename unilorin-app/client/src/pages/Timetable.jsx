import { useEffect, useState } from "react";
import api from "../services/api";
import Card from "../components/Card.jsx";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function Timetable() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    courseCode: "",
    courseTitle: "",
    venue: "",
    day: "Monday",
    startTime: "09:00",
    endTime: "11:00",
    lecturer: "",
  });

  function load() {
    api
      .get("/timetable")
      .then((res) => setEntries(res.data.entries))
      .catch((err) => setError(err.friendlyMessage));
  }

  useEffect(load, []);

  async function addEntry(e) {
    e.preventDefault();
    setError("");
    try {
      await api.post("/timetable", form);
      setForm((f) => ({ ...f, courseCode: "", courseTitle: "", venue: "", lecturer: "" }));
      load();
    } catch (err) {
      setError(err.friendlyMessage);
    }
  }

  async function removeEntry(id) {
    await api.delete(`/timetable/${id}`);
    load();
  }

  const byDay = DAYS.map((day) => ({
    day,
    items: entries.filter((e) => e.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime)),
  }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-ink-900">Timetable</h1>
        <p className="text-sm text-ink-500">Add your lecture schedule and view it by day.</p>
      </div>

      <Card>
        <h2 className="font-semibold text-ink-900">Add a class</h2>
        <form onSubmit={addEntry} className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          <input placeholder="Course code" value={form.courseCode} onChange={(e) => setForm((f) => ({ ...f, courseCode: e.target.value }))} required className="rounded-lg border border-ink-200 px-3 py-2 text-sm" />
          <input placeholder="Course title (optional)" value={form.courseTitle} onChange={(e) => setForm((f) => ({ ...f, courseTitle: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm" />
          <input placeholder="Venue" value={form.venue} onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm" />
          <select value={form.day} onChange={(e) => setForm((f) => ({ ...f, day: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm">
            {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <input type="time" value={form.startTime} onChange={(e) => setForm((f) => ({ ...f, startTime: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm" />
          <input type="time" value={form.endTime} onChange={(e) => setForm((f) => ({ ...f, endTime: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm" />
          <input placeholder="Lecturer (optional)" value={form.lecturer} onChange={(e) => setForm((f) => ({ ...f, lecturer: e.target.value }))} className="rounded-lg border border-ink-200 px-3 py-2 text-sm sm:col-span-2" />
          <button className="rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700">Add class</button>
        </form>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </Card>

      {entries.length === 0 ? (
        <Card>
          <p className="text-sm text-ink-500">Your timetable hasn't been created yet.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-5">
          {byDay.map(({ day, items }) => (
            <div key={day}>
              <h3 className="mb-2 text-sm font-semibold text-ink-700">{day}</h3>
              <div className="space-y-2">
                {items.length === 0 && <p className="text-xs text-ink-400">No classes</p>}
                {items.map((e) => (
                  <Card key={e._id} className="p-3 text-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-ink-900">{e.courseCode}</p>
                        <p className="text-xs text-ink-500">{e.startTime}–{e.endTime}</p>
                        {e.venue && <p className="text-xs text-ink-500">{e.venue}</p>}
                      </div>
                      <button onClick={() => removeEntry(e._id)} className="text-xs text-red-600 hover:underline">✕</button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
