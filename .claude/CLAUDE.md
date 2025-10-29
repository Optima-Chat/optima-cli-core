# @optima-chat/cli-core - Claude Code Integration

> **Core library for Optima CLI suite - Development Guide for Claude Code**

## Project Overview

This is the foundational library that provides shared functionality for all Optima CLI tools:
- Authentication (OAuth 2.0)
- HTTP client with auto-authentication
- Output formatting (JSON, Pretty, CSV)
- Configuration management
- Utility functions

## Quick Commands

```bash
# Install dependencies
pnpm install

# Build the library
pnpm build

# Watch mode for development
pnpm dev

# Run tests
pnpm test

# Test with coverage
pnpm test:coverage

# Lint code
pnpm lint

# Format code
pnpm format
```

## Project Structure

```
optima-cli-core/
├── src/
│   ├── auth/              # Authentication module
│   │   ├── AuthManager.ts
│   │   ├── TokenRefresher.ts
│   │   └── types.ts
│   ├── api/               # HTTP client module
│   │   ├── BaseApiClient.ts
│   │   ├── RequestInterceptor.ts
│   │   └── types.ts
│   ├── formatter/         # Output formatting module
│   │   ├── OutputFormatter.ts
│   │   ├── TableFormatter.ts
│   │   ├── ChartFormatter.ts
│   │   └── types.ts
│   ├── config/            # Configuration management
│   │   ├── ConfigManager.ts
│   │   └── types.ts
│   ├── utils/             # Utility functions
│   │   ├── date.ts
│   │   ├── number.ts
│   │   ├── error.ts
│   │   ├── tty.ts
│   │   └── validator.ts
│   └── index.ts           # Main export
├── tests/                 # Jest tests
├── dist/                  # Build output (gitignored)
└── package.json
```

## Development Workflow

### 1. Implementing a New Module

When adding a new module (e.g., CacheManager):

1. Create the module file: `src/cache/CacheManager.ts`
2. Create types file: `src/cache/types.ts`
3. Create test file: `tests/cache/CacheManager.test.ts`
4. Export from `src/cache/index.ts`
5. Export from main `src/index.ts`
6. Update README.md with usage examples

### 2. Running Tests

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test -- CacheManager.test.ts

# Run tests with coverage
pnpm test:coverage

# Watch mode (auto-rerun on changes)
pnpm test:watch
```

### 3. Building

```bash
# Clean build
pnpm clean && pnpm build

# Build in watch mode (for development)
pnpm dev
```

### 4. Linking for Local Development

To test this library with other CLI projects locally:

```bash
# In optima-cli-core/
pnpm build
pnpm link

# In optima-merchant-cli/ (or other CLI)
pnpm link @optima-chat/cli-core
```

## Key Design Principles

### 1. AI-Friendly Design

All modules should support AI use cases:

- **JSON-first output**: Default to structured JSON responses
- **TTY detection**: Auto-detect if running in AI mode vs human terminal
- **Error handling**: Structured error responses with error codes
- **No interactive prompts in non-TTY**: Return errors instead

### 2. TypeScript ES Modules

**IMPORTANT**: Always use `.js` extension in imports (even for `.ts` files):

```typescript
// ✅ Correct
import { AuthManager } from './auth/AuthManager.js';

// ❌ Wrong
import { AuthManager } from './auth/AuthManager';
```

### 3. Testing

- Aim for >80% code coverage
- Test both success and error cases
- Mock external dependencies (axios, file system, etc.)
- Use descriptive test names

Example:

```typescript
describe('AuthManager', () => {
  it('should return true when valid token exists', async () => {
    // Test implementation
  });

  it('should refresh token when expired', async () => {
    // Test implementation
  });

  it('should throw error when refresh fails', async () => {
    // Test implementation
  });
});
```

## Important Files

### src/index.ts

Main export file. All public APIs must be exported here:

```typescript
// Authentication
export { AuthManager } from './auth/AuthManager.js';
export type { AuthOptions, TokenInfo } from './auth/types.js';

// HTTP Client
export { BaseApiClient } from './api/BaseApiClient.js';
export type { ApiClientOptions } from './api/types.js';

// ... etc
```

### package.json

Key settings:

```json
{
  "type": "module",        // ES Modules
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  }
}
```

## Common Tasks

### Add a new dependency

```bash
# Production dependency
pnpm add <package-name>

# Dev dependency
pnpm add -D <package-name>
```

### Update TypeScript types

After adding a new module or changing types:

```bash
pnpm build
```

This regenerates `dist/**/*.d.ts` files.

### Debug TypeScript compilation issues

```bash
# See detailed compilation output
pnpm build --verbose

# Check for type errors without emitting
tsc --noEmit
```

## Module Implementation Guidelines

### AuthManager

- **Purpose**: OAuth 2.0 authentication and token management
- **Key features**:
  - Device Flow for CLI authentication
  - Auto token refresh (5 minutes before expiry)
  - Config file encryption
  - Support for environment variable override (`OPTIMA_TOKEN`)

### BaseApiClient

- **Purpose**: HTTP client with automatic authentication
- **Key features**:
  - Auto-inject authentication header
  - Auto-refresh token on 401
  - Retry logic with exponential backoff
  - Request/response logging (debug mode)

### OutputFormatter

- **Purpose**: Format data for different output modes
- **Modes**:
  - `json` (default): Structured JSON for AI
  - `pretty`: Human-readable tables with colors
  - `csv`: CSV export for Excel
  - `chart`: ASCII charts for trends

### ConfigManager

- **Purpose**: Encrypted configuration storage
- **Key features**:
  - Encryption at rest (using `conf` library)
  - Support for multiple config files
  - Environment variable fallback
  - Config migration support

## Environment Variables

Supported environment variables:

```bash
# Authentication token (highest priority)
OPTIMA_TOKEN=<token>

# API endpoints
OPTIMA_API_URL=https://api.optima.shop
OPTIMA_AUTH_URL=https://auth.optima.shop

# AI mode
OPTIMA_AI_MODE=true

# Debug logging
DEBUG=optima:*
```

## Debugging

### Enable debug logs

```bash
DEBUG=optima:* pnpm test
```

### Debug in VS Code

Add to `.vscode/launch.json`:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Jest Tests",
  "program": "${workspaceFolder}/node_modules/.bin/jest",
  "args": ["--runInBand"],
  "console": "integratedTerminal",
  "env": {
    "NODE_OPTIONS": "--experimental-vm-modules"
  }
}
```

## Publishing

```bash
# Update version
pnpm version patch  # 0.1.0 -> 0.1.1
pnpm version minor  # 0.1.0 -> 0.2.0
pnpm version major  # 0.1.0 -> 1.0.0

# Build and publish
pnpm build
pnpm publish --access public

# Push tag to GitHub
git push origin --tags
```

## Dependencies

### Production

- `axios` - HTTP client
- `conf` - Encrypted config storage
- `chalk` - Terminal colors
- `cli-table3` - Table rendering
- `asciichart` - ASCII charts
- `date-fns` - Date utilities
- `numeral` - Number formatting

### Development

- `typescript` - Type checking
- `jest` + `ts-jest` - Testing
- `eslint` + `prettier` - Code quality

## Related Documentation

- [Architecture](https://github.com/Optima-Chat/optima-cli-docs/blob/main/ARCHITECTURE.md)
- [AI-Friendly Design Guide](../../../CLAUDE.md)
- [Contributing Guide](https://github.com/Optima-Chat/optima-cli-docs/blob/main/dev/contributing.md)

## Support

- [GitHub Issues](https://github.com/Optima-Chat/optima-cli-core/issues)
- [Discussions](https://github.com/Optima-Chat/optima-cli-core/discussions)

---

**Last Updated**: 2025-10-29
