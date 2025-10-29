/**
 * Authentication module types
 */

export interface AuthOptions {
  /** OAuth client ID */
  clientId?: string;
  /** Auth service URL */
  authUrl?: string;
  /** Config file path (defaults to ~/.config/optima-cli/config.json) */
  configPath?: string;
}

export interface TokenInfo {
  /** Access token */
  accessToken: string;
  /** Refresh token */
  refreshToken: string;
  /** Token expiry timestamp (milliseconds since epoch) */
  expiresAt: number;
  /** Token type (usually 'Bearer') */
  tokenType?: string;
}

export interface AuthConfig {
  /** Stored token information */
  tokenInfo?: TokenInfo;
  /** Last login timestamp */
  lastLoginAt?: number;
  /** OAuth client ID used */
  clientId?: string;
}

export interface DeviceCodeResponse {
  /** Device code for polling */
  device_code: string;
  /** User code to display */
  user_code: string;
  /** Verification URI */
  verification_uri: string;
  /** Verification URI complete (with code) */
  verification_uri_complete?: string;
  /** Polling interval in seconds */
  interval: number;
  /** Expiration time in seconds */
  expires_in: number;
}

export interface TokenResponse {
  /** Access token */
  access_token: string;
  /** Refresh token */
  refresh_token: string;
  /** Token type */
  token_type: string;
  /** Expiration time in seconds */
  expires_in: number;
}
