import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import Card from "../components/Card.jsx";
import Badge from "../components/Badge.jsx";

const GRADES = ["A", "B", "C", "D", "E", "F"];
const emptyCourseRow = () => ({ code: "", title: "", creditUnit: 3, grade: "A" });

export default function Academics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("tab") === "gpa" ? "gpa" : searchParams.get("tab") || "courses";

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-ink-900">Academics</h1>
        <p className="text-sm text-ink-500">Manage your courses and calculate your GPA/CGPA.</p>
      </div>

      <div className="flex gap-2 border-b border-ink-100">
        {[
          { key: "courses", label: "Course Manager" },
          { key: "gpa", label: "GPA Calculator" },
          { key: "cgpa", label: "CGPA Tracker" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setSearchParams({ tab: t.key })}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium ${
              tab === t.key ? "border-brand-600 text-brand-700" : "border-transparent text-ink-500"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "courses" && <CourseManager />}
      {tab === "gpa" && <GpaCalculator />}
      {tab === "cgpa" && <CgpaTracker />}
    </div>
  );
}

function CourseManager() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    courseCode: "",
    courseTitle: "",
    creditUnit: 3,
    level: "100",
    semester: "first",
    lecturerName: "",
  });

  function loadCourses() {
    api
      .get("/courses/my")
      .then((res) => setCourses(res.data.courses))
      .catch((err) => setError(err.friendlyMessage));
  }

  useEffect(loadCourses, []);

  async function addCourse(e) {
    e.preventDefault();
    setError("");
    try {
      await api.post("/courses/my", form);
      setForm({ courseCode: "", courseTitle: "", creditUnit: 3, level: form.level, semester: form.semester, lecturerName: "" });
      loadCourses();
    } catch (err) {
      setError(err.friendlyMessage);
    }
  }

  async function updateStatus(id, status) {
    await api.patch(`/courses/my/${id}`, { status });
    loadCourses();
  }

  async function removeCourse(id) {
    await api.delete(`/courses/my/${id}`);
    loadCourses();
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <Card className="md:col-span-1">
        <h2 className="font-semibold text-ink-900">Add a course</h2>
        <form onSubmit={addCourse} className="mt-3 space-y-2">
          <input
            placeholder="Course code e.g. MTH 101"
            value={form.courseCode}
            onChange={(e) => setForm((f) => ({ ...f, courseCode: e.target.value }))}
            required
            className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
          />
          <input
            placeholder="Course title"
            value={form.courseTitle}
            onChange={(e) => setForm((f) => ({ ...f, courseTitle: e.target.value }))}
            required
            className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <input
              type="number"
              min={1}
              max={6}
              placeholder="Units"
              value={form.creditUnit}
              onChange={(e) => setForm((f) => ({ ...f, creditUnit: Number(e.target.value) }))}
              className="w-1/2 rounded-lg border border-ink-200 px-3 py-2 text-sm"
            />
            <select
              value={form.level}
              onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}
              className="w-1/2 rounded-lg border border-ink-200 px-3 py-2 text-sm"
            >
              {["100", "200", "300", "400", "500"].map((l) => (
                <option key={l} value={l}>{l} level</option>
              ))}
            </select>
          </div>
          <select
            value={form.semester}
            onChange={(e) => setForm((f) => ({ ...f, semester: e.target.value }))}
            className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
          >
            <option value="first">First semester</option>
            <option value="second">Second semester</option>
          </select>
          <input
            placeholder="Lecturer (optional)"
            value={form.lecturerName}
            onChange={(e) => setForm((f) => ({ ...f, lecturerName: e.target.value }))}
            className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm"
          />
          <button className="w-full rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            Add course
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </Card>

      <div className="space-y-3 md:col-span-2">
        {courses.length === 0 && <Card className="text-sm text-ink-500">No courses added yet.</Card>}
        {courses.map((c) => (
          <Card key={c._id} className="flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink-900">{c.courseCode}</span>
                <Badge variant="neutral">{c.creditUnit} units</Badge>
                <Badge variant="neutral">{c.level}L · {c.semester}</Badge>
              </div>
              <p className="text-sm text-ink-500">{c.courseTitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={c.status}
                onChange={(e) => updateStatus(c._id, e.target.value)}
                className="rounded-lg border border-ink-200 px-2 py-1 text-xs"
              >
                <option value="registered">Registered</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
              <button
                onClick={() => removeCourse(c._id)}
                className="text-xs font-medium text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function GpaCalculator() {
  const [rows, setRows] = useState([emptyCourseRow()]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function updateRow(i, field, value) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));
  }

  async function calculate() {
    setError("");
    try {
      const { data } = await api.post("/gpa/calculate", { courses: rows });
      setResult(data);
    } catch (err) {
      setError(err.friendlyMessage);
    }
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <Card className="md:col-span-2">
        <h2 className="font-semibold text-ink-900">This semester's courses</h2>
        <div className="mt-3 space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="flex flex-wrap items-center gap-2">
              <input
                placeholder="Code"
                value={row.code}
                onChange={(e) => updateRow(i, "code", e.target.value)}
                className="w-24 rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
              />
              <input
                placeholder="Title"
                value={row.title}
                onChange={(e) => updateRow(i, "title", e.target.value)}
                className="min-w-[10rem] flex-1 rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
              />
              <input
                type="number"
                min={1}
                max={6}
                value={row.creditUnit}
                onChange={(e) => updateRow(i, "creditUnit", Number(e.target.value))}
                className="w-16 rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
              />
              <select
                value={row.grade}
                onChange={(e) => updateRow(i, "grade", e.target.value)}
                className="rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <button
                onClick={() => setRows((r) => r.filter((_, idx) => idx !== i))}
                className="text-xs text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setRows((r) => [...r, emptyCourseRow()])}
            className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
          >
            + Add course
          </button>
          <button
            onClick={calculate}
            className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Calculate GPA
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </Card>

      <Card>
        <h2 className="font-semibold text-ink-900">Result</h2>
        {!result && <p className="mt-2 text-sm text-ink-500">Add courses and calculate to see your GPA.</p>}
        {result && (
          <div className="mt-3 space-y-2 text-sm">
            <p>Total credit units: <strong>{result.totalCreditUnits}</strong></p>
            <p>Total grade points: <strong>{result.totalGradePoints}</strong></p>
            <p className="text-lg font-bold text-brand-700">GPA: {result.gpa}</p>
            <p className="text-xs text-ink-400">
              GPA = Total Grade Points ÷ Total Credit Units, using a configurable grading scale.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}

function CgpaTracker() {
  const [semesters, setSemesters] = useState([]);
  const [cgpa, setCgpa] = useState(null);
  const [error, setError] = useState("");
  const [rows, setRows] = useState([emptyCourseRow()]);
  const [level, setLevel] = useState("100");
  const [semester, setSemester] = useState("first");

  function load() {
    api
      .get("/gpa/semesters")
      .then((res) => {
        setSemesters(res.data.records);
        setCgpa(res.data.cgpa);
      })
      .catch((err) => setError(err.friendlyMessage));
  }

  useEffect(load, []);

  function updateRow(i, field, value) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));
  }

  async function saveSemester() {
    setError("");
    try {
      await api.post("/gpa/semesters", { level, semester, courses: rows });
      setRows([emptyCourseRow()]);
      load();
    } catch (err) {
      setError(err.friendlyMessage);
    }
  }

  async function removeSemester(id) {
    await api.delete(`/gpa/semesters/${id}`);
    load();
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      <Card className="md:col-span-2">
        <h2 className="font-semibold text-ink-900">Save a semester</h2>
        <div className="mt-2 flex gap-2">
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-ink-200 px-2 py-1.5 text-sm">
            {["100", "200", "300", "400", "500"].map((l) => <option key={l} value={l}>{l} level</option>)}
          </select>
          <select value={semester} onChange={(e) => setSemester(e.target.value)} className="rounded-lg border border-ink-200 px-2 py-1.5 text-sm">
            <option value="first">First semester</option>
            <option value="second">Second semester</option>
          </select>
        </div>

        <div className="mt-3 space-y-2">
          {rows.map((row, i) => (
            <div key={i} className="flex flex-wrap items-center gap-2">
              <input placeholder="Code" value={row.code} onChange={(e) => updateRow(i, "code", e.target.value)} className="w-24 rounded-lg border border-ink-200 px-2 py-1.5 text-sm" />
              <input placeholder="Title" value={row.title} onChange={(e) => updateRow(i, "title", e.target.value)} className="min-w-[10rem] flex-1 rounded-lg border border-ink-200 px-2 py-1.5 text-sm" />
              <input type="number" min={1} max={6} value={row.creditUnit} onChange={(e) => updateRow(i, "creditUnit", Number(e.target.value))} className="w-16 rounded-lg border border-ink-200 px-2 py-1.5 text-sm" />
              <select value={row.grade} onChange={(e) => updateRow(i, "grade", e.target.value)} className="rounded-lg border border-ink-200 px-2 py-1.5 text-sm">
                {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              <button onClick={() => setRows((r) => r.filter((_, idx) => idx !== i))} className="text-xs text-red-600 hover:underline">Remove</button>
            </div>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <button onClick={() => setRows((r) => [...r, emptyCourseRow()])} className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-600 hover:bg-ink-50">+ Add course</button>
          <button onClick={saveSemester} className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">Save semester</button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </Card>

      <Card>
        <h2 className="font-semibold text-ink-900">Cumulative CGPA</h2>
        <p className="mt-2 text-2xl font-bold text-brand-700">{cgpa ?? "—"}</p>
        <div className="mt-4 space-y-2">
          {semesters.map((s) => (
            <div key={s._id} className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-2 text-sm">
              <span>{s.level}L · {s.semester} — GPA {s.gpa}</span>
              <button onClick={() => removeSemester(s._id)} className="text-xs text-red-600 hover:underline">Remove</button>
            </div>
          ))}
          {semesters.length === 0 && <p className="text-sm text-ink-500">No semesters saved yet.</p>}
        </div>
      </Card>
    </div>
  );
}
