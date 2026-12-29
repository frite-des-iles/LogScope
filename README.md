# LogScope

Universal log analysis and diagnostic tool.

## Architecture

This is a monorepo using npm workspaces, organized as follows:

- **apps/web** — Web interface (React + Vite)
- **apps/desktop** — Electron desktop application
- **packages/engine** — Independent analysis engine
- **packages/parsers** — Log parsers
- **packages/shared-types** — Shared type definitions
- **tests/** — Test files
- **docs/** — Documentation
- **.github/workflows/** — CI/CD

## Prerequisites

- Node.js >= 20

## Quickstart

```bash
# Install dependencies
npm install

# Type check
npm run typecheck

# Development (web)
npm run dev:web

# Development (desktop)
npm run dev:desktop

# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run typecheck` | Verify TypeScript across all workspaces |
| `npm run lint` | Run linter (configured when ready) |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright e2e tests |

## CI

This project uses GitHub Actions with workflow `.github/workflows/ci.yml`. The CI runs on every push to `main` and on pull requests, performing:
- Dependency installation
- TypeScript verification
- Linting
- Unit tests
- E2E tests

## License

AGPL-3.0