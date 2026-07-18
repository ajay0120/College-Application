import api from "./api";

const BACKEND_URL = import.meta.env.VITE_API_URL;

export const authService = {
  loginWithGoogle() {
    window.location.href = `${BACKEND_URL}/auth/google`;
  },

  async logout() {
    await authService.logout();
  },

  async getCurrentUser() {
    const response = await api.get("/auth/me");
    return response.data.user;
  },
};