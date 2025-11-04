// services/UsersOnlineChannel.ts
import { getCable } from "./cable";

export interface UsersStatusUpdate {
  user_id: number;
  status: string;
  email: string;
  username: string;
}

let subscription: ActionCable.Subscription | null = null;

export function subscribeToUsersOnlineChannel(
  onReceived: (data: UsersStatusUpdate) => void
) {
  const cable = getCable();
  if (!cable) return null;

  // Empêche les souscriptions multiples
  if (subscription) return subscription;

  subscription = cable.subscriptions.create(
    { channel: "PresenceChannel" },
    {
      connected() {
        console.log("✅ Connecté au flux des users connectés");
      },
      disconnected() {
        console.log("❌ Déconnecté du flux des users connectés");
        subscription = null;
      },
      received(data: UsersStatusUpdate) {
        console.log("📡 Mise à jour de statut :", data);
        onReceived(data);
      },
    }
  );

  return subscription;
}

export function unsubscribeFromUsersOnlineChannel() {
  subscription?.unsubscribe();
  subscription = null;
}
