# 18 - Rendering and Data Fetching Rules

## Core rule
Every data surface has one primary owner. Do not load the same record independently through a route loader and TanStack Query unless the loader deliberately seeds the query cache and a documented refresh requirement exists.

## Route loader
Use when data is:
- required to render the route.
- needed for SEO metadata or structured data.
- best fetched on the server with request cookies/auth.
- required before deciding 404, redirect or permission denied.
- naturally revalidated after navigation/action.

Loader owns the first render. Public product/category loaders use the Supabase server client and RLS-compatible read model.

Do not use a loader for rapidly changing grid state that needs background refresh, optimistic edits or continuous pagination after initial navigation.

## TanStack Query
Use when data:
- remains on screen while filters/pages change frequently.
- benefits from background refresh, polling, optimistic updates or cache invalidation.
- is reused across interactive Admin components.
- is client-only after the protected route shell has loaded.

Admin route loader should establish identity, permissions and stable page configuration. The grid itself may be owned by TanStack Query.

Do not duplicate route-critical public product data in `useQuery` merely because Query is installed.

## Route action
Use for:
- form submissions tied to a route.
- cart mutations.
- checkout/order submission.
- RFQ submission.
- B2B review/status transitions.
- server-side validation, auth and cookie mutation.

Actions call application use cases and trusted operations. They return typed field/domain errors and trigger route revalidation or query invalidation.

## Supabase Realtime
Use only when:
- updates must appear within seconds without user refresh.
- event volume is bounded.
- RLS and channel authorization are tested.
- the UI has a clear stale/disconnected state.

Foundation default: no Realtime for public catalog or product pages.

Candidate later:
- active Admin order/quote queue.
- customer order status while actively viewing.

## Polling
Use when near-real-time is helpful but Realtime complexity is unjustified.

Rules:
- only while the relevant tab/route is visible.
- use conservative intervals and backoff.
- stop on terminal status.
- do not poll static product/category data.

Foundation preference for status pages: manual refresh plus low-frequency polling only after operational need is confirmed.

## Cache ownership matrix

| Surface | Primary owner | Secondary mechanism | Revalidation |
|---|---|---|---|
| public product detail | route loader | none | navigation, explicit revalidate after relevant action |
| public category | route loader + URL params | optional client fetcher for progressive filter UX, not separate cache | URL navigation/revalidate |
| Admin product grid | TanStack Query | route loader for auth/permissions only | query invalidation/background refresh |
| Admin record detail | route loader for stable initial record | Query only if live operational refresh is needed | action revalidation or query invalidation, not both blindly |
| customer order status | route loader | optional polling/Realtime after initial load | terminal-status stop |
| RFQ submission | route action | RHF client state | action result and redirect |
| cart badge | TanStack Query or route-level shared fetch, choose one during scaffold | mutation updates chosen owner | invalidate/update after cart action |

## Examples

### Product Details Page
- route: `/products/:slug`.
- loader reads product, translations, default variant, media, price and configuration.
- loader/application service resolves selling capabilities.
- loader throws 404 for unpublished/missing product.
- metadata and JSON-LD derive from the same loader result.
- no `useQuery` duplicate.
- cart/RFQ CTA submits to a route action or fetcher; action revalidates capability.

### Category Page
- route loader owns category, SEO and paginated results.
- filter/sort/page state lives in URL search parameters.
- changing filters navigates or submits GET parameters.
- optional fetcher-based pending UI may preserve old results, but it consumes route data rather than creating an unrelated query cache.

### Admin Product Grid
- parent route loader validates staff identity and `catalog_manager/admin` access.
- TanStack Query owns rows, pagination, filtering and background refresh.
- URL stores shareable filters where useful.
- mutations invalidate product-grid keys and relevant public route cache/revalidation.

### Order Status Page
- loader validates signed guest access or authenticated ownership and returns initial status/timeline.
- Foundation may use manual refresh or polling every 30-60 seconds while nonterminal and visible.
- Realtime is introduced only after channel/RLS tests and operational value.

### Quote Request Submission
- React Hook Form + Zod handles interactive client validation and two-step state.
- route action revalidates the same TypeScript schema, authenticates/normalizes input and calls a trusted database operation.
- action creates RFQ/items/event atomically.
- attachments use a controlled post-create upload step tied to the new reference.
- success redirects to a reference page; WhatsApp link appears only after persistence.

## Mutations and invalidation
- route action affecting only current route: prefer action response + route revalidation.
- TanStack-owned grid mutation: invalidate exact query keys.
- mutation affecting both Admin and public data: update/invalidate Query and trigger public cache/revalidation strategy explicitly.
- optimistic updates only for reversible low-risk operations; never optimistic order totals, permissions or irreversible status transitions.

## Zod boundary
- one schema may be shared between browser and server TypeScript.
- server always parses untrusted data again.
- database constraints/functions independently enforce data integrity.
- do not claim Zod replaces Postgres validation.
- map server issues to stable field paths.

## Error rules
- loader 404: throw a 404 response and render route not-found boundary.
- loader permission: 403 boundary; no existence leak for sensitive records.
- Supabase transient failure: safe 503/retry experience and observability ID.
- action validation: return field errors without clearing input.
- action conflict: 409 with current-state refresh path.
- unexpected error: log sanitized context, display reference ID.

## Anti-duplication checklist
Before adding any fetch:
1. Who owns this data?
2. Does the route need it before render or for SEO?
3. Does it need background refresh or optimistic mutation?
4. What invalidates it?
5. Is another loader/query already loading the same entity?
6. Does auth/cookie context require server loading?

