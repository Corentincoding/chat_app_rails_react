import { useUserStore } from "../store/UserStore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import RoomService  from "../services/RoomService";
import type { Room, Message } from "../services/RoomService";

const roomService = new RoomService();


export default function Homepage() {
  const user = useUserStore((s) => s.user);
  const [publicRoom, setPublicRoom] = useState<Room | null>(null);
  const { logout } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const fetchRoom = async () => {
        const room = await roomService.getGeneralChat();
        if (typeof room !== "string") setPublicRoom(room);
      };
      fetchRoom();
    }
  }, [user]);

  console.log(user)

  const handleLogout = () => {
    logout();
    navigate("/sign_in");
  };


   return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Page d'accueil</h1>

      <div className="mb-4">
        {user ? (
          <p>Bonjour <strong>{user.username || user.email}</strong></p>
        ) : (
          <p>Utilisateur non connecté</p>
        )}
      </div>
      <button onClick={handleLogout}>Se déconnecter</button>

      {publicRoom && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h2 className="text-xl font-semibold mb-2">{publicRoom.name}</h2>
          <div>
            {publicRoom.messages.map((msg: Message) => (
              <div key={msg.id}>
                <strong>{msg.user.username}:</strong> {msg.content}{" "}
                <small>{msg.created_at}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
