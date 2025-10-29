/**
 * Base API client with automatic authentication
 */

import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type { AuthManager } from '../auth/AuthManager.js';
import type { ApiClientOptions, ApiResponse } from './types.js';
import { ErrorHandler } from '../utils/error.js';

const DEFAULT_TIMEOUT = 30000; // 30 seconds
const DEFAULT_BASE_URL = 'https://api.optima.shop';

export class BaseApiClient {
  private client: AxiosInstance;
  private authManager?: AuthManager;
  private debug: boolean;

  constructor(options: ApiClientOptions) {
    this.authManager = options.authManager;
    this.debug = options.debug || process.env.DEBUG?.includes('optima') || false;

    // Create axios instance
    this.client = axios.create({
      baseURL: options.baseURL || process.env.OPTIMA_API_URL || DEFAULT_BASE_URL,
      timeout: options.timeout || DEFAULT_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'optima-cli-core',
        ...options.headers,
      },
    });

    // Setup interceptors
    this.setupRequestInterceptor();
    this.setupResponseInterceptor();
  }

  /**
   * Setup request interceptor to add authentication
   */
  private setupRequestInterceptor(): void {
    this.client.interceptors.request.use(
      async (config) => {
        // Add authentication token if available
        if (this.authManager) {
          try {
            const token = await this.authManager.getToken();
            config.headers.Authorization = `Bearer ${token}`;
          } catch (error) {
            // Token not available, proceed without auth
            if (this.debug) {
              console.error('[optima:api] Failed to get auth token:', error);
            }
          }
        }

        // Debug logging
        if (this.debug) {
          console.log(`[optima:api] ${config.method?.toUpperCase()} ${config.url}`);
        }

        return config;
      },
      (error) => {
        if (this.debug) {
          console.error('[optima:api] Request error:', error);
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Setup response interceptor for error handling
   */
  private setupResponseInterceptor(): void {
    this.client.interceptors.response.use(
      (response) => {
        // Debug logging
        if (this.debug) {
          console.log(`[optima:api] Response ${response.status} in ${response.config.url}`);
        }
        return response;
      },
      async (error) => {
        if (this.debug) {
          console.error('[optima:api] Response error:', error);
        }

        // Handle 401 - token expired, try to refresh
        if (error.response?.status === 401 && this.authManager) {
          try {
            await this.authManager.refreshToken();
            // Retry the request
            return this.client.request(error.config);
          } catch (refreshError) {
            // Refresh failed, re-throw original error
            return Promise.reject(error);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * GET request
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.get(url, config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }

  /**
   * POST request
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.post(url, data, config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }

  /**
   * PUT request
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.put(url, data, config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }

  /**
   * PATCH request
   */
  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.patch(url, data, config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }

  /**
   * DELETE request
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.delete(url, config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }

  /**
   * Generic request
   */
  async request<T = any>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.request(config);
      return response.data;
    } catch (error) {
      throw ErrorHandler.fromAxiosError(error);
    }
  }
}
