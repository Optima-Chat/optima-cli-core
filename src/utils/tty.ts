/**
 * TTY detection utilities
 * Determines whether CLI is running in terminal or AI mode
 */

export class TTYDetector {
  /**
   * Check if stdout is a TTY
   */
  static isTTY(): boolean {
    return process.stdout.isTTY === true;
  }

  /**
   * Check if running in AI mode (Claude Code, CI, etc.)
   */
  static isAIMode(): boolean {
    return (
      !this.isTTY() ||
      process.env.OPTIMA_AI_MODE === 'true' ||
      process.env.CI === 'true' ||
      !!process.env.CLAUDE_CODE ||
      !!process.env.GITHUB_ACTIONS
    );
  }

  /**
   * Check if interactive mode should be used
   */
  static shouldUseInteractive(): boolean {
    if (process.env.OPTIMA_INTERACTIVE === 'true') {
      return true;
    }
    if (process.env.OPTIMA_INTERACTIVE === 'false') {
      return false;
    }
    return this.isTTY() && !this.isAIMode();
  }

  /**
   * Check if colors should be enabled
   */
  static shouldUseColors(): boolean {
    if (process.env.NO_COLOR === '1' || process.env.NO_COLOR === 'true') {
      return false;
    }
    if (process.env.FORCE_COLOR === '1' || process.env.FORCE_COLOR === 'true') {
      return true;
    }
    return this.isTTY();
  }

  /**
   * Get default output format based on environment
   */
  static getDefaultOutputFormat(): 'json' | 'pretty' {
    if (process.env.OPTIMA_OUTPUT_FORMAT === 'pretty') {
      return 'pretty';
    }
    if (process.env.OPTIMA_OUTPUT_FORMAT === 'json') {
      return 'json';
    }
    // AI mode defaults to JSON
    return this.isAIMode() ? 'json' : 'pretty';
  }
}
