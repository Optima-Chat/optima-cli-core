/**
 * Error handling utilities
 */

import type { ErrorResponse } from '../formatter/types.js';

export interface ErrorCode {
  code: string;
  message: string;
  retryable: boolean;
  suggestion?: string;
  exitCode: number;
}

/**
 * Standard error codes
 */
export const ERROR_CODES: Record<string, ErrorCode> = {
  AUTH_REQUIRED: {
    code: 'AUTH_REQUIRED',
    message: 'Authentication required',
    retryable: false,
    suggestion: 'Please login using: optima-cli auth login',
    exitCode: 3,
  },
  AUTH_EXPIRED: {
    code: 'AUTH_EXPIRED',
    message: 'Authentication token expired',
    retryable: true,
    suggestion: 'Token will be automatically refreshed. If this fails, please login again.',
    exitCode: 3,
  },
  AUTH_FAILED: {
    code: 'AUTH_FAILED',
    message: 'Authentication failed',
    retryable: false,
    suggestion: 'Please check your credentials and try again',
    exitCode: 3,
  },
  MISSING_REQUIRED_PARAMS: {
    code: 'MISSING_REQUIRED_PARAMS',
    message: 'Missing required parameters',
    retryable: false,
    suggestion: 'Please provide all required parameters. Use --help for more information.',
    exitCode: 2,
  },
  INVALID_PARAM_FORMAT: {
    code: 'INVALID_PARAM_FORMAT',
    message: 'Invalid parameter format',
    retryable: false,
    suggestion: 'Please check parameter format. Use --help for examples.',
    exitCode: 2,
  },
  RESOURCE_NOT_FOUND: {
    code: 'RESOURCE_NOT_FOUND',
    message: 'Resource not found',
    retryable: false,
    suggestion: 'Please check the resource ID and try again',
    exitCode: 5,
  },
  API_ERROR: {
    code: 'API_ERROR',
    message: 'API request failed',
    retryable: true,
    suggestion: 'Please try again. If the problem persists, contact support.',
    exitCode: 7,
  },
  NETWORK_ERROR: {
    code: 'NETWORK_ERROR',
    message: 'Network error',
    retryable: true,
    suggestion: 'Please check your internet connection and try again',
    exitCode: 6,
  },
  RATE_LIMIT_EXCEEDED: {
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'Rate limit exceeded',
    retryable: true,
    suggestion: 'Please wait a moment and try again',
    exitCode: 7,
  },
  INSUFFICIENT_PERMISSIONS: {
    code: 'INSUFFICIENT_PERMISSIONS',
    message: 'Insufficient permissions',
    retryable: false,
    suggestion: 'Please contact your administrator for access',
    exitCode: 4,
  },
  INTERNAL_ERROR: {
    code: 'INTERNAL_ERROR',
    message: 'Internal error',
    retryable: false,
    suggestion: 'An unexpected error occurred. Please try again or contact support.',
    exitCode: 1,
  },
};

/**
 * Error handler class
 */
export class ErrorHandler {
  /**
   * Create standardized error response
   */
  static createError(
    codeKey: keyof typeof ERROR_CODES,
    details?: any,
    customMessage?: string
  ): ErrorResponse {
    const errorCode = ERROR_CODES[codeKey];

    return {
      success: false,
      error: {
        code: errorCode.code,
        message: customMessage || errorCode.message,
        retryable: errorCode.retryable,
        suggestion: errorCode.suggestion,
        details,
      },
    };
  }

  /**
   * Handle Axios error
   */
  static fromAxiosError(error: any): ErrorResponse {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        return this.createError('AUTH_EXPIRED');
      } else if (status === 403) {
        return this.createError('INSUFFICIENT_PERMISSIONS');
      } else if (status === 404) {
        return this.createError('RESOURCE_NOT_FOUND');
      } else if (status === 429) {
        return this.createError('RATE_LIMIT_EXCEEDED', {
          retry_after: error.response.headers['retry-after'],
        });
      } else if (status >= 500) {
        return this.createError('API_ERROR', {
          status,
          message: error.response.data?.message,
        });
      }
    } else if (error.request) {
      return this.createError('NETWORK_ERROR', {
        message: error.message,
      });
    }

    return this.createError('INTERNAL_ERROR', {
      message: error.message,
    });
  }

  /**
   * Get exit code for error
   */
  static getExitCode(error: ErrorResponse): number {
    const errorCode = Object.values(ERROR_CODES).find((ec) => ec.code === error.error.code);
    return errorCode?.exitCode || 1;
  }

  /**
   * Handle and exit process with appropriate code
   */
  static handleAndExit(error: ErrorResponse, output: string): never {
    console.error(output);
    const exitCode = this.getExitCode(error);
    process.exit(exitCode);
  }
}
