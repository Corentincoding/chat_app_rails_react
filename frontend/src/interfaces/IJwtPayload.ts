import { jwtDecode } from "jwt-decode";

export interface JwtPayload {
  sub: number;
  email: string;
  username: string
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch (error) {
    console.error("Erreur de décodage du token:", error);
    return null;
  }
}
