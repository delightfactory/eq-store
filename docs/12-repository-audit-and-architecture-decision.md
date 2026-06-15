# 12 - Repository Audit and Architecture Decision

## Decision status
**Superseded in hosting detail by ADR-17; otherwise proposed for Gate 1 Fix Pack approval.**

No application code, page, component, Supabase migration, or business data was created during this audit.

## Audit date
15 June 2026, Africa/Cairo.

## Executive summary
The repository is not an initialized application. It is currently a documentation and project-direction pack only.

There is no legacy frontend or backend to preserve, migrate, or refactor. The implementation must therefore start with a controlled production foundation rather than patching an existing application.

The recommended architecture is:
- React + TypeScript strict.
- React Router Framework Mode on Vite.
- runtime SSR for public commerce routes, with selective pre-rendering only for genuinely static routes.
- client-heavy authenticated admin routes within the same application and deployment.
- Tailwind CSS through the official Vite plugin.
- Supabase Auth, Postgres, Storage, RLS and Edge/Database Functions where trust boundaries require them.
- route loaders/actions for route-critical data and mutations.
- TanStack Query only for long-lived client server-state that benefits from caching, background refresh, pagination, or optimistic workflows.
- Zod schemas shared at trusted validation boundaries, with React Hook Form only for complex interactive forms.
- domain-oriented feature modules with UI, domain rules, data adapters and server-only operations separated.

## Repository findings

### Existing directories
- `docs/`: product and engineering operating specifications.
- `skills/`: local review and architecture skills.

### Existing root files
- `AGENTS.md`.
- `README_HOW_TO_USE.md`.
- EQ research brief.

### Application files that do not exist
- `package.json`.
- package-manager lockfile.
- `src/` or React Router `app/`.
- `public/`.
- Vite configuration.
- React Router configuration.
- TypeScript configuration.
- Tailwind configuration or stylesheet.
- ESLint configuration.
- test configuration.
- environment example files.
- Supabase directory, config, generated types or migrations.
- UI components, themes, layouts or routes.
- auth, data-access, query or form infrastructure.
- Git repository metadata and `.gitignore`.

### Local tool availability
- Node.js `v24.16.0`.
- npm `11.13.0`.
- pnpm `11.6.0`.
- Git `2.54.0`.

The tools are available, but no version is pinned by the repository.

### Research brief issue
`EQ_Store_Ecommerce_Research_Brief_Tech_Edge.doxs` has a nonstandard extension but an OOXML ZIP header. It should be treated as a DOCX-compatible binary. Renaming or repairing it is outside this gate.

## Readiness assessment

### Is the project initialized?
No.

### Does it require setup from scratch?
Yes. It requires a production scaffold, not a demo scaffold.

### Existing dependency conflicts
None, because no dependencies are installed or declared.

### Legacy structure requiring modification
None.

### Missing prerequisites before feature implementation
- approved architecture decision.
- approved ADR-17 implementation details and version pinning for the selected Vercel runtime/preset.
- Git initialization and ignore policy.
- pinned Node and package-manager versions.
- application scaffold and quality scripts.
- environment contract.
- Supabase local/project linking strategy.
- testing and CI baseline.
- design-system foundation.

## Architecture decisions

### ADR-01: Application form
**Decision:** one modular React application, with separate public, account and admin route trees.

Suggested route groups:
- public commerce and content.
- customer authentication and account.
- `/admin/*` staff workspace.

Public and admin areas receive separate layouts, guards, navigation and route bundles. They share domain types, validation, design tokens and Supabase infrastructure.

**Reason:** two applications or a monorepo would add deployment, type-sharing, auth and design-system overhead before there is evidence that independent release cycles are needed.

### ADR-02: Routing and rendering
**Decision:** React Router Framework Mode with `ssr: true`.

Rendering policy:
- runtime SSR for Home, Categories, Product Details, Solutions, Case Studies and other indexable commerce routes.
- selective pre-rendering for stable routes such as legal or static informational pages.
- authenticated account and admin routes remain dynamic and client-interactive; they do not need indexing.
- route modules own URL parsing, metadata, initial data, pending behavior and route-level error boundaries.

**Reason:** the repository is greenfield, public catalog SEO matters, and Framework Mode provides typed route modules, code splitting and SPA/SSR/static strategies while remaining Vite-based.

**Resolved by ADR-17:** Vercel, Node.js runtime and the official `@vercel/react-router` preset with `ssr: true`.

### ADR-03: Folder and module structure
Recommended structure:

```text
app/
  routes/
  features/
    catalog/
    commerce/
    quotes/
    flooring/
    b2b/
    content/
    identity/
    admin/
      catalog/
      commerce/
      quotes/
      b2b/
      content/
      configuration/
      identity/
  components/
    ui/
    layout/
    feedback/
  domain/
    configuration/
    permissions/
    shared/
  data/
    repositories/
    mappers/
    queries/
  server/
    auth/
    supabase/
    operations/
    integrations/
  lib/
    env/
    errors/
    query/
    validation/
    observability/
  styles/
  root.tsx
  routes.ts
supabase/
  config.toml
  migrations/
  seed.sql
  tests/
public/
tests/
  e2e/
```

Rules:
- routes compose features; they do not contain core business rules.
- reusable visual primitives live in `components/ui`.
- feature-specific components stay inside their feature.
- domain modules are framework-independent where practical.
- `.server.ts` modules or the `server/` boundary contain secret-bearing or trusted operations.
- no global `utils.ts` dumping ground.

### ADR-04: Domain structure
Use pragmatic domain modules, not ceremony-heavy enterprise DDD.

Each domain may contain:
- types and value objects.
- Zod input/configuration schemas.
- pure eligibility and transition functions.
- application use cases.
- repository interfaces where substitution or testing justifies them.
- Supabase adapters and mappers.
- UI components specific to the domain.

Critical domains:
- catalog and publishing.
- selling capabilities.
- pricing and order totals.
- cart and orders.
- quote requests and quotes.
- flooring calculations.
- B2B applications and organizations.
- identity, roles and permissions.
- content and site configuration.

### ADR-05: Component architecture
Three levels:
- primitives: button, input, dialog, table building blocks and accessibility behavior.
- compositions: product card, price presentation, quote step, status timeline and admin filters.
- feature screens: route-level compositions using domain capabilities.

Components receive resolved capabilities and typed view models. They must not calculate whether a product may be purchased, quoted, shipped or installed.

Avoid:
- one giant shared component directory.
- page-specific duplication.
- business-aware primitive components.
- copying an entire generic ecommerce template or UI kit.

### ADR-06: Data access
Use Supabase through explicit adapters rather than scattered `.from(...)` calls inside components.

Read flow:
1. route loader or query function requests a use case;
2. application/domain service resolves required policy;
3. repository adapter reads Supabase;
4. mapper returns a stable domain/view model;
5. UI renders the model.

Mutation flow:
1. validate untrusted input;
2. authenticate and authorize;
3. reload trusted records and configuration;
4. execute database function, transaction, route action or Edge Function;
5. return typed success/error;
6. invalidate or revalidate affected data.

Direct browser Supabase access is acceptable only for operations explicitly protected by RLS and not requiring a secret or multi-record trusted transaction.

### ADR-07: Business rules
Business rules live in pure domain functions and trusted operations.

Examples:
- resolve selling capabilities.
- validate status transition.
- determine price visibility.
- calculate flooring quantity.
- determine shipping/manual-review requirement.
- calculate trusted order totals.

The same rule must not be independently reimplemented in cards, product pages, checkout and admin.

### ADR-08: Configuration
Use typed, domain-specific tables and constraints:
- selling-mode policies.
- price visibility.
- checkout/RFQ capability.
- shipping zones and rules.
- installation modes and service areas.
- flooring presets and formula versions.
- statuses and allowed transitions.
- contact methods.
- feature flags.

Configuration is validated, audited and resolved through one capability/policy layer. Transactions store resolved snapshots where later configuration changes must not rewrite history.

Avoid a universal unvalidated JSON settings table. JSONB may hold genuinely extensible details, but core filtering, authorization and commercial behavior require typed columns and constraints.

### ADR-09: Supabase integration
- use the current publishable key in browser-safe clients.
- keep secret/service credentials server-only.
- create a request-scoped server client for SSR and a browser client for client-only features.
- use cookie-based Supabase SSR session handling.
- make RLS authoritative for row access.
- use RBAC capabilities backed by protected tables/app metadata, never user-editable metadata.
- generate database TypeScript types after schema migrations.
- use private Storage for RFQ, project and B2B files with signed URLs.
- use database functions for atomic data-centric operations.
- use Edge Functions for secret-bearing third-party integrations, verified webhooks, document generation or workflows that do not belong inside Postgres.

### ADR-10: Public/admin separation
Use one codebase with:
- separate route layouts.
- separate navigation.
- lazy route bundles.
- staff authorization at loader/action and database levels.
- dedicated admin compositions and density rules.
- no reliance on hidden links as authorization.

Admin screens may share primitives and domain types with public screens, but must not share page composition or assume public caching behavior.

### ADR-11: Authentication
- guest browsing, cart and checkout remain possible where business policy permits.
- customer auth supports account history and B2B membership.
- staff auth gates `/admin/*`.
- server loaders/actions validate the current user for protected routes.
- RLS remains the final data boundary.
- role/capability changes require session freshness handling.
- MFA for privileged staff is a production-readiness requirement when supported by the approved auth policy.

### ADR-12: State and query management
- URL search parameters are the source of truth for shareable catalog search, filters, sorting and pagination.
- React local state handles ephemeral UI state.
- route loaders handle route-critical initial data.
- TanStack Query handles reusable client-side server state, admin grids, background refresh, optimistic mutations and pagination when these provide clear value.
- do not copy server state into a global client store.
- do not add Redux/Zustand by default. Introduce a client store only for a demonstrated cross-route client-only workflow.

### ADR-13: Forms and validation
- Zod is the canonical TypeScript validation schema layer.
- trusted boundaries always validate again on the server/database side.
- use React Router forms/actions for conventional submissions and progressive enhancement.
- use React Hook Form with Zod for complex multi-step or highly interactive forms such as RFQ, flooring and dense admin editors.
- preserve input and map server validation errors to fields.
- keep database constraints as the final integrity layer.

### ADR-14: Error and state handling
- root and route-level error boundaries.
- typed domain/application errors mapped to safe user messages.
- correlation/request IDs for unexpected server errors.
- centralized reporting without sensitive payloads.
- retry only transient idempotent work.
- each data surface defines initial loading, background refreshing, empty, validation, recoverable error, fatal error, permission denied, conflict and success states.
- loaders may provide route skeletons/pending UI; TanStack Query distinguishes initial pending from background fetching.

### ADR-15: RTL, theme and design system
- document direction is Arabic RTL by default.
- use CSS logical properties and direction-safe icons.
- set design tokens through CSS custom properties consumed by Tailwind.
- use Tailwind's Vite plugin rather than legacy PostCSS configuration unless a later tool requires PostCSS.
- support light theme first; dark mode is not a production requirement unless approved.
- prepare typography and content fields for later English/LTR without duplicating components.
- use accessible headless primitives selectively, but own the EQ visual composition.
- Storybook is deferred unless component volume or team workflow proves it valuable; visual test routes or equivalent controlled examples can cover the first foundation.

### ADR-16: Tooling and quality
Proposed baseline:
- pnpm with a pinned `packageManager` field.
- Node version pinned to the production runtime; local Node 24 is available.
- TypeScript strict with `noUncheckedIndexedAccess` and related safety options where compatible.
- ESLint plus formatting policy.
- Vitest and Testing Library.
- Playwright for critical end-to-end flows.
- Supabase database/RLS tests.
- CI for install, lint, typecheck, unit tests, database tests, build and E2E smoke checks.

Exact dependency versions must be selected and locked during the approved foundation phase, using current official compatibility.

### ADR-17: Hosting and SSR adapter
See `docs/adr/ADR-17-hosting-and-ssr-adapter.md`.

## Rejected alternatives

### Plain Vite SPA with `BrowserRouter`
Rejected as the primary architecture because public catalog and product pages need stronger SEO, metadata and initial rendering than a client-only shell provides.

### React Router Data Mode only
Viable, but rejected for greenfield because Framework Mode supplies typed route modules, code splitting and rendering strategies without leaving the required Vite/React stack.

### Static-only pre-rendering for every product
Rejected because catalog data changes through Admin and dynamic product paths would become stale or require a full rebuild/webhook strategy for every content update.

### Two separate public/admin applications
Rejected for the foundation because it duplicates auth, types, validation, design primitives and deployment work. Revisit only if teams or release lifecycles truly diverge.

### Monorepo from day one
Rejected because there is currently one application and no independent package/service boundary that justifies workspace overhead.

### Generic global state store
Rejected because most state belongs in URLs, route data, TanStack Query, forms or local component state.

### Direct Supabase calls from all components
Rejected because it couples UI to schema, duplicates query and error behavior, and makes business rules hard to test.

### One universal JSON configuration table
Rejected because it weakens validation, querying, migration safety and auditability for core commerce rules.

### Edge Functions for every server operation
Rejected because database-centric atomic work belongs in Postgres functions/transactions; Edge Functions are reserved for external or secret-bearing workflows.

## Risks
- exact Vercel compute region remains pending until the Supabase project region is selected.
- no Supabase project or local config currently exists.
- no Git repository means there is no baseline history or review workflow.
- EQ operational data is unavailable; defaults require visible assumption tracking.
- Framework Mode, SSR auth and TanStack Query can duplicate data ownership if boundaries are ignored.
- configuration flexibility can become over-engineering without typed domain limits.
- Arabic typography, product imagery and actual content quality remain external launch risks.
- the research brief extension is malformed and may confuse tooling.
- Node/package versions are not pinned.

## Final recommendation
Approve the Gate 1 Fix Pack and start with the narrowly scoped **Foundation scaffold** in `docs/07-execution-roadmap.md`.

That phase should initialize version control and the React Router Framework Mode application, pin tooling, establish strict TypeScript and Tailwind tokens, define route/layout boundaries, add validation/error/query/auth infrastructure, and create test/CI scaffolding.

It must not build commercial pages or create business schema migrations. Supabase schema work begins only after the ERD, RLS matrix and migration execution plan are separately approved.

## Primary references
- Vite Getting Started: https://vite.dev/guide/
- React Router modes: https://reactrouter.com/start/modes
- React Router rendering: https://reactrouter.com/start/framework/rendering
- React Router pre-rendering: https://reactrouter.com/how-to/pre-rendering
- Tailwind with Vite: https://tailwindcss.com/docs/installation/using-vite
- Supabase React quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/reactjs
- Supabase SSR Auth: https://supabase.com/docs/guides/auth/server-side
- TanStack Query: https://tanstack.com/query/latest/docs/framework/react/overview
- Zod: https://zod.dev/
