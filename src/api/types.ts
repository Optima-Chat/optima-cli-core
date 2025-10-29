/**
 * API client module types
 */

import type { AxiosRequestConfig } from 'axios';
import type { AuthManager } from '../auth/AuthManager.js';

export interface ApiClientOptions {
  /** Base URL for API requests */
  baseURL: string;
  /** Auth manager instance */
  authManager?: AuthManager;
  /** Default timeout in milliseconds */
  timeout?: number;
  /** Custom headers */
  headers?: Record<string, string>;
  /** Enable debug logging */
  debug?: boolean;
}

export interface ApiResponse<T = any> {
  /** Response data */
  data: T;
  /** HTTP status code */
  status: number;
  /** Response headers */
  headers: Record<string, string>;
}

export interface ApiError {
  /** Error code (machine-readable) */
  code: string;
  /** Error message (human-readable) */
  message: string;
  /** Whether the request can be retried */
  retryable: boolean;
  /** HTTP status code (if available) */
  statusCode?: number;
  /** Suggestion for fixing the error */
  suggestion?: string;
  /** Additional error details */
  details?: any;
}

export interface RetryConfig {
  /** Maximum number of retries */
  maxRetries: number;
  /** Initial retry delay in milliseconds */
  initialDelay: number;
  /** Maximum retry delay in milliseconds */
  maxDelay: number;
  /** Backoff multiplier */
  backoffMultiplier: number;
}

export type RequestInterceptor = (
  config: AxiosRequestConfig
) => AxiosRequestConfig | Promise<AxiosRequestConfig>;

export type ResponseInterceptor = (response: any) => any | Promise<any>;

export type ErrorInterceptor = (error: any) => any;
