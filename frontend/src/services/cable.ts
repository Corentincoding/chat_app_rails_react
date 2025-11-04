import * as ActionCable from "@rails/actioncable";
import { useUserStore } from "../store/UserStore";

let cable: ActionCable.Consumer | null = null;

export function createCable() {
  const token = useUserStore.getState().accessToken;

  if (!token) {
    console.warn("Aucun token trouvé, impossible de créer la connexion WebSocket");
    return null;
  }

  cable = ActionCable.createConsumer(`ws://localhost:3000/cable?token=${token}`);
  console.log("Connexion ActionCable établie");

  return cable;
}

export function getCable() {
  if (!cable) {
    return createCable();
  }
  return cable;
}
