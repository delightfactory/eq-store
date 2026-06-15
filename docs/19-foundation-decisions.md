# 19 - Foundation Decisions

## FD-01 Bilingual content model
**Decision:** entity-specific translation tables, starting with Arabic required and English optional.

Examples:
- `product_translations(product_id, locale, ...)`
- `category_translations(category_id, locale, ...)`
- `page_translations(page_id, locale, ...)`

**Reason:** avoids migrations for every future locale and keeps Arabic content mandatory without duplicating all operational fields.

**Rejected alternatives:**
- `name_ar/name_en` on every table: simple initially but spreads language columns and scales poorly.
- one universal translations table: weak foreign-key integrity and awkward queries.

**Future extension:** add supported locales and translation workflow without altering product identity/pricing tables.

## FD-02 Anonymous cart
**Decision:** server-managed database cart with an opaque random token in a secure HttpOnly cookie; store only its hash in `carts`.

**Reason:** supports SSR, cross-page persistence, server validation and later authenticated merge without exposing cart authority in localStorage.

**Rejected alternatives:**
- localStorage-only cart: weak cross-device/account merge and server rendering.
- direct anonymous table access by cart UUID: guessable/unsafe authorization model.
- Supabase anonymous Auth users: adds identity lifecycle complexity before it provides value.

**Future extension:** merge guest cart into the authenticated user's active cart transactionally at sign-in.

## FD-03 Guest checkout
**Decision:** guest checkout is allowed for eligible `buy_now` products. Email and Egyptian/mobile phone are required. Address fields depend on fulfillment mode.

Tracking:
- confirmation reference.
- secure signed access link sent by approved notification channel.
- no public order lookup using reference alone.

**Reason:** lowers conversion friction while preserving contact and secure order access.

**Rejected alternatives:**
- mandatory account: avoidable abandonment.
- reference + phone-only public lookup: increases enumeration/privacy risk.

**Future extension:** offer post-order account creation/linking after verifying the same email.

## FD-04 Inventory availability
**Decision:** Foundation does not implement quantity-led inventory accounting.

Use:
- `available`
- `limited`
- `out_of_stock`
- `preorder`
- `discontinued`

plus `allow_backorder` and `requires_sales_review`.

Admin/catalog operations maintain the status. Cart add and checkout re-read current availability. No reservation occurs in Foundation; submitted orders remain subject to confirmation where configured.

**Reason:** avoids false real-time stock claims while keeping commercial behavior explicit.

**Rejected alternatives:**
- fake stock counts.
- full multi-warehouse movements/reservations before a source of truth exists.

**Future extension:** add balances, movements and reservations without changing product identity or order snapshots.

## FD-05 WhatsApp integration
**Decision:** Foundation uses configured `wa.me` links, not WhatsApp Business API.

Rules:
- save order/RFQ/B2B record first.
- generate a reference number.
- build a short prefilled message containing reference and canonical site URL, not sensitive form contents.
- phone/channel comes from `contact_methods`, never hardcoded in UI.

**Reason:** production-usable with low integration risk and preserves structured records.

**Rejected alternatives:**
- opening WhatsApp before record save.
- hardcoded numbers.
- Business API before provider, consent and template approval.

**Future extension:** Edge Function integration with WhatsApp Business API, verified webhooks and delivery status.

## FD-06 Flooring calculation
**Decision:** persist every submitted/linked calculation with:
- raw inputs.
- preset ID and version.
- applied preset snapshot.
- waste percentage.
- rounding method.
- estimated area/quantity.
- linked RFQ if created.

Old calculations never recompute in place.

**Reason:** preserves what the customer saw and what sales received.

**Rejected alternatives:**
- output only: cannot audit.
- always recompute from current preset: rewrites history.

**Future extension:** add accessories, installation estimation and new formula versions as new presets.

## FD-07 Admin role hierarchy
**Decision:** Foundation uses fixed functional roles:
- sales_agent.
- operations.
- catalog_manager.
- content_editor.
- finance.
- admin.
- tech_edge_support.

Admin grants/revokes roles. `tech_edge_support` is time-bound and read-mostly. Assignment is a workflow filter, not row-level security, in Foundation.

**Reason:** adequate separation without building a generic permission engine.

**Rejected alternatives:**
- customer/staff/admin only: too coarse for sensitive catalog and commerce operations.
- fully configurable capability engine: premature complexity.
- assumed sales manager hierarchy: not confirmed.

**Future extension:** capability tables, managers and assigned-only policies in Enhanced Operations.

## FD-08 Error boundary strategy
**Decision:**
- root boundary: unrecoverable document/runtime failure.
- route 404: missing public resource.
- route 403: authenticated but unauthorized.
- route 401: redirect/sign-in where appropriate.
- route 409: stale data or invalid transition; refresh current state.
- route 503: dependency/network failure with retry.
- action validation: inline errors, preserved input.

Unexpected errors generate a correlation ID. User messages never expose SQL, stack traces, policy names or secrets.

**Reason:** premium recovery requires semantic errors, not one generic screen.

**Rejected alternatives:**
- global catch-all only.
- showing raw Supabase errors.

**Future extension:** provider-backed tracing and support tooling around correlation IDs.

## FD-09 Product/category SEO
**Decision:**
- SSR metadata derives from the same route loader as page content.
- canonical product URL uses product slug, not variant query parameters.
- variant selections remain canonical to the parent product unless a later variant has unique searchable content.
- category filter/sort URLs default to canonical base category and are generally noindex when parameter combinations create duplicates.
- JSON-LD Product/Breadcrumb data reflects public, truthful price/availability only.
- dynamic sitemap resource includes active products, categories, pages and case studies.
- `robots.txt` blocks Admin, account, cart, checkout and internal search/filter crawl paths.
- missing/unpublished products return real 404.

**Reason:** avoids duplicate content and mismatched metadata/data.

**Rejected alternatives:**
- client-only metadata.
- pre-rendering every dynamic product on each content change.
- indexing all filter combinations.

**Future extension:** localized hreflang, merchant feeds and variant canonicals after English and catalog maturity.

## FD-10 Supabase development strategy
**Decision:** use local Supabase for schema/RLS iteration, migration history and database tests. Link to preview/staging/production projects only through reviewed migrations.

**Reason:** minimizes schema drift and protects production.

**Rejected alternatives:** dashboard-first schema editing as the source of truth.

**Future extension:** preview branches or automated ephemeral databases if team workflow justifies them.

## FD-11 Trusted operation placement

| Operation | Foundation location |
|---|---|
| resolve public product view | server loader + RLS-safe queries/domain resolver |
| cart eligibility recheck | route action + database query/function |
| trusted order creation/totals | database function/transaction invoked by server action |
| RFQ record/items/initial event | database function/transaction |
| RFQ attachment upload authorization | server action/Edge Function + private Storage policy |
| B2B approval/organization creation | database function/transaction |
| status transition/event | database function |
| signed URL generation | request-scoped server operation |
| email/WhatsApp API notification | Edge Function when provider integration exists |
| payment session/webhook | Edge Function |

**Reason:** data-centric atomic logic stays in Postgres; external secret-bearing workflows stay in Edge/server functions.

**Future extension:** queues/workflows for long-running integrations.

