import { getCable } from "./cable";

export function subscribeToChatChannel(onReceived: (data: any) => void) {
  const cable = getCable();
  if (!cable) return null;

  const channel = cable.subscriptions.create("ChatChannel", {
    connected() {
      console.log("✅ Connecté au ChatChannel");
    },

    disconnected() {
      console.log("❌ Déconnecté du ChatChannel");
    },

    received(data) {
      console.log("📩 Nouveau message reçu :", data);
      onReceived(data);
    },

    speak(message: string, user_id: number) {
      this.perform("speak", { message, user_id });
    },
  });

  return channel;
}
