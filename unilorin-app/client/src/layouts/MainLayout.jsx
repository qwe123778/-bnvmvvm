import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import BottomNav from "../components/BottomNav.jsx";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-ink-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="w-full flex-1 px-4 pb-20 pt-4 md:px-8 md:pb-8">
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
