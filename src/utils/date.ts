/**
 * Date utility functions
 */

import { format as formatDate, formatDistanceToNow, parseISO, isValid } from 'date-fns';

/**
 * Format a date to string
 */
export function format(date: Date | string | number, pattern: string = 'yyyy-MM-dd'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return formatDate(dateObj, pattern);
}

/**
 * Format date as ISO 8601 string
 */
export function toISO(date: Date | string | number): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return dateObj.toISOString();
}

/**
 * Format relative time (e.g., "2 days ago")
 */
export function formatRelative(date: Date | string | number): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return formatDistanceToNow(dateObj, { addSuffix: true });
}

/**
 * Get current date formatted
 */
export function now(pattern: string = 'yyyy-MM-dd'): string {
  return formatDate(new Date(), pattern);
}

/**
 * Get current month in YYYY-MM format
 */
export function currentMonth(): string {
  return formatDate(new Date(), 'yyyy-MM');
}

/**
 * Get current year
 */
export function currentYear(): number {
  return new Date().getFullYear();
}

/**
 * Parse date string (ISO 8601)
 */
export function parse(dateString: string): Date {
  return parseISO(dateString);
}

/**
 * Validate date string
 */
export function isValidDate(date: any): boolean {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return isValid(dateObj);
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date | string | number): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return dateObj.getTime() < Date.now();
}

/**
 * Check if date is in the future
 */
export function isFuture(date: Date | string | number): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return dateObj.getTime() > Date.now();
}
