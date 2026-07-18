import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { authService } from "../services/auth.service";
import { ROLES, type Role } from "../constants/roles";
import type { User } from "../types/auth";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  user: User | null;
  role: Role | null;
  loading: boolean;
  isAuthenticated: boolean;

  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getRole(user: User): Role {
  if (user.systemRole === "ADMIN") {
    return ROLES.ADMIN;
  }

  if (user.userType === "FACULTY") {
    return ROLES.FACULTY;
  }

  return ROLES.STUDENT;
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  const [role, setRole] = useState<Role | null>(null);

  const [loading, setLoading] = useState(true);

  async function refreshUser() {
    try {
      const currentUser = await authService.getCurrentUser();

      setUser(currentUser);
      setRole(getRole(currentUser));
    } catch {
      setUser(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await authService.logout();

    setUser(null);
    setRole(null);
  }

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        isAuthenticated: !!user,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}