# EQ Store Ecommerce & Operations Platform

EQ Store is a premium, production-grade ecommerce and B2B solution partner platform designed for professional automotive care, PPF, detailing, flooring, equipment, and center setup.

## Current Phase: Foundation Scaffold - Under Review

This project has completed the **Foundation Scaffold Final Fix Pass** and is currently undergoing client and QA architectural review. The foundation is production-grade, strictly decoupled from business rules, features no temporary mock database tables or pages, and will be ready for vertical slice feature development once approved.

### Technical Stack & Version Constraints
- **Node.js**: `24.16.0` (Enforced via `.node-version` and engines constraints)
- **Package Manager**: `pnpm@11.6.0` (Enforced via `packageManager` and `.npmrc`)
- **Framework**: React Router v7 (Framework Mode with `ssr: true` and official `@vercel/react-router` preset)
- **CSS**: Tailwind CSS v4 featuring full design tokens (colors, spacing, shadows, radius, and motion tokens)
- **Database Client**: Request-scoped Supabase client utilizing `@supabase/ssr` (fully propagating `setAll` headers)
- **Security Key**: Swapped legacy `SUPABASE_ANON_KEY` with modern `VITE_SUPABASE_PUBLISHABLE_KEY`

---

## Directory Architecture

```text
/
├── .node-version         # Pinned Node runtime version (24.16.0)
├── .npmrc                 # Enforces pnpm package manager constraint
├── package.json           # Explicit engines, scripts, and runtime dependencies
├── react-router.config.ts # React Router configuration (ssr: true, vercelPreset)
├── vite.config.ts         # Vite bundler configuration (Tailwind & tsconfig paths)
├── tsconfig.json          # Strict TS compilation with noUncheckedIndexedAccess
├── eslint.config.js       # ESLint configurations with client-server import boundaries
├── playwright.config.ts   # E2E test runner configuration
├── vitest.config.ts       # Unit test runner configuration
├── .env.example           # Example local environment variable declarations
├── app/
│   ├── app.css            # Stylesheet with self-hosted IBM Plex fonts & design tokens
│   ├── root.tsx           # Base HTML layout (ar, RTL, no-preconnect external scripts)
│   ├── routes.ts          # Application routing config
│   ├── components/ui/     # UI primitives: Button, Input, Card, Badge, Container, SectionHeader, and Feedback states
│   ├── lib/
│   │   ├── env.ts         # Strictly validated environment schema and leak protection
│   │   └── app-error.ts   # HTTP-mapped application error taxonomy
│   └── server/
│       ├── logger.server.ts   # Structured JSON logger (Server-only module)
│       └── supabase.server.ts # Server-side request-scoped Supabase client
├── public/
│   └── fonts/             # Self-hosted IBM Plex Sans Arabic & Latin font files
├── supabase/
│   └── config.toml        # Local Supabase container configurations
└── tests/
    └── e2e/               # Playwright E2E smoke tests
```

---

## Technical Validation Commands

To verify and test the foundation scaffold locally, use the following commands:

### 1. Code Quality & Linting
Runs ESLint across all TypeScript source files to check syntax and ensure client-side code never imports server-only modules:
```bash
pnpm lint
```

### 2. TypeScript Compilation Check
Invokes React Router typegen and executes type checking in strict mode:
```bash
pnpm typecheck
```

### 3. Unit Tests
Executes unit tests for environment verification and validation modules under simulated browser/server contexts:
```bash
pnpm test
```

### 4. Production Bundle Build
Compiles client assets and SSR bundles optimized for the Vercel Node.js runtime environment:
```bash
pnpm build
```

### 5. Playwright E2E Tests
Runs automated E2E tests verifying route response structures, RTL attributes, and liveness states:
```bash
pnpm test:e2e
```
