import { Link } from "react-router-dom";

const features = [
  { icon: "🗺️", title: "Campus Map", desc: "Find faculties, hostels, and offices without wandering." },
  { icon: "🎓", title: "Academic Tools", desc: "GPA/CGPA calculator, course manager, timetable." },
  { icon: "🧭", title: "Student Guide", desc: "A personalized survival guide for new students." },
  { icon: "📖", title: "Resources", desc: "Guides and materials to help you settle in." },
  { icon: "👥", title: "Community", desc: "Connect with other UNILORIN students." },
  { icon: "🏢", title: "Student Services", desc: "Library, health centre, ICT, and more in one place." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-950 to-ink-950 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500">U</span>
          UNILORIN Survival
        </span>
        <Link
          to="/login"
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-ink-100"
        >
          Get Started
        </Link>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
          Navigate UNILORIN. Study Smarter. Live Better.
        </h1>
        <p className="mt-4 text-lg text-ink-300">
          Everything you need to navigate campus, manage your academics and make university life
          easier — in one student companion app.
        </p>
        <Link
          to="/login"
          className="mt-8 inline-block rounded-xl bg-brand-500 px-6 py-3 font-semibold text-ink-950 hover:bg-brand-400"
        >
          Get Started
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-6 pb-24 sm:grid-cols-2 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl2 border border-white/10 bg-white/5 p-5">
            <div className="text-2xl">{f.icon}</div>
            <h3 className="mt-2 font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-ink-300">{f.desc}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-ink-400">
        UNILORIN Student Survival App — a student companion, not an official university portal.
      </footer>
    </div>
  );
}
