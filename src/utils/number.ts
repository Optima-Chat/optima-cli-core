/**
 * Number utility functions
 */

import numeral from 'numeral';

/**
 * Format number as currency
 */
export function formatCurrency(value: number, currency: string = 'USD'): string {
  const formatted = numeral(value).format('0,0.00');

  const symbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CNY: '¥',
  };

  const symbol = symbols[currency] || currency;
  return `${symbol}${formatted}`;
}

/**
 * Format number as percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  const percentage = value * 100;
  return numeral(percentage).format(`0,0.${'0'.repeat(decimals)}`) + '%';
}

/**
 * Format large numbers with abbreviations (K, M, B)
 */
export function formatAbbreviated(value: number): string {
  return numeral(value).format('0.0a').toUpperCase();
}

/**
 * Format number with thousands separator
 */
export function formatNumber(value: number, decimals: number = 0): string {
  const format = decimals > 0 ? `0,0.${'0'.repeat(decimals)}` : '0,0';
  return numeral(value).format(format);
}

/**
 * Calculate percentage change
 */
export function percentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0;
  return ((newValue - oldValue) / Math.abs(oldValue)) * 100;
}

/**
 * Format percentage change with +/- sign
 */
export function formatPercentageChange(oldValue: number, newValue: number): string {
  const change = percentageChange(oldValue, newValue);
  const sign = change >= 0 ? '+' : '';
  return `${sign}${formatPercentage(change / 100)}`;
}

/**
 * Round to specified decimal places
 */
export function round(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Calculate average
 */
export function average(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
}

/**
 * Calculate sum
 */
export function sum(values: number[]): number {
  return values.reduce((acc, val) => acc + val, 0);
}

/**
 * Find minimum value
 */
export function min(values: number[]): number {
  return Math.min(...values);
}

/**
 * Find maximum value
 */
export function max(values: number[]): number {
  return Math.max(...values);
}
