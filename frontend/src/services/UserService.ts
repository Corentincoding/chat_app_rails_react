import api from "./api";
import { useUserStore } from "../store/UserStore";
import { useUserOnlineStore } from "../store/UsersOnlineStore";
import { useEffect } from "react";
import axios from "axios";
import type { User } from "../interfaces/User";
import { subscribeToUsersOnlineChannel } from "./UsersOnlineChannel";

export const useRestoreSession = () => {
  const { isAuthenticated, refreshSession } = useUserStore();

  useEffect(() => {
    const restore = async () => {
      const hasSession = sessionStorage.getItem("isAuthenticated") === "true";

      if (!isAuthenticated && hasSession) {
        await refreshSession();
      }
    };

    restore();
  }, [isAuthenticated, refreshSession]);
};

// --- Auth ---
export interface LoginInput { email: string; password: string; }
export interface RegisterInput { email: string; password: string; username?: string; }

export default class UserService {

 login = async (input: LoginInput) => {
    const payload = { user: { email: input.email, password: input.password } };

    try {
      const response = await api.post<{ accessToken: string }>("/auth/sign_in", payload);

      if (response) {
        useUserStore.getState().setAuth(response.data.accessToken);

        // 🔌 Souscription WebSocket après login
        subscribeToUsersOnlineChannel((data) => {
          console.log("📡 Statut reçu depuis le channel :", data);
          useUserOnlineStore.getState().updateUserStatus(data);
        });

        return response;
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data.error_code || "Unknown error";
        console.error(errorMessage);
        return errorMessage;
      }
    }
  };

  register = async (input: RegisterInput) => {
    const payload = { user: { email: input.email, password: input.password, username: input.username } };
    try {
      const response = await api.post<{ accessToken: string }>("/auth/register", payload);

      if (response) {
        useUserStore.getState().setAuth(response.data.accessToken);
        // 🔌 Souscription WebSocket après login
        subscribeToUsersOnlineChannel((data) => {
          console.log("📡 Statut reçu depuis le channel :", data);
          useUserOnlineStore.getState().updateUserStatus(data);
        });
        return response;
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data.error_code || "Unknown error";
      console.error(errorMessage);
      return errorMessage;
      }
    }
  };

  signout = async () => {
    try {
      const response = await api.delete("/auth/sign_out");
      if (response) {
        return response
      }
    } catch (error) {
      console.error("erreur dans la déconnexion", error )
    }
  };

  getAll = async (): Promise<User[]> => {
    try {
      const response = await api.get("/users");
      console.log("réponse", response)
      return response.data;
    } catch (error) {
      console.error("erreur dans la récupération des users", error )
      return [];
    }
  }

  getUsersOnline = async () => {
    try {
      const response = await api.get("/users/online");
      console.log("réponse", response)
      return response.data;
    } catch (error) {
      console.error("erreur dans la récupération des users connectés", error )
    }
  }

  getUsersOffline = async () => {
    try {
      const response = await api.get("/users/offline");
      console.log("réponse", response)
      return response.data;
    } catch (error) {
      console.error("erreur dans la récupération des users déconnectés", error )
    }
  }
}
