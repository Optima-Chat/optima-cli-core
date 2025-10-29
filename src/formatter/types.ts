/**
 * Output formatting module types
 */

export type OutputFormat = 'json' | 'pretty' | 'csv' | 'chart';

export interface FormatterOptions {
  /** Output format */
  format?: OutputFormat;
  /** Enable colors (auto-detected based on TTY) */
  colors?: boolean;
  /** Pretty print JSON */
  prettyJSON?: boolean;
}

export interface CliResponse<T = any> {
  /** Success status */
  success: boolean;
  /** Response data (when successful) */
  data?: T;
  /** Error information (when failed) */
  error?: ErrorResponse['error'];
  /** Metadata */
  meta?: ResponseMeta;
}

export interface ErrorResponse {
  /** Success status (always false) */
  success: false;
  /** Error details */
  error: {
    /** Error code (machine-readable) */
    code: string;
    /** Error message (human-readable) */
    message: string;
    /** Whether the operation can be retried */
    retryable: boolean;
    /** Suggestion for fixing the error */
    suggestion?: string;
    /** Additional error details */
    details?: any;
  };
  /** Metadata */
  meta?: ResponseMeta;
}

export interface ResponseMeta {
  /** Timestamp when response was generated */
  generated_at?: string;
  /** Command that was executed */
  command?: string;
  /** CLI version */
  version?: string;
  /** Response time in milliseconds */
  response_time_ms?: number;
  /** Whether result was from cache */
  cache_hit?: boolean;
  /** Cache TTL in seconds */
  cache_ttl_seconds?: number;
}

export interface TableColumn {
  /** Column header */
  header: string;
  /** Column key in data */
  key: string;
  /** Column alignment */
  align?: 'left' | 'center' | 'right';
  /** Column width */
  width?: number;
}

export interface TableOptions {
  /** Table columns */
  columns: TableColumn[];
  /** Enable colors */
  colors?: boolean;
  /** Border style */
  borderStyle?: 'single' | 'double' | 'rounded';
}

export interface ChartOptions {
  /** Chart title */
  title?: string;
  /** Y-axis label */
  yLabel?: string;
  /** X-axis label */
  xLabel?: string;
  /** Chart height in lines */
  height?: number;
  /** Enable colors */
  colors?: boolean;
}

export interface PaginationInfo {
  /** Current page */
  page: number;
  /** Items per page */
  limit: number;
  /** Total items */
  total: number;
  /** Total pages */
  total_pages: number;
  /** Has next page */
  has_next: boolean;
  /** Has previous page */
  has_prev: boolean;
}
