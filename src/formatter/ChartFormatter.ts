/**
 * Chart formatter
 * Creates ASCII charts using asciichart
 */

import asciichart from 'asciichart';
import chalk from 'chalk';
import type { ChartOptions } from './types.js';

export class ChartFormatter {
  /**
   * Format data as line chart
   */
  static formatLineChart(data: number[], options?: ChartOptions): string {
    const colors = options?.colors ?? true;
    const height = options?.height || 10;

    const config: asciichart.Config = {
      height,
      colors: colors ? [asciichart.blue] : [asciichart.default],
    };

    const chart = asciichart.plot(data, config);

    // Add title if provided
    if (options?.title) {
      const title = colors ? chalk.bold(options.title) : options.title;
      return `${title}\n\n${chart}`;
    }

    return chart;
  }

  /**
   * Format multiple series as line chart
   */
  static formatMultiLineChart(series: number[][], options?: ChartOptions): string {
    const colors = options?.colors ?? true;
    const height = options?.height || 10;

    const config: asciichart.Config = {
      height,
      colors: colors
        ? [asciichart.blue, asciichart.green, asciichart.red, asciichart.yellow]
        : Array(series.length).fill(asciichart.default),
    };

    const chart = asciichart.plot(series, config);

    // Add title if provided
    if (options?.title) {
      const title = colors ? chalk.bold(options.title) : options.title;
      return `${title}\n\n${chart}`;
    }

    return chart;
  }

  /**
   * Format data as bar chart (simple ASCII bars)
   */
  static formatBarChart(
    data: Array<{ label: string; value: number }>,
    options?: ChartOptions
  ): string {
    const colors = options?.colors ?? true;
    const maxValue = Math.max(...data.map((d) => d.value));
    const maxBarLength = 50;

    const lines: string[] = [];

    // Add title
    if (options?.title) {
      const title = colors ? chalk.bold(options?.title) : options.title;
      lines.push(title);
      lines.push('');
    }

    // Create bars
    for (const item of data) {
      const barLength = Math.round((item.value / maxValue) * maxBarLength);
      const bar = '█'.repeat(barLength);
      const coloredBar = colors ? chalk.blue(bar) : bar;
      const label = item.label.padEnd(20);
      const value = colors ? chalk.yellow(String(item.value)) : String(item.value);

      lines.push(`${label} ${coloredBar} ${value}`);
    }

    return lines.join('\n');
  }
}
