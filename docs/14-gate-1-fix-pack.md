# 14 - Gate 1 Fix Pack

## Purpose
هذه الوثيقة تسجل الاستجابة الرسمية لمراجعة Claude المستقلة بتاريخ 15 يونيو 2026. المعيار الزمني المستخدم هو:

`قبل أول application commit / scaffold / migration`

وليس "قبل git init"، لأن إدارة Git مستقلة عن جاهزية التطبيق.

## Decision legend
- **Accept:** الملاحظة صحيحة وتطبق كما هي.
- **Modify:** الجوهر صحيح، لكن الإجراء يحتاج تبسيطًا أو تغيير نطاق.
- **Reject:** الملاحظة لا تناسب الواقع الحالي أو ترفع التعقيد بلا قيمة.

## Strengths retained from Claude review
The review explicitly validated and this Fix Pack preserves:
- production-grade product vision and anti-demo guardrails.
- persisted selling modes and resolved capability object.
- separation of business rules from UI.
- separation of quote requests, quotes and orders.
- deny-by-default RLS, private Storage and audit principles.
- assumption register discipline.
- React Router Framework Mode choice for SEO-capable rendering.
- architecture-before-migration discipline, now shortened through a reference vertical slice.

## Critical gaps

| ID | Claude observation | Decision | Reason | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| G1 | Hosting runtime and SSR adapter are unresolved | Accept | React Router SSR, cookies, runtime APIs and deployment output depend on this decision | Select Vercel, Node.js runtime and official `@vercel/react-router` preset | Before scaffold | `docs/adr/ADR-17-hosting-and-ssr-adapter.md`, `docs/12-*` |
| G2 | No Foundation ERD | Accept | Conceptual entities are insufficient for safe migrations | Define Foundation tables, keys, nullability, relationships, constraints and indexes | Before migration | `docs/15-foundation-erd.md`, `docs/05-*` |
| G3 | No RLS access matrix | Accept | RLS cannot be designed reliably from prose alone | Define table/persona/operation matrix before policy SQL | Before migration | `docs/16-rls-access-matrix.md`, `docs/06-*` |
| G4 | Bilingual content model unresolved | Accept | It affects schema and query shape | Use entity-specific translation tables with Arabic required and English optional | Before migration | `docs/19-foundation-decisions.md`, `docs/15-*` |
| G5 | Anonymous cart unresolved | Accept | Cart persistence, merge and RLS differ by approach | Use database cart with opaque HttpOnly guest token managed through server actions | Before cart implementation | `docs/19-foundation-decisions.md`, `docs/15-*` |
| G6 | No concrete design tokens | Accept | Premium UI cannot rely on adjectives | Define palette, typography, scales and component states | Before first Tailwind component | `docs/17-design-tokens-and-visual-foundation.md` |
| G7 | Dynamic catalog SEO unspecified | Accept | SEO belongs in route architecture, not launch polish | Define SSR metadata, canonical, sitemap, robots and structured data | Before PDP slice | `docs/19-foundation-decisions.md`, `docs/18-*` |
| G8 | Admin modeled as one large feature | Accept | It would become an unmaintainable feature folder | Split Admin by catalog, commerce, quotes, B2B, content, configuration and identity | Before scaffold | `AGENTS.md`, `docs/12-*` |

## Overengineering risks

| ID | Claude observation | Decision | Reason | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| OE1 | Eleven phases delay the first feature | Accept | Architecture should be proven through a vertical slice | Compress roadmap to seven stages and make PDP the reference slice | Before scaffold | `docs/07-execution-roadmap.md` |
| OE2 | Conceptual data model contains later-phase tables | Accept | Foundation migration must stay focused | Classify every ERD table; exclude projects, notifications, integrations and advanced inventory | Before migration | `docs/15-foundation-erd.md` |
| OE3 | Loaders and TanStack Query may duplicate state | Accept | Two caches without ownership rules create stale data | Establish one owner per data surface with examples | Before scaffold | `docs/18-rendering-and-data-fetching-rules.md` |
| OE4 | Fine-grained RBAC may be too much for Foundation | Modify | Role separation is required, but a generic permission engine is not | Use fixed functional roles and small helper checks; defer configurable capabilities | Before migration | `docs/19-*`, `docs/16-*` |
| OE5 | `quote_versions` should not be Foundation | Accept | Version negotiation is Enhanced Operations | Use one `quotes` record only when quote authoring is introduced; Foundation centers on `quote_requests` | Before migration | `docs/15-foundation-erd.md` |

## Underengineering risks

| ID | Claude observation | Decision | Reason | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| UE1 | Error boundary strategy lacks UX detail | Accept | 404, 403, conflict and service failure require different recovery | Define root/route/data error taxonomy and observability behavior | Before vertical slice | `docs/19-foundation-decisions.md`, `docs/18-*` |
| UE2 | Guest checkout unresolved | Accept | It affects order ownership and tracking | Require email and mobile; use secure order-access link/reference; offer post-order account linking | Before order migration | `docs/19-*`, `docs/15-*` |
| UE3 | Initial inventory model is vague | Accept | Checkout must know how to behave without real-time stock | Use admin-managed availability states; no stock reservation; trusted recheck at checkout | Before product/order migration | `docs/19-*`, `docs/15-*` |
| UE4 | Flooring versioning lacks snapshot detail | Accept | Historical RFQs must not change after preset edits | Store inputs, preset ID/version, applied snapshot and output | Before flooring migration | `docs/19-*`, `docs/15-*` |
| UE5 | WhatsApp integration is undefined | Accept | Record order and privacy depend on sequence | Foundation uses configured `wa.me` only after record save, including reference ID | Before RFQ implementation | `docs/19-foundation-decisions.md` |
| UE6 | Admin role hierarchy is weak | Modify | Managers/assignment rules are not confirmed | Fix functional roles and visibility; treat assignment as workflow, not security boundary; defer manager hierarchy | Before RLS | `docs/19-*`, `docs/16-*` |

## Architecture recommendations

| ID | Claude recommendation | Decision | Reason / adjustment | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| R1 | Add hosting ADR | Accept | Official Vercel React Router support now resolves the blocker | Create ADR-17 | Before scaffold | `docs/adr/ADR-17-*` |
| R2 | Build a vertical slice first | Accept | Validates route, data, domain, RLS and visual architecture together | PDP is the reference vertical slice | First feature | `docs/07-*` |
| R3 | Clarify Database Function vs Edge Function | Accept | Prevents Edge Functions from absorbing business logic | Add operation-placement table | Before trusted operations | `docs/13-*` |
| R4 | Split Admin structure | Accept | Prevents a monolithic feature | Add mandatory admin subdomains | Before scaffold | `AGENTS.md`, `docs/12-*` |
| R5 | One data-fetching rule per route | Accept | Prevents duplicate ownership | Create detailed rules and examples | Before scaffold | `docs/18-*` |
| R6 | Zod as single validation source | Modify | Zod can be shared between browser and server, but Postgres constraints/functions remain independent final validation | Share Zod for TypeScript boundaries; do not pretend it validates PL/pgSQL automatically | Before forms | `docs/18-*`, `docs/13-*` |

## UX recommendations

| ID | Claude recommendation | Decision | Reason / adjustment | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| UX1 | Define visual identity before components | Accept | Prevents visual drift | Define tokens and IBM Plex Sans Arabic | Before component code | `docs/17-*` |
| UX2 | Design product-card states early | Accept | Selling modes drive most catalog variation | Specify seven card states | Before catalog components | `docs/17-*` |
| UX3 | RFQ should be two steps | Accept | Strong Foundation conversion baseline | Fix two-step flow; allow contextual fields without more top-level steps | Before RFQ UI | `docs/17-*`, `docs/19-*` |
| UX4 | Flooring should feel conversational | Accept | Improves comprehension and conversion | Define guided input/result pattern | Before flooring UI | `docs/17-*` |
| UX5 | Admin needs queues, contextual actions and timelines | Accept | Admin is operational software | Make these Foundation patterns | Before Admin UI | `docs/17-*` |
| UX6 | Mobile-first controls need specificity | Accept | Compatibility alone is insufficient | Sticky contextual CTA, filter sheet and review-focused mobile Admin | Before UI | `docs/17-*` |
| UX7 | Choose Arabic font now | Accept | Typography determines the visual system | Select IBM Plex Sans Arabic; fallback Noto Sans Arabic/system | Before UI | `docs/17-*` |

## Supabase and security recommendations

| ID | Claude recommendation | Decision | Reason / adjustment | Required action | Timing | Updated file |
|---|---|---|---|---|---|---|
| S1 | Local Supabase from the start | Accept | Prevents schema drift and unsafe cloud iteration | Initialize local Supabase during approved Foundation scaffold, not now | First scaffold | `docs/07-*`, `docs/19-*` |
| S2 | RLS tests before policies | Accept | Policies need executable acceptance criteria | Derive tests from access matrix before policy SQL | Before migration/policy | `docs/16-*` |
| S3 | Atomic operations belong in database functions | Modify | Correct for data-centric transactions, but attachment upload itself cannot be atomic with Postgres | Use DB functions for order/status/B2B data; RFQ creates records atomically, then controlled attachment workflow | Before operations | `docs/13-*` |
| S4 | Cookie-based SSR auth | Accept | Required for server/client session availability | Use request-scoped `@supabase/ssr`; validate server identity with current claims/user APIs | Scaffold | `docs/adr/ADR-17-*` |
| S5 | Storage naming convention early | Accept | Paths affect policies and future migration | Define public/private path conventions | Before uploads | `docs/16-*` |
| S6 | Start with a simple audit log | Accept | A working append-only log beats an overbuilt event platform | Foundation audit table with constrained actions and JSON snapshots | Before migration | `docs/15-*` |
| S7 | Service role must never reach Vite bundle | Accept | `VITE_*` is public browser configuration | Secret keys server-only; add env validation and CI secret-name checks | Scaffold | `AGENTS.md`, `docs/adr/ADR-17-*` |

## Pre-code checklist disposition

| Checklist item | Status after Fix Pack |
|---|---|
| Hosting target and adapter | Closed: Vercel + `@vercel/react-router` |
| Supabase local/project strategy | Closed at strategy level; project identifiers remain implementation-time |
| Foundation ERD | Closed as draft reference |
| RLS matrix | Closed as pre-policy reference |
| Bilingual content model | Closed |
| Anonymous cart | Closed |
| Guest checkout | Closed |
| Table phase classification | Closed |
| Design tokens | Closed as initial assumption-driven foundation |
| Arabic font | Closed |
| Loader vs Query rules | Closed |
| Feature execution template | Already present; roadmap simplified |
| Inventory model | Closed |
| WhatsApp approach | Closed |
| Node/package manager pin | Pending exact versions during scaffold, before first application commit |

## Remaining nonblocking decisions
- exact Vercel function region after Supabase project region is selected.
- exact Node LTS and pnpm versions supported by the selected React Router/Vercel releases at scaffold time.
- final EQ brand colors/logo and licensed media.
- actual Supabase project IDs and environment values.
- transactional email provider.
- production domain.

## Readiness verdict
After these documents are approved, the project is ready for a **Foundation Scaffold**. It is not yet ready for business migrations until the ERD and RLS matrix are explicitly approved as migration inputs.
