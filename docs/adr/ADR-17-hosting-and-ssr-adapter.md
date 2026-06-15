# ADR-17 - Hosting and SSR Adapter

## Status
**Proposed for approval in Gate 1 Fix Pack**

## Context
The repository is greenfield: there is no application scaffold, package manifest, route configuration or deployment configuration. The approved stack is React, TypeScript, Vite, Tailwind and Supabase. Public catalog and product routes require SEO-friendly rendering, while account and Admin routes need secure cookie-based authentication and server actions.

React Router Framework Mode with `ssr: true` was selected in Gate 1, but hosting and the adapter were unresolved.

## Decision

### Hosting target
**Vercel**

### React Router integration
Use Vercel's official React Router framework preset:

```text
@vercel/react-router
vercelPreset()
```

The preset is added to `react-router.config.ts` during the approved scaffold.

### Runtime
Use **Vercel Functions on the Node.js runtime** for SSR loaders/actions.

Do not default the application to Edge Runtime. Node provides the lowest-friction compatibility for Supabase SSR, cookies, server libraries, document generation and future integrations. Edge may be evaluated later for isolated workloads only.

### Rendering
- `ssr: true`.
- runtime SSR for products, categories, solutions and other dynamic public pages.
- selective pre-rendering for stable legal/informational routes.
- Admin/account routes are dynamic and noindex.

### Region
Place Vercel server compute as close as practical to the selected Supabase database region. The exact region remains pending until the Supabase project region is known. Cross-region latency must be measured before production.

## Why Vercel
- official first-class React Router documentation and preset.
- framework-aware generation of Vercel Functions.
- SSR streaming support.
- preview deployments and promotion/rollback workflow.
- suitable environment separation for preview and production.
- minimal custom adapter code for a greenfield team.
- good fit for public SSR plus authenticated server actions.

There is no current repository constraint that blocks Vercel.

## Supabase SSR impact

### Clients
Create two explicit clients:
- browser client using Supabase URL and publishable key.
- request-scoped server client using `@supabase/ssr` and the incoming/outgoing cookie interface.

Do not share a singleton server client across requests.

### Cookies
- Auth sessions are stored in secure cookies, not browser localStorage.
- loaders and actions read request cookies and return any required `Set-Cookie` headers.
- server authorization must validate current identity/claims; it must not trust an unverified session payload.
- authenticated responses that set cookies must not be publicly cached.

`@supabase/ssr` is currently documented by Supabase as beta, so exact APIs must be verified and pinned at implementation time.

### Environment variables
Browser-safe:
- Supabase URL.
- Supabase publishable key.

Server-only:
- Supabase secret/service credentials, if a narrowly approved operation requires them.
- webhook and provider secrets.

No service-role/secret value may use a `VITE_*` name or be imported by client-reachable modules.

### Route loaders
- construct a request-scoped server client.
- use the caller's auth context and RLS.
- load route-critical public or protected data.
- forward cookie headers when session refresh occurs.
- set deliberate cache headers; user-specific responses are private/no-store.

### Route actions
- validate input with Zod.
- authenticate and authorize.
- re-read trusted records/configuration.
- call database functions or server-only adapters.
- return typed field/domain errors.
- forward cookie headers and never expose secret keys.

### Server-only modules
Use `.server.ts` modules or the approved server directory boundary. Client bundles must fail build/lint if they import server-only modules.

## Vercel caching rules
- public product/category responses may use explicit CDN caching only when they contain no personalized session data.
- authenticated loaders/actions use `private` or `no-store`.
- never cache a response carrying `Set-Cookie` for reuse across users.
- invalidation strategy for Admin content changes is defined during the vertical slice; correctness precedes aggressive caching.

## Rejected alternatives

### Cloudflare Workers/Pages
Rejected for Foundation because it introduces Edge runtime constraints and adapter/runtime differences without a demonstrated need. It remains a future option if global edge execution becomes a measured requirement.

### Fly.io or custom Node server
Rejected because it adds container, scaling and deployment operations that Vercel handles natively for this stack.

### Static-only Vercel deployment
Rejected because dynamic product data, auth, loaders/actions and SEO require runtime behavior.

### Plain Vite SPA on Vercel
Rejected because client-only product/category rendering weakens the chosen SEO and metadata strategy.

### Next.js
Rejected because the approved stack and prior architecture select React Router Framework Mode. Switching frameworks would discard the completed architecture work without a technical necessity.

## Consequences

### Positive
- scaffold and deployment model are now unblocked.
- SSR, cookies and route actions have a concrete runtime.
- no custom server adapter is required initially.
- preview environments become part of the delivery workflow.

### Negative
- platform dependency on Vercel's React Router integration.
- serverless/runtime limits and pricing require monitoring.
- Supabase database region and Vercel compute region must be aligned deliberately.
- `@supabase/ssr` beta changes require version pinning and tests.

## Implementation gate
No scaffold before this ADR is approved.

During scaffold:
1. verify current official Vercel React Router instructions.
2. pin compatible React Router, Vercel preset, Node and pnpm versions.
3. add a minimal SSR health route and cookie round-trip test.
4. deploy a preview before building the Product Details vertical slice.

## Official references
- Vercel React Router: https://vercel.com/docs/frameworks/frontend/react-router
- React Router rendering: https://reactrouter.com/start/framework/rendering
- Supabase SSR: https://supabase.com/docs/guides/auth/server-side
- Supabase SSR client: https://supabase.com/docs/guides/auth/server-side/creating-a-client

