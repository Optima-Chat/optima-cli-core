/**
 * Validation utilities
 */

import { isValidDate as checkValidDate } from './date.js';

export class Validator {
  /**
   * Validate email format
   */
  static isEmail(value: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }

  /**
   * Validate URL format
   */
  static isURL(value: string): boolean {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Validate date format (YYYY-MM-DD)
   */
  static isDateFormat(value: string): boolean {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    return dateRegex.test(value) && checkValidDate(value);
  }

  /**
   * Validate month format (YYYY-MM)
   */
  static isMonthFormat(value: string): boolean {
    const monthRegex = /^\d{4}-\d{2}$/;
    if (!monthRegex.test(value)) return false;

    const [year, month] = value.split('-').map(Number);
    return year >= 1900 && year <= 2100 && month >= 1 && month <= 12;
  }

  /**
   * Validate currency code (3 letters)
   */
  static isCurrencyCode(value: string): boolean {
    const currencyRegex = /^[A-Z]{3}$/;
    return currencyRegex.test(value);
  }

  /**
   * Validate positive number
   */
  static isPositiveNumber(value: number): boolean {
    return typeof value === 'number' && value > 0 && !isNaN(value);
  }

  /**
   * Validate non-negative number
   */
  static isNonNegativeNumber(value: number): boolean {
    return typeof value === 'number' && value >= 0 && !isNaN(value);
  }

  /**
   * Validate required field (not null, undefined, or empty string)
   */
  static isRequired(value: any): boolean {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string' && value.trim() === '') return false;
    return true;
  }

  /**
   * Validate string length
   */
  static isLength(value: string, min?: number, max?: number): boolean {
    const length = value.length;
    if (min !== undefined && length < min) return false;
    if (max !== undefined && length > max) return false;
    return true;
  }

  /**
   * Validate enum value
   */
  static isEnum<T>(value: any, enumValues: T[]): value is T {
    return enumValues.includes(value);
  }

  /**
   * Validate array
   */
  static isArray(value: any): value is any[] {
    return Array.isArray(value);
  }

  /**
   * Validate object
   */
  static isObject(value: any): value is object {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  /**
   * Validate required parameters
   */
  static validateRequired(
    params: Record<string, any>,
    required: string[]
  ): { valid: boolean; missing: string[] } {
    const missing = required.filter((key) => !this.isRequired(params[key]));
    return {
      valid: missing.length === 0,
      missing,
    };
  }
}
