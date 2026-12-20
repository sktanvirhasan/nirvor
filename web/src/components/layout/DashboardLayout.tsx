import { Outlet } from "react-router-dom";
import UserNavbar from "../home/sections/ProtectedNavbar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300">
      <UserNavbar />
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
}
