import type {
  AuthCredentials,
  AuthService,
  AuthSession,
} from "../types/auth.types";

/**
 * Clave utilizada para identificar la sesión DEMO en localStorage.
 */
const STORAGE_KEY = "vtav_demo_session";

/**
 * Credenciales ficticias para el entorno DEMO.
 */
const DEMO_CREDENTIALS: AuthCredentials = {
  username: "demo",
  password: "vtav-demo",
};

/**
 * Sesión ficticia compartida por las implementaciones de autenticación.
 */
const DEMO_SESSION: AuthSession = {
  authenticated: true,
};

/**
 * Servicio local de autenticación.
 *
 * Valida credenciales ficticias y persiste el estado de sesión
 * exclusivamente en el navegador mediante localStorage.
 *
 * No almacena contraseñas ni tokens.
 */
export class LocalAuthService implements AuthService {
  /**
   * Simula el inicio de sesión y persiste la sesión DEMO.
   */
  async login(credentials: AuthCredentials): Promise<AuthSession> {
    const isValid =
      credentials.username === DEMO_CREDENTIALS.username &&
      credentials.password === DEMO_CREDENTIALS.password;

    if (!isValid) {
      throw new Error("Credenciales incorrectas.");
    }

    if (typeof window === "undefined") {
      throw new Error("La autenticación DEMO requiere un navegador.");
    }

    const session = { ...DEMO_SESSION };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));

    return session;
  }

  /**
   * Recupera la sesión persistida en el navegador.
   */
  async getCurrentSession(): Promise<AuthSession | null> {
    if (typeof window === "undefined") {
      return null;
    }

    const storedSession = window.localStorage.getItem(STORAGE_KEY);

    if (!storedSession) {
      return null;
    }

    try {
      const session: unknown = JSON.parse(storedSession);

      if (
        typeof session === "object" &&
        session !== null &&
        "authenticated" in session &&
        session.authenticated === true
      ) {
        return { ...DEMO_SESSION };
      }
    } catch {
      // Una sesión inválida no debe impedir el acceso al servicio.
    }

    // Elimina cualquier dato almacenado que no represente una sesión válida.
    window.localStorage.removeItem(STORAGE_KEY);

    return null;
  }

  /**
   * Finaliza la sesión y elimina su persistencia local.
   */
  async logout(): Promise<void> {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.removeItem(STORAGE_KEY);
  }
}
