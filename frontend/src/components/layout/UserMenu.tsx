import { useAuth } from "../../context/AuthContext";

export default function UserMenu() {
  const { user } = useAuth();

  return (
    <div className="flex items-center gap-3">
      <img
        src={
          user?.profilePicture ??
          "https://ui-avatars.com/api/?name=User"
        }
        alt="Profile"
        className="h-10 w-10 rounded-full"
      />

      <div>
        <p className="font-medium">
          {user?.name}
        </p>

        <p className="text-sm text-muted-foreground">
          {user?.email}
        </p>
      </div>
    </div>
  );
}