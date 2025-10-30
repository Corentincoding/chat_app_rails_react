import api from "./api";
import { useUserStore } from "../store/UserStore";
import axios from "axios";

export interface Message {
  id: number;
  content: string;
  user: { id: number; username: string };
  created_at: string;
}

export interface Room {
  id: number;
  name: string;
  public: boolean;
  messages: Message[];
}

export default class RoomService {
  // Récupérer une room par id
  getRoom = async (roomId: number): Promise<Room | string> => {
    try {
      const response = await api.get<Room>(`/rooms/${roomId}`);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Erreur récupération room:", error.response?.data);
        return "Erreur récupération room";
      }
      return "Erreur inconnue";
    }
  };

  getGeneralChat  = async () : Promise<Room | string> => {
    try {
      const token = useUserStore.getState();
      console.log("token", token);

      const response = await api.get<Room>("/chat/general", {
        headers: {
          Authorization: `Bearer ${token}`,
        },

      })
      return response.data
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Erreur récupération chat général :", error.response?.data);
        return "Erreur récupération chat général ";
      }
      return "Erreur inconnue";
    }
  }

  // Envoyer un message
  sendMessage = async (roomId: number, content: string): Promise<Message | string> => {
    try {
      const token = useUserStore.getState().accessToken;
      const payload = { message: { content } };
      const response = await api.post<Message>(`/rooms/${roomId}/messages`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Erreur envoi message:", error.response?.data);
        return "Erreur envoi message";
      }
      return "Erreur inconnue";
    }
  };
}
