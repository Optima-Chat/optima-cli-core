/**
 * Output formatter
 * Formats data for different output modes (JSON, Pretty, etc.)
 */

import chalk from 'chalk';
import { TTYDetector } from '../utils/tty.js';
import { TableFormatter } from './TableFormatter.js';
import type { FormatterOptions, OutputFormat, CliResponse } from './types.js';

export class OutputFormatter {
  private format: OutputFormat;
  private colors: boolean;
  private prettyJSON: boolean;

  constructor(options: FormatterOptions = {}) {
    this.format = options.format || TTYDetector.getDefaultOutputFormat() === 'pretty' ? 'pretty' : 'json';
    this.colors = options.colors ?? TTYDetector.shouldUseColors();
    this.prettyJSON = options.prettyJSON ?? true;
  }

  /**
   * Format data based on configured format
   */
  format<T>(response: CliResponse<T>): string {
    switch (this.format) {
      case 'json':
        return this.formatJSON(response);
      case 'pretty':
        return this.formatPretty(response);
      case 'csv':
        return this.formatCSV(response);
      default:
        return this.formatJSON(response);
    }
  }

  /**
   * Format as JSON
   */
  formatJSON<T>(data: T): string {
    return JSON.stringify(data, null, this.prettyJSON ? 2 : 0);
  }

  /**
   * Format as pretty human-readable output
   */
  formatPretty<T>(response: CliResponse<T>): string {
    if (!response.success) {
      return this.formatError(response);
    }

    // For simple data, just display nicely
    if (Array.isArray(response.data)) {
      return this.formatArray(response.data);
    } else if (typeof response.data === 'object') {
      return this.formatObject(response.data);
    } else {
      return String(response.data);
    }
  }

  /**
   * Format error message
   */
  private formatError(response: CliResponse): string {
    const { error } = response;
    if (!error) return '';

    const lines: string[] = [];

    if (this.colors) {
      lines.push(chalk.red.bold('✖ Error'));
      lines.push(chalk.red(`  ${error.message}`));
      if (error.code) {
        lines.push(chalk.gray(`  Code: ${error.code}`));
      }
      if (error.suggestion) {
        lines.push('');
        lines.push(chalk.yellow(`💡 Suggestion: ${error.suggestion}`));
      }
    } else {
      lines.push('✖ Error');
      lines.push(`  ${error.message}`);
      if (error.code) {
        lines.push(`  Code: ${error.code}`);
      }
      if (error.suggestion) {
        lines.push('');
        lines.push(`Suggestion: ${error.suggestion}`);
      }
    }

    return lines.join('\n');
  }

  /**
   * Format object as key-value pairs
   */
  private formatObject(data: Record<string, any>): string {
    const lines: string[] = [];

    for (const [key, value] of Object.entries(data)) {
      const formattedKey = this.colors ? chalk.cyan(key) : key;
      const formattedValue = this.formatValue(value);
      lines.push(`${formattedKey}: ${formattedValue}`);
    }

    return lines.join('\n');
  }

  /**
   * Format array as table or list
   */
  private formatArray(data: any[]): string {
    if (data.length === 0) {
      return this.colors ? chalk.gray('(empty)') : '(empty)';
    }

    // If array of objects, format as table
    if (typeof data[0] === 'object' && !Array.isArray(data[0])) {
      return TableFormatter.format(data, { colors: this.colors });
    }

    // Otherwise, format as list
    return data.map((item, index) => {
      const num = this.colors ? chalk.gray(`${index + 1}.`) : `${index + 1}.`;
      return `${num} ${this.formatValue(item)}`;
    }).join('\n');
  }

  /**
   * Format single value
   */
  private formatValue(value: any): string {
    if (value === null) return this.colors ? chalk.gray('null') : 'null';
    if (value === undefined) return this.colors ? chalk.gray('undefined') : 'undefined';
    if (typeof value === 'boolean') {
      const str = String(value);
      return this.colors ? (value ? chalk.green(str) : chalk.red(str)) : str;
    }
    if (typeof value === 'number') {
      return this.colors ? chalk.yellow(String(value)) : String(value);
    }
    if (typeof value === 'string') {
      return value;
    }
    if (Array.isArray(value)) {
      return `[${value.length} items]`;
    }
    if (typeof value === 'object') {
      return JSON.stringify(value, null, 2);
    }
    return String(value);
  }

  /**
   * Format as CSV
   */
  formatCSV(response: CliResponse): string {
    if (!response.success || !Array.isArray(response.data)) {
      throw new Error('CSV format requires array data');
    }

    const data = response.data as any[];
    if (data.length === 0) return '';

    // Get headers from first object
    const headers = Object.keys(data[0]!);
    const rows = data.map((row) => headers.map((h) => this.escapeCSV(row[h])));

    // Build CSV
    const lines = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ];

    return lines.join('\n');
  }

  /**
   * Escape CSV value
   */
  private escapeCSV(value: any): string {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  /**
   * Create success response
   */
  static success<T>(data: T, meta?: CliResponse['meta']): CliResponse<T> {
    return {
      success: true,
      data,
      meta: {
        generated_at: new Date().toISOString(),
        ...meta,
      },
    };
  }

  /**
   * Create error response
   */
  static error(code: string, message: string, details?: any): CliResponse<never> {
    return {
      success: false,
      error: {
        code,
        message,
        retryable: false,
        details,
      },
      meta: {
        generated_at: new Date().toISOString(),
      },
    };
  }
}
