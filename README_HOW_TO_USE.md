# EQ Store - Production Foundation

This project is the core ecommerce, RFQ, project commerce, and B2B procurement platform for EQ Store.

## Current Phase: Foundation Scaffold - Under Review

The project has completed the **Foundation Scaffold Final Fix Pass** and is currently undergoing client and QA architectural review. 

The code is strictly decoupled from business rules, features no temporary mock database tables or screens, and runs on an enterprise-grade environment setup.

### Project Stack & Pinning
- **Node.js**: `24.16.0` (Strictly enforced via `.node-version` and engines check)
- **Package Manager**: `pnpm@11.6.0` (Enforced via `packageManager` and `.npmrc`)
- **Framework**: React Router v7 Framework Mode (`ssr: true`, Vercel preset config)
- **CSS**: Tailwind CSS v4 configured with visual design tokens from `docs/17-design-tokens-and-visual-foundation.md`
- **Database client**: Request-scoped Supabase client utilizing `@supabase/ssr`

### Directory Layout
- `/app` - Frontend entrypoints, styles, and route handlers.
- `/app/components/ui/` - Pure UI Primitives (`Button`, `Input`, `Card`, `Badge`, `Container`, `SectionHeader`, and feedback states).
- `/app/lib/` - Shared helpers, env validation, and custom `AppError` subclasses.
- `/app/server/` - Server-only modules (Supabase SSR client context, structured logger).
- `/supabase` - Database configuration skeleton (local Supabase setup).
- `/tests` - Vitest unit testing configurations and Playwright E2E smoke tests.

---

## Technical Validation Commands

To execute and verify the codebase locally, run the following scripts:

### 1. Code Quality & Linting
Checks formatting, React rules, and verifies server-side imports are never bundled in client routes:
```bash
pnpm lint
```

### 2. TypeScript compilation checks
Generates type bindings and compiles with strict flags including `noUncheckedIndexedAccess`:
```bash
pnpm typecheck
```

### 3. Unit & Integration Tests
Runs tests for the components, error boundaries, environment variables, logger, and server boundaries:
```bash
pnpm test
```

### 4. Production Build
Generates compiled production builds for Vercel SSR:
```bash
pnpm build
```

### 5. Client Secrets Scan
Scans client bundles for any inadvertent secret key leakage:
```bash
pnpm secret-audit
```

### 6. E2E Tests
Playwright boots the dev server and asserts that the secure `/health` SSR probe delivers an Arabic RTL document:
```bash
pnpm test:e2e
```
