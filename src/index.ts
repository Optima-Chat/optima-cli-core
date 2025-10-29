/**
 * @optima-chat/cli-core
 * Shared core library for Optima CLI suite
 */

// Authentication
export { AuthManager } from './auth/AuthManager.js';
export type { AuthOptions, TokenInfo, AuthConfig } from './auth/types.js';

// API Client
export { BaseApiClient } from './api/BaseApiClient.js';
export type { ApiClientOptions, ApiResponse, ApiError } from './api/types.js';

// Output Formatting
export { OutputFormatter } from './formatter/OutputFormatter.js';
export { TableFormatter } from './formatter/TableFormatter.js';
export { ChartFormatter } from './formatter/ChartFormatter.js';
export type {
  FormatterOptions,
  OutputFormat,
  CliResponse,
  ErrorResponse,
} from './formatter/types.js';

// Configuration
export { ConfigManager } from './config/ConfigManager.js';
export type { ConfigOptions } from './config/types.js';

// Utilities
export * as DateUtils from './utils/date.js';
export * as NumberUtils from './utils/number.js';
export { ErrorHandler } from './utils/error.js';
export { TTYDetector } from './utils/tty.js';
export { Validator } from './utils/validator.js';
