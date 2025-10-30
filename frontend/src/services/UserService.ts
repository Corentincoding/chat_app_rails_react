import api from "./api";
import { useUserStore } from "../store/UserStore";
import { useEffect } from "react";
import axios from "axios";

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
      useUserStore.getState().setAuth(response.data.accessToken);
      return response;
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
      useUserStore.getState().setAuth(response.data.accessToken);
      return response;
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
        console.log("réponse", response)
    } catch (error) {
      console.error("erreur dans la déconnexion", error )
    }
  };
}
