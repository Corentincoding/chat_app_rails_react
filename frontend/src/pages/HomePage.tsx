import { useUserStore } from "../store/UserStore";
import { useEffect, useState } from "react";
import RoomService from "../services/RoomService";
import type { Room, Message } from "../services/RoomService";
import { subscribeToChatChannel } from "../services/ChatChannel";

const roomService = new RoomService();

export default function Homepage() {
  const user = useUserStore((s) => s.user);
  const [publicRoom, setPublicRoom] = useState<Room | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [channel, setChannel] = useState<any>(null);
  const [input, setInput] = useState("");

  useEffect(() => {

    if (!user) return;

    const initChat = async () => {
      try {
        // 1️⃣ Récupérer la room publique + les messages existants
        const room = await roomService.getGeneralChat();
        console.log("room", room);

        if (typeof room !== "string" && room.messages) {
          setPublicRoom(room);
          setMessages(room.messages);
        }

        // 2️⃣ Ouvrir la connexion ActionCable
        const chat = subscribeToChatChannel((data) => {
          setMessages(prev => {
            if (prev.some(msg => msg.id === data.id)) return prev;
            return [...prev, data];
          });
        });

        setChannel(chat);

        // Nettoyage à la fermeture du composant
        return () => {
          chat?.unsubscribe();
        };
      } catch (error) {
        console.error("Erreur initialisation chat :", error);
      }
    };

    initChat();
  }, [user]);

  const sendMessage = () => {
    if (!input.trim() || !channel) return;
    channel.speak(input, user?.id);
    setInput("");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Page d'accueil</h1>

      <div className="mb-4">
        {user ? (
          <p>
            Bonjour <strong>{user.username || user.email}</strong>
          </p>
        ) : (
          <p>Utilisateur non connecté</p>
        )}
      </div>

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">💬 Chat général</h1>

        <div className="border rounded p-4 h-64 overflow-y-auto bg-gray-50 mb-4">
          {messages.map((message, i) => (
            <div key={i} className="mb-1">
              <strong>{message.user.username }</strong>: {message.content }
              <span className="text-gray-400 text-xs"> ({message.created_at})</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border rounded px-3 py-1 flex-grow"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Écris un message..."
          />
          <button
            className="bg-blue-500 text-white px-4 py-1 rounded"
            onClick={sendMessage}
          >
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
}
