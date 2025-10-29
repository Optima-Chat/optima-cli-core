/**
 * Configuration management
 * Uses conf library for encrypted storage
 */

import Conf from 'conf';
import type { ConfigOptions, ConfigData } from './types.js';

export class ConfigManager {
  private conf: Conf<ConfigData>;
  private projectName: string;

  constructor(options: ConfigOptions) {
    this.projectName = options.projectName;

    this.conf = new Conf<ConfigData>({
      projectName: options.projectName,
      cwd: options.configDir,
      configName: options.configName,
      encryptionKey: options.encryptionKey,
      // Schema validation if provided
      schema: options.schema as any,
    });
  }

  /**
   * Get config value
   */
  get<T = any>(key: string, defaultValue?: T): T | undefined {
    return this.conf.get(key, defaultValue) as T | undefined;
  }

  /**
   * Set config value
   */
  set(key: string, value: any): void {
    this.conf.set(key, value);
  }

  /**
   * Delete config value
   */
  delete(key: string): void {
    this.conf.delete(key);
  }

  /**
   * Clear all config
   */
  clear(): void {
    this.conf.clear();
  }

  /**
   * Check if key exists
   */
  has(key: string): boolean {
    return this.conf.has(key);
  }

  /**
   * Get all config data
   */
  getAll(): ConfigData {
    return this.conf.store;
  }

  /**
   * Get config file path
   */
  getPath(): string {
    return this.conf.path;
  }

  /**
   * Get config size
   */
  getSize(): number {
    return this.conf.size;
  }
}
