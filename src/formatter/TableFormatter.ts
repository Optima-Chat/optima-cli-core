/**
 * Table formatter
 * Creates pretty tables using cli-table3
 */

import Table from 'cli-table3';
import chalk from 'chalk';
import type { TableOptions } from './types.js';

export class TableFormatter {
  /**
   * Format array of objects as table
   */
  static format(data: any[], options?: Partial<TableOptions>): string {
    if (data.length === 0) {
      return options?.colors ? chalk.gray('(no data)') : '(no data)';
    }

    // Get columns from first object if not provided
    const columns = options?.columns || this.inferColumns(data);
    const colors = options?.colors ?? true;

    // Create table
    const table = new Table({
      head: columns.map((col) => (colors ? chalk.cyan.bold(col.header) : col.header)),
      style: {
        head: colors ? ['cyan'] : [],
        border: colors ? ['gray'] : [],
      },
      chars: this.getBorderChars(options?.borderStyle || 'single'),
    });

    // Add rows
    for (const row of data) {
      const cells = columns.map((col) => this.formatCell(row[col.key], colors));
      table.push(cells);
    }

    return table.toString();
  }

  /**
   * Infer columns from data
   */
  private static inferColumns(data: any[]): TableOptions['columns'] {
    const firstRow = data[0];
    if (!firstRow || typeof firstRow !== 'object') {
      return [];
    }

    return Object.keys(firstRow).map((key) => ({
      header: this.formatHeader(key),
      key,
      align: 'left',
    }));
  }

  /**
   * Format header (convert snake_case to Title Case)
   */
  private static formatHeader(key: string): string {
    return key
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Format table cell
   */
  private static formatCell(value: any, colors: boolean): string {
    if (value === null || value === undefined) {
      return colors ? chalk.gray('-') : '-';
    }

    if (typeof value === 'boolean') {
      const str = value ? '✓' : '✗';
      return colors ? (value ? chalk.green(str) : chalk.red(str)) : str;
    }

    if (typeof value === 'number') {
      return colors ? chalk.yellow(String(value)) : String(value);
    }

    if (typeof value === 'string') {
      // Truncate long strings
      const maxLength = 50;
      if (value.length > maxLength) {
        return value.substring(0, maxLength - 3) + '...';
      }
      return value;
    }

    if (Array.isArray(value)) {
      return colors ? chalk.gray(`[${value.length}]`) : `[${value.length}]`;
    }

    if (typeof value === 'object') {
      return colors ? chalk.gray('[object]') : '[object]';
    }

    return String(value);
  }

  /**
   * Get border characters for table
   */
  private static getBorderChars(style: 'single' | 'double' | 'rounded') {
    switch (style) {
      case 'double':
        return {
          top: '═',
          'top-mid': '╤',
          'top-left': '╔',
          'top-right': '╗',
          bottom: '═',
          'bottom-mid': '╧',
          'bottom-left': '╚',
          'bottom-right': '╝',
          left: '║',
          'left-mid': '╟',
          mid: '─',
          'mid-mid': '┼',
          right: '║',
          'right-mid': '╢',
          middle: '│',
        };
      case 'rounded':
        return {
          top: '─',
          'top-mid': '┬',
          'top-left': '╭',
          'top-right': '╮',
          bottom: '─',
          'bottom-mid': '┴',
          'bottom-left': '╰',
          'bottom-right': '╯',
          left: '│',
          'left-mid': '├',
          mid: '─',
          'mid-mid': '┼',
          right: '│',
          'right-mid': '┤',
          middle: '│',
        };
      default: // single
        return {
          top: '─',
          'top-mid': '┬',
          'top-left': '┌',
          'top-right': '┐',
          bottom: '─',
          'bottom-mid': '┴',
          'bottom-left': '└',
          'bottom-right': '┘',
          left: '│',
          'left-mid': '├',
          mid: '─',
          'mid-mid': '┼',
          right: '│',
          'right-mid': '┤',
          middle: '│',
        };
    }
  }
}
