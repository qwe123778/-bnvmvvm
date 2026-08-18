import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Dashboard", icon: "🏠" },
  { to: "/map", label: "Campus Map", icon: "🗺️" },
  { to: "/academics", label: "Academics", icon: "🎓" },
  { to: "/timetable", label: "Timetable", icon: "📅" },
  { to: "/announcements", label: "Announcements", icon: "🔔" },
  { to: "/services", label: "Services", icon: "🏢" },
  { to: "/guide", label: "I'm New Here", icon: "🧭" },
  { to: "/profile", label: "Profile", icon: "👤" },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-[57px] hidden h-[calc(100vh-57px)] w-60 shrink-0 flex-col gap-1 overflow-y-auto border-r border-ink-100 bg-white p-3 md:flex">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
              isActive ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50"
            }`
          }
        >
          <span>{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}
