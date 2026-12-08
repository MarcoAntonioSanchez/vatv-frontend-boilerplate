import type { AuthService } from "../types/auth.types";
import { LocalAuthService } from "./auth.local";

/**
 * Selecciona el proveedor de autenticación según el entorno
 * configurado para la aplicación.
 *
 * PRODUCCIÓN permanecerá deshabilitada hasta implementar
 * el BFF de VTAV.
 */
export function getAuthService(): AuthService {
  const appEnv = import.meta.env.PUBLIC_APP_ENV;

  switch (appEnv) {
    case "demo":
      return new LocalAuthService();

    case "production":
      throw new Error(
        "La autenticación de producción requiere implementar el BFF de VTAV.",
      );

    default:
      throw new Error(
        `Entorno de aplicación inválido: "${appEnv}". Usa "demo" o "production".`,
      );
  }
}
