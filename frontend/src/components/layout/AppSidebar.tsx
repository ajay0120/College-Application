import { NavLink } from "react-router-dom";
import type { NavigationItem } from "../../constants/navigation";

interface AppSidebarProps {
  title: string;
  items: NavigationItem[];
}

export default function AppSidebar({
  title,
  items,
}: AppSidebarProps) {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r bg-white md:flex">
      <div className="border-b p-6">
        <h1 className="text-xl font-bold">{title}</h1>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`
              }
            >
              <Icon className="h-5 w-5" />

              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}