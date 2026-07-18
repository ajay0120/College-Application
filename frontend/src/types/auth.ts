export interface User {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  profilePicture?: string;
  userType: string;
  systemRole: string;
  branchId: string;
  batch: number;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}