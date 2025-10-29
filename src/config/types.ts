/**
 * Configuration management module types
 */

export interface ConfigOptions {
  /** Project name (used for config file path) */
  projectName: string;
  /** Custom config directory path */
  configDir?: string;
  /** Custom config file name */
  configName?: string;
  /** Encryption key (auto-generated if not provided) */
  encryptionKey?: string;
  /** Schema for config validation */
  schema?: Record<string, ConfigSchema>;
}

export interface ConfigSchema {
  /** Value type */
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  /** Whether the value is required */
  required?: boolean;
  /** Default value */
  default?: any;
  /** Validation function */
  validate?: (value: any) => boolean;
  /** Description */
  description?: string;
}

export interface ConfigData {
  /** Arbitrary key-value pairs */
  [key: string]: any;
}
