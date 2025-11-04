import { useEffect } from "react";
import UserService from "../services/UserService";
import { useUserOnlineStore } from "../store/UsersOnlineStore";

const userService = new UserService();

export default function UserList() {
  const { users, setUsers } = useUserOnlineStore();

  useEffect(() => {
    userService.getUsersOnline().then((data) => setUsers(data));
  }, [setUsers]);

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <p>
            {user.username} – {user.online ? "🟢" : "🔴"}
          </p>
        </div>
      ))}
    </div>
  );
}
