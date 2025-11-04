// store/UserStore.ts
import { create } from "zustand";

interface User {
  id: number;
  username: string;
  email: string;
  online: boolean;
}

interface UserState {
  users: User[];
  setUsers: (users: User[]) => void;
  updateUserStatus: (data: { user_id: number; status: string; email: string; username: string }) => void;
}

export const useUserOnlineStore = create<UserState>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
  updateUserStatus: (data) =>
    set((state) => {
      const exists = state.users.find((u) => u.id === data.user_id);
      if (exists) {
        return {
          users: state.users.map((u) =>
            u.id === data.user_id
              ? { ...u, online: data.status === "online" }
              : u
          ),
        };
      } else {
        return {
          users: [
            ...state.users,
            {
              id: data.user_id,
              username: data.username,
              email: data.email,
              online: data.status === "online",
            },
          ],
        };
      }
    }),
}));
