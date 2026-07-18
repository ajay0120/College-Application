import UserMenu from "./UserMenu";

interface AppNavbarProps {
  title: string;
}

export default function AppNavbar({
  title,
}: AppNavbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <UserMenu />
    </header>
  );
}