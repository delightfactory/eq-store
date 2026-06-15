# 07 - Production-Grade Execution Plan

## Principle
Build through tested vertical slices. Architecture, UX, data and security are proved together, then reused. No demo phase and no months of horizontal infrastructure before a real feature.

## 1. Pre-code closure
Status: current Gate 1 Fix Pack.

Required approvals:
- `docs/14-gate-1-fix-pack.md`.
- `docs/adr/ADR-17-hosting-and-ssr-adapter.md`.
- `docs/15-foundation-erd.md`.
- `docs/16-rls-access-matrix.md`.
- `docs/17-design-tokens-and-visual-foundation.md`.
- `docs/18-rendering-and-data-fetching-rules.md`.
- `docs/19-foundation-decisions.md`.

Exit:
- Vercel/SSR decision approved.
- ERD and RLS matrix accepted as migration inputs.
- visual tokens approved as the first UI baseline.
- remaining decisions are explicitly nonblocking or implementation-time.

## 2. Foundation scaffold
Goal: create the production skeleton without commercial pages or business migrations.

Deliverables:
- initialize version control if still absent and create the first application commit.
- pin supported Node LTS and pnpm versions.
- scaffold React Router Framework Mode with Vercel preset and `ssr: true`.
- strict TypeScript, Tailwind Vite plugin and design-token CSS.
- public/account/Admin route boundaries with architecture-only route modules.
- request-scoped Supabase SSR/browser client abstractions with environment validation.
- server-only import boundary and secret-name checks.
- Zod, error/result types, observability interface and test harness.
- Vitest/Testing Library/Playwright baseline.
- local Supabase initialization, without business migrations.
- preview deployment proving SSR, cookies and build/runtime compatibility.

Exit:
- lint, typecheck, tests and production build pass.
- preview SSR health route works.
- no service role/secret in client bundle.
- no business feature UI or schema yet.

## 3. Reference Vertical Slice - Product Details Page
Goal: prove the architecture end to end using one real Foundation feature.

Scope:
- approved Foundation catalog migration subset: brands, categories/translations, products/translations, variants, product-category links, media metadata and retail prices.
- RLS policies/tests for public active-product reads and catalog-manager writes.
- one reference product as clearly marked Initial Seed Data.
- `/products/:slug` server-rendered route.
- route loader using request-scoped Supabase access.
- repository mapper and domain function resolving `selling_mode` capabilities.
- Arabic RTL, mobile-first PDP using approved tokens.
- media gallery, product/variant information and price presentation.
- CTA behavior for all selling modes.
- loading/pending, 404, unavailable, missing-media and 503 states.
- loader-derived metadata, canonical, breadcrumb and Product JSON-LD.
- domain, loader/data adapter, RLS and browser tests.

Not included:
- full cart/checkout.
- full RFQ form.
- Admin suite.

CTA targets may use controlled unavailable states only if they do not pretend the workflow is complete.

Exit:
- production preview proves Vercel SSR + Supabase + domain + RLS + UI + SEO.
- the pattern is reviewed before horizontal expansion.

## 4. Expand catalog and shop
- Home and navigation.
- category pages.
- search/filter/sort/pagination.
- product cards and states.
- related products.
- content pages/case studies at approved depth.
- basic catalog Admin subdomain.
- dynamic sitemap and robots.

Add cart and guest checkout only after cart/order ERD and RLS rows are reconfirmed for implementation.

## 5. RFQ and flooring
- two-step Request Quote.
- private attachments.
- RFQ Admin work queue and timeline.
- configurable/versioned flooring estimator.
- calculation-to-RFQ transfer.
- post-save WhatsApp follow-up.
- B2B Application and basic review workflow.

## 6. Admin foundation
Admin expands by subdomain, never as one feature:
- `admin/catalog`.
- `admin/commerce`.
- `admin/quotes`.
- `admin/b2b`.
- `admin/content`.
- `admin/configuration`.
- `admin/identity`.

Use work queues, contextual permitted actions, timelines, filters, permission states and audit visibility. Build only subdomains required by implemented public flows.

## 7. Hardening and QA
- RLS negative tests for all implemented personas.
- critical E2E flows.
- WCAG 2.2 AA audit.
- RTL and mixed-content QA.
- Core Web Vitals and image performance.
- SEO/indexing verification.
- dependency/secret scanning.
- backup/restore and rollback rehearsal.
- Vercel preview-to-production process.
- Placeholder Business Data review and replacement plan.
- operational runbooks and Admin handoff.

## Feature execution plan
Before each substantial slice:
- business outcome and scope.
- assumptions and configuration points.
- route/data owner.
- domain rules.
- ERD/RLS impact.
- visual states and accessibility.
- trusted operation placement.
- observability and rollback.
- automated/manual acceptance tests.

## Next action after approval
Execute **Foundation scaffold** only. The first business migration and feature begins in the separately reviewed Product Details vertical slice.

