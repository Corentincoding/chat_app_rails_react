import axios from "axios";
import { useUserStore } from "../store/UserStore";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// 🧠 1. Ajouter automatiquement le token dans chaque requête
api.interceptors.request.use(
  (config) => {
    const token = useUserStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔄 2. Intercepter les erreurs 401 et rafraîchir le token si possible
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

     if (originalRequest.url?.includes("/auth/sign_in") ||
        originalRequest.url?.includes("/auth/register") ||
        originalRequest.url?.includes("/auth/refresh")) {
      return Promise.reject(error);
    }

    // Vérifie que c’est bien une 401 et qu’on n’a pas déjà tenté un refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await useUserStore.getState().refreshSession(); // doit retourner le nouveau token

        if (newAccessToken) {
          // ✅ Mets à jour le header global pour les futures requêtes
          useUserStore.getState().setAuth(newAccessToken);
          api.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;

          // ✅ Retente la requête initiale avec le nouveau token
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error("Token refresh failed", refreshError);
        useUserStore.getState().logout(); // déconnecte si le refresh échoue
      }
    }

    return Promise.reject(error);
  }
);

export default api;
