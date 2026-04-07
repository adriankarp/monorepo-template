# Full-Stack TypeScript Monorepo Template

A production-ready monorepo template with **Express API**, **Next.js frontend**, and a **shared types package** — all wired together with strict TypeScript, linting, formatting, and git hooks out of the box.

## What's Included

### Monorepo Infrastructure
- **pnpm workspaces** — fast, disk-efficient package management
- **Parallel dev scripts** — run API and web simultaneously with `pnpm dev`
- **Shared TypeScript config** — strict base `tsconfig.base.json` extended by each package

### Code Quality
- **ESLint** — TypeScript-aware linting with Prettier integration
- **Prettier** — consistent formatting across the entire repo
- **Husky** — git hooks for pre-commit linting and commit message validation
- **lint-staged** — only lint/format files that are staged for commit
- **Commitlint** — enforce [Conventional Commits](https://www.conventionalcommits.org/) format

### `@myapp/api` — Express API
- **Express 5** with JSON body parsing
- **Zod** environment variable validation (`NODE_ENV`, `PORT`, `DATABASE_URL`)
- **Prisma** ORM with PostgreSQL (schema, migrations, client generation)
- **Modular route structure** — health check endpoint included as example
- **Vitest + Supertest** — integration test setup with a passing health check test

### `@myapp/web` — Next.js Frontend
- **Next.js 16** with Turbopack for fast dev server
- **Tailwind CSS v4** with PostCSS plugin
- **shadcn/ui** — pre-configured with Radix UI, CVA, and a Button component
- **Dark mode** support via CSS custom properties (oklch color space)
- **Inter font** loaded via `next/font/google`

### `@myapp/shared` — Shared Package
- **`Role` enum** (`USER`, `ADMIN`) — used across API and web
- **API response types** — `ApiResponse<T>`, `PaginatedResponse<T>`, `ApiError`
- **`PAGINATION_DEFAULTS`** — reusable pagination constants

## Project Structure

```
├── package.json                # Root — workspace scripts, devDependencies
├── pnpm-workspace.yaml         # Workspace package definitions
├── tsconfig.base.json          # Shared TypeScript config
├── eslint.config.mjs           # Root ESLint config
├── .prettierrc                 # Prettier config
├── .editorconfig               # Editor config
├── commitlint.config.mjs       # Commit message rules
├── .husky/
│   ├── pre-commit              # Runs lint-staged
│   └── commit-msg              # Runs commitlint
│
├── packages/
│   ├── api/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── vitest.config.ts
│   │   ├── .env.example
│   │   ├── prisma/
│   │   │   └── schema.prisma   # User model + Role enum
│   │   ├── src/
│   │   │   ├── server.ts       # Entry point
│   │   │   ├── app.ts          # Express app setup
│   │   │   ├── config/
│   │   │   │   ├── env.ts      # Zod env validation
│   │   │   │   └── prisma.ts   # Prisma client
│   │   │   ├── routes/
│   │   │   │   └── index.ts    # Route registry
│   │   │   └── modules/
│   │   │       └── health/     # Example module
│   │   └── tests/
│   │       ├── helpers/setup.ts
│   │       └── integration/health.test.ts
│   │
│   ├── shared/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── src/
│   │       ├── index.ts        # Public API barrel
│   │       ├── types/
│   │       │   ├── enums.ts
│   │       │   └── api-responses.ts
│   │       └── constants/
│   │           └── index.ts
│   │
│   └── web/
│       ├── package.json
│       ├── tsconfig.json
│       ├── next.config.ts
│       ├── postcss.config.mjs
│       ├── components.json     # shadcn config
│       ├── eslint.config.mjs
│       └── src/
│           ├── app/
│           │   ├── layout.tsx
│           │   ├── page.tsx
│           │   └── globals.css
│           ├── components/ui/  # shadcn components
│           └── lib/utils.ts    # cn() helper
```

## Getting Started

### Prerequisites

- **Node.js** >= 24
- **pnpm** >= 10
- **PostgreSQL** (local or hosted)

### Setup

```bash
# 1. Clone and rename
git clone <this-repo> my-project
cd my-project

# 2. Rename packages (find and replace across the repo)
#    @myapp/api   → @yourapp/api
#    @myapp/web   → @yourapp/web
#    @myapp/shared → @yourapp/shared
#    "myapp" in root package.json → "yourapp"

# 3. Install dependencies
pnpm install

# 4. Set up the database
cp packages/api/.env.example packages/api/.env
# Edit .env with your DATABASE_URL
pnpm db:migrate

# 5. Start developing
pnpm dev
```

This runs the API on `http://localhost:3001` and the web app on `http://localhost:3000` in parallel.

### Verify Everything Works

```bash
# Run API tests
pnpm test:api

# Check the health endpoint
curl http://localhost:3001/api/v1/health

# Lint the codebase
pnpm lint

# Check formatting
pnpm format:check
```

## Available Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start API and web in parallel |
| `pnpm dev:api` | Start only the API (with nodemon) |
| `pnpm dev:web` | Start only the web app (with Turbopack) |
| `pnpm build:web` | Production build the web app |
| `pnpm lint` | Lint all packages |
| `pnpm lint:web` | Lint web package (Next.js rules) |
| `pnpm format` | Format all files with Prettier |
| `pnpm format:check` | Check formatting without writing |
| `pnpm test:api` | Run API tests with Vitest |
| `pnpm db:migrate` | Run Prisma migrations |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed the database |

## Architecture Decisions

| Decision | Rationale |
|---|---|
| **pnpm workspaces** | Faster installs and stricter dependency resolution than npm/yarn. Native workspace protocol (`workspace:*`) for internal packages. |
| **Shared package as source** | `@myapp/shared` exports raw `.ts` files (`"main": "src/index.ts"`). No build step needed — bundlers and tsx consume it directly. |
| **Zod for env validation** | Fail fast on startup if required environment variables are missing or invalid. Type-safe `env` object throughout the API. |
| **Express 5** | Stable async error handling, modern routing. Lightweight and unopinionated. |
| **Modular route structure** | Each feature lives in `modules/<name>/` with its own routes, keeping the router flat and the codebase organized as it grows. |
| **Prisma** | Type-safe database access with auto-generated client. Schema-as-code with migration support. |
| **Next.js + Turbopack** | Fast refresh, RSC support, file-based routing. Turbopack for near-instant dev server startup. |
| **Tailwind v4 + shadcn/ui** | Utility-first CSS with pre-built, customizable components. No CSS-in-JS runtime cost. |
| **Vitest + Supertest** | Fast test runner compatible with the TypeScript toolchain. Supertest for real HTTP integration tests against the Express app. |
| **Conventional Commits** | Consistent commit history. Enables automated changelogs and semantic versioning if needed later. |

## Customizing the Template

### Adding a new API module

```bash
mkdir -p packages/api/src/modules/users
```

Create `users.routes.ts`, then register it in [routes/index.ts](packages/api/src/routes/index.ts):

```typescript
import usersRouter from '../modules/users/users.routes.js';
router.use('/users', usersRouter);
```

### Adding a shared type or enum

Add it to the appropriate file in `packages/shared/src/types/`, then re-export from [index.ts](packages/shared/src/index.ts).

### Adding a shadcn component

```bash
cd packages/web
pnpm dlx shadcn@latest add card
```

## License

MIT
