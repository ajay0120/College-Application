import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/AppNavbar";
import Sidebar from "../components/layout/AppSidebar";

import { useAuth } from "../context/AuthContext";
import { navigation } from "../constants/navigation";

export default function DashboardLayout() {
  const { role } = useAuth();

  if (!role) return null;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        title="College Portal"
        items={navigation[role]}
      />

      <div className="flex flex-1 flex-col">
        <Navbar title="Dashboard" />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}