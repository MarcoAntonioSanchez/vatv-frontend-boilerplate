/**
 * Credenciales necesarias para iniciar sesión.
 */
export interface AuthCredentials {
  username: string;
  password: string;
}

/**
 * Representación común de una sesión autenticada.
 *
 * No expone tokens ni detalles específicos del proveedor.
 */
export interface AuthSession {
  authenticated: true;
}

/**
 * Contrato común para cualquier proveedor de autenticación.
 * Las implementaciones local y API deberán respetarlo.
 */
export interface AuthService {
  login(credentials: AuthCredentials): Promise<AuthSession>;

  getCurrentSession(): Promise<AuthSession | null>;

  logout(): Promise<void>;
}
