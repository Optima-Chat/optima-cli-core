/**
 * Authentication manager
 * Handles OAuth 2.0 Device Flow and token management
 */

import axios from 'axios';
import { ConfigManager } from '../config/ConfigManager.js';
import type { AuthOptions, TokenInfo, AuthConfig, TokenResponse } from './types.js';

const DEFAULT_AUTH_URL = 'https://auth.optima.shop';
const TOKEN_REFRESH_THRESHOLD = 5 * 60 * 1000; // 5 minutes before expiry

export class AuthManager {
  private config: ConfigManager;
  private authUrl: string;
  private clientId: string;

  constructor(options: AuthOptions = {}) {
    this.authUrl = options.authUrl || process.env.OPTIMA_AUTH_URL || DEFAULT_AUTH_URL;
    this.clientId = options.clientId || process.env.OPTIMA_CLIENT_ID || 'optima-cli';

    // Initialize config manager
    this.config = new ConfigManager({
      projectName: 'optima-cli',
      configDir: options.configPath,
    });
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    // Check environment variable first
    if (process.env.OPTIMA_TOKEN) {
      return true;
    }

    const tokenInfo = this.getStoredToken();
    if (!tokenInfo) {
      return false;
    }

    // Check if token is expired
    if (this.isTokenExpired(tokenInfo)) {
      // Try to refresh
      try {
        await this.refreshToken();
        return true;
      } catch {
        return false;
      }
    }

    return true;
  }

  /**
   * Get valid access token (auto-refresh if needed)
   */
  async getToken(): Promise<string> {
    // Environment variable takes precedence
    if (process.env.OPTIMA_TOKEN) {
      return process.env.OPTIMA_TOKEN;
    }

    const tokenInfo = this.getStoredToken();
    if (!tokenInfo) {
      throw new Error('Not authenticated. Please login first.');
    }

    // Refresh if needed
    if (this.shouldRefreshToken(tokenInfo)) {
      await this.refreshToken();
      return this.getStoredToken()!.accessToken;
    }

    return tokenInfo.accessToken;
  }

  /**
   * Perform OAuth Device Flow login
   * NOTE: This is a simplified implementation
   * Full implementation would display device code to user and poll for authorization
   */
  async login(): Promise<void> {
    throw new Error(
      'Login not yet implemented. Please use optima-cli for authentication or set OPTIMA_TOKEN environment variable.'
    );
  }

  /**
   * Logout (clear stored credentials)
   */
  async logout(): Promise<void> {
    this.config.delete('tokenInfo');
    this.config.delete('lastLoginAt');
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(): Promise<void> {
    const tokenInfo = this.getStoredToken();
    if (!tokenInfo?.refreshToken) {
      throw new Error('No refresh token available. Please login again.');
    }

    try {
      const response = await axios.post<TokenResponse>(`${this.authUrl}/oauth/token`, {
        grant_type: 'refresh_token',
        refresh_token: tokenInfo.refreshToken,
        client_id: this.clientId,
      });

      this.storeToken({
        accessToken: response.data.access_token,
        refreshToken: response.data.refresh_token,
        expiresAt: Date.now() + response.data.expires_in * 1000,
        tokenType: response.data.token_type,
      });
    } catch (error) {
      throw new Error('Failed to refresh token. Please login again.');
    }
  }

  /**
   * Get stored token info
   */
  private getStoredToken(): TokenInfo | null {
    return this.config.get<TokenInfo>('tokenInfo') || null;
  }

  /**
   * Store token info
   */
  private storeToken(tokenInfo: TokenInfo): void {
    this.config.set('tokenInfo', tokenInfo);
  }

  /**
   * Check if token is expired
   */
  private isTokenExpired(tokenInfo: TokenInfo): boolean {
    return Date.now() >= tokenInfo.expiresAt;
  }

  /**
   * Check if token should be refreshed (within threshold)
   */
  private shouldRefreshToken(tokenInfo: TokenInfo): boolean {
    return Date.now() >= tokenInfo.expiresAt - TOKEN_REFRESH_THRESHOLD;
  }

  /**
   * Get auth config (for debugging)
   */
  getConfig(): AuthConfig {
    return {
      tokenInfo: this.getStoredToken() || undefined,
      lastLoginAt: this.config.get<number>('lastLoginAt'),
      clientId: this.clientId,
    };
  }
}
