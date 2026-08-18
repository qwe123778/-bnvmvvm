import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../hooks/useAuth.jsx";
import Card from "../components/Card.jsx";

const STEPS = [
  { key: "understand_faculty", title: "Understand your faculty", desc: "Learn what your faculty covers and how it's structured." },
  { key: "find_department", title: "Find your department", desc: "Locate your department's office and academic advisers." },
  { key: "course_registration", title: "Learn how course registration works", desc: "Understand the registration process and deadlines." },
  { key: "find_venues", title: "Find your lecture venues", desc: "Use the Campus Map to locate your lecture theatres." },
  { key: "campus_facilities", title: "Locate important campus facilities", desc: "Library, health centre, banks, and more." },
  { key: "academic_profile", title: "Set up your academic profile", desc: "Add your faculty, department and level to your profile." },
  { key: "calculate_gpa", title: "Calculate your GPA", desc: "Try the GPA calculator with your first semester courses." },
  { key: "accommodation", title: "Find accommodation information", desc: "Browse hostel and accommodation options." },
  { key: "student_services", title: "Explore student services", desc: "See what services are available to you as a student." },
];

export default function StudentGuide() {
  const { user, setUser } = useAuth();
  const [started, setStarted] = useState(false);
  const [faculty, setFaculty] = useState("");
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("100");
  const [completed, setCompleted] = useState(new Set(user?.onboarding?.completedSteps || []));

  useEffect(() => {
    if (user?.onboarding?.completedSteps) {
      setCompleted(new Set(user.onboarding.completedSteps));
    }
  }, [user]);

  async function toggleStep(key) {
    const isCompleted = completed.has(key);
    const next = new Set(completed);
    isCompleted ? next.delete(key) : next.add(key);
    setCompleted(next);

    if (user) {
      try {
        await api.patch("/users/me/onboarding", { stepKey: key, completed: !isCompleted });
      } catch {
        // non-fatal for the demo — local state already reflects the toggle
      }
    }
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-lg space-y-4">
        <Card>
          <h1 className="text-xl font-bold text-ink-900">I'm New Here 🎓</h1>
          <p className="mt-1 text-sm text-ink-500">
            Tell us a bit about yourself and we'll build a personalized survival guide.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label className="text-sm font-medium text-ink-700">Level</label>
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-sm">
                {["100", "200", "300", "400", "500"].map((l) => <option key={l} value={l}>{l} level</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-ink-700">Faculty</label>
              <input value={faculty} onChange={(e) => setFaculty(e.target.value)} placeholder="e.g. Faculty of Engineering and Technology" className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-ink-700">Department</label>
              <input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="e.g. Computer Science" className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <button
            onClick={() => setStarted(true)}
            className="mt-5 w-full rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Build my guide
          </button>
        </Card>
      </div>
    );
  }

  const doneCount = STEPS.filter((s) => completed.has(s.key)).length;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card>
        <h1 className="text-xl font-bold text-ink-900">Welcome to UNILORIN 🎓</h1>
        <p className="mt-1 text-sm text-ink-500">
          {level} level{faculty ? ` · ${faculty}` : ""}{department ? ` · ${department}` : ""}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-2 flex-1 rounded-full bg-ink-100">
            <div
              className="h-2 rounded-full bg-brand-600"
              style={{ width: `${(doneCount / STEPS.length) * 100}%` }}
            />
          </div>
          <span className="text-sm font-medium text-ink-600">{doneCount}/{STEPS.length} completed</span>
        </div>
      </Card>

      <div className="space-y-2">
        {STEPS.map((step, i) => (
          <Card key={step.key} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={completed.has(step.key)}
              onChange={() => toggleStep(step.key)}
              className="mt-1 h-4 w-4 accent-brand-600"
            />
            <div>
              <p className={`font-medium ${completed.has(step.key) ? "text-ink-400 line-through" : "text-ink-900"}`}>
                {i + 1}. {step.title}
              </p>
              <p className="text-sm text-ink-500">{step.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
