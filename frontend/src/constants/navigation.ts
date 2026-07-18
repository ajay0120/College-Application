import { LayoutDashboard, User, FileText, Bell, Users, Calendar, BarChart3 } from "lucide-react";
import { ROLES } from "./roles";
import type { Role } from "./roles";

export interface NavigationItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const navigation: Record<Role, NavigationItem[]> = {
  [ROLES.STUDENT]: [
    {
      label: "Dashboard",
      path: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Profile",
      path: "/student/profile",
      icon: User,
    },
    {
      label: "Applications",
      path: "/student/applications",
      icon: FileText,
    },
    {
      label: "Notifications",
      path: "/student/notifications",
      icon: Bell,
    },
  ],

  [ROLES.FACULTY]: [
    {
      label: "Dashboard",
      path: "/faculty/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Students",
      path: "/faculty/students",
      icon: Users,
    },
  ],

  [ROLES.ADMIN]: [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      label: "Deadlines",
      path: "/admin/deadlines",
      icon: Calendar,
    },
    {
      label: "Analytics",
      path: "/admin/analytics",
      icon: BarChart3,
    },
  ],
};