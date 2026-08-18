import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ink-100 bg-white/90 px-4 py-3 backdrop-blur md:px-6">
      <Link to="/" className="flex items-center gap-2 font-bold text-brand-700">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">U</span>
        <span className="hidden sm:inline">UNILORIN Survival</span>
      </Link>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link to="/profile" className="text-sm font-medium text-ink-700 hover:text-brand-700">
              {user.name}
            </Link>
            <button
              onClick={logout}
              className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
            >
              Log out
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Log in
          </Link>
        )}
      </div>
    </header>
  );
}
