import { create } from "zustand";
import type { User } from "../interfaces/User";
import { decodeToken } from "../interfaces/IJwtPayload";
import UserService from "../services/UserService";
import api from "../services/api";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (accessToken: string) => void;
  logout: () => void;
  refreshSession: () => Promise<string | null>;
}

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

export const useUserStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  setAuth: (accessToken: string) => {
    const decoded = decodeToken(accessToken);
    if (!decoded) return;

    const user: User = {
      id: decoded.sub,
      email: decoded.email,
      username: decoded.username,
    };

    set({ user, accessToken, isAuthenticated: true });
    sessionStorage.setItem("isAuthenticated", "true");
    console.log("token", accessToken)
  },

  logout: () => {
    set({ user: null, accessToken: null, isAuthenticated: false });
    sessionStorage.removeItem("isAuthenticated");
    const userService = new UserService();
    userService.signout();
  },

   refreshSession: async () => {
    if (isRefreshing && refreshPromise) return refreshPromise;

    isRefreshing = true;
    refreshPromise = api.post("/auth/refresh", null, { withCredentials: true })
      .then((response) => {
        const newToken = response.data?.accessToken;
        console.log("token refresh", newToken);

        const decoded = decodeToken(newToken);
        if (decoded) {
          set({
            user: {
              id: decoded.sub,
              email: decoded.email,
              username: decoded.username,
            },
            accessToken: newToken,
            isAuthenticated: true,
          });
          sessionStorage.setItem("isAuthenticated", "true");
        } else {
          set({ user: null, accessToken: null, isAuthenticated: false });
          sessionStorage.removeItem("isAuthenticated");
        }

        return newToken ?? null;
      })
      .catch((error) => {
        console.error("Erreur lors du refresh token :", error);
        set({ user: null, accessToken: null, isAuthenticated: false });
        sessionStorage.removeItem("isAuthenticated");
        return null;
      })
      .finally(() => {
        isRefreshing = false;
        refreshPromise = null;
      });

    return refreshPromise;
  },
}));
