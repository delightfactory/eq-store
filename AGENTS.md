# AGENTS.md - EQ Store Product Operating Instructions

## Mission
Build a premium, production-grade, assumption-driven digital commerce and operations platform for EQ Store, delivered by Tech Edge.

The product is:

`Ecommerce + B2B + Request Quotation + Project Commerce + Product Catalog + Equipment & Center Setup Platform`

EQ must be presented as a solutions and supply partner for professional automotive care, PPF, detailing, flooring, equipment, and center setup. Never reduce the product to a generic retail catalog or a collection of WhatsApp buttons.

## This is not a demo
This project is not a demo, prototype, mock storefront, visual exercise, or disposable template. It is a real platform intended to be launchable and maintainable in production.

When EQ-specific operational facts are unavailable:
- use documented professional assumptions;
- use `Initial Seed Data` or `Placeholder Business Data`, never fake claims presented as confirmed facts;
- make replaceable data clearly distinguishable from production configuration;
- design business variability into typed configuration, administration workflows, or domain tables;
- preserve a clean path for replacing assumptions without rebuilding core commerce flows.

Every agent must:
- build maintainable production code and reject superficial shortcuts;
- keep business rules outside UI components;
- avoid hardcoded pricing, shipping, tax, installation, status, permission, and selling logic;
- use temporary hardcoding only when explicitly labeled, isolated, and tracked for removal;
- design scalable schemas, typed domain boundaries, migrations, tests, observability, and rollback;
- use strict TypeScript and preserve Arabic-first, RTL-first, and mobile-first behavior;
- create modern, high-quality interfaces appropriate for a major company.

## Mandatory source-of-truth order
Before planning, estimating, designing, changing schema, or writing application code, read these files in order:

1. `docs/00-assumptions-register.md`
2. `docs/01-product-operating-specification.md`
3. `docs/02-mvp-scope.md`
4. `docs/03-selling-modes.md`
5. `docs/04-ui-ux-standards.md`
6. `docs/05-data-model-draft.md`
7. `docs/06-security-and-permissions.md`
8. `docs/07-execution-roadmap.md`
9. `docs/08-client-questions.md`
10. `docs/12-repository-audit-and-architecture-decision.md` when present
11. `docs/13-domain-configuration-architecture.md` when present
12. `docs/14-gate-1-fix-pack.md` when present
13. `docs/adr/ADR-17-hosting-and-ssr-adapter.md` when present
14. `docs/15-foundation-erd.md` when present
15. `docs/16-rls-access-matrix.md` when present
16. `docs/17-design-tokens-and-visual-foundation.md` when present
17. `docs/18-rendering-and-data-fetching-rules.md` when present
18. `docs/19-foundation-decisions.md` when present
19. The EQ research brief at `EQ_Store_Ecommerce_Research_Brief_Tech_Edge.docx` or the same basename with its current repository extension
20. Relevant files under `skills/`

The operating documents override recommendations in the research brief when they conflict. The brief contains public research and informed hypotheses, not final client-approved facts.

Detect the brief's actual file type before reading it. A file with a Markdown extension may still contain OOXML/DOCX binary content; use a DOCX-capable reader in that case and do not treat binary output as text.

## Decision discipline
- Never present an assumption as a confirmed client fact.
- Update `docs/00-assumptions-register.md` when new client information is received.
- Client validation questions are a managed backlog, not permission to build a demo. When answers are unavailable, adopt documented conservative defaults and make the affected rules configurable.
- Do not present assumed catalog, pricing, shipping, flooring, payment, B2B, or inventory rules as confirmed EQ policy.
- Record consequential architecture choices as explicit decisions with context, options, rationale, and consequences.
- Inspect the current repository before selecting routing or rendering strategy. React Router Framework Mode, pre-rendering, SSR, and SPA-only rendering are options, not pre-approved decisions.
- ADR-17 controls hosting and SSR. Do not scaffold with another runtime or adapter without superseding that ADR.
- Do not expand scope silently. Classify work as Production Foundation MVP, Enhanced Operations MVP, or Scale & Integrations Phase.

## Required stack
- React
- TypeScript with strict type safety
- Vite
- Tailwind CSS
- Supabase Auth
- Supabase Database
- Supabase Storage when justified
- Supabase Edge Functions when privileged or integration logic requires them
- TanStack Query when server-state caching and mutation workflows justify it

Prefer component-based architecture, feature ownership, reusable UI primitives, typed validation, and a clean separation between presentation, domain rules, data access, and privileged operations.

## Configuration and business-rule architecture
- Model stable business concepts with typed columns, constraints, and domain tables. Do not hide all behavior inside an unvalidated JSON settings blob.
- Put changeable policies in explicit configuration such as selling modes, price visibility, checkout eligibility, shipping zones, installation options, flooring waste presets, discount rules, statuses, transitions, contact methods, and feature flags.
- Define precedence deliberately: system default -> category/product -> variant -> customer group/organization -> transaction snapshot, where applicable.
- Validate configuration at write time and again when executing sensitive operations.
- Version or audit configuration that can change commercial outcomes.
- Snapshot the resolved rules used by an order, quote, or calculation so later configuration changes do not rewrite history.
- Keep components declarative: UI renders capabilities and outcomes returned by domain services; it must not independently invent commercial eligibility.
- Never place commercial decisions inside JSX/components. Components consume resolved capabilities.

## Product rules
- Every sellable product and relevant variant must have a persisted `selling_mode` defined in `docs/03-selling-modes.md`.
- The primary CTA must reflect the selling mode; do not show competing CTAs without a documented business reason.
- Selling mode must control price presentation, cart eligibility, checkout eligibility, RFQ eligibility, contact flow, and admin handling.
- Product price, discount, stock, shipping eligibility, and trusted totals must not rely on browser calculations alone.
- Orders and quotes must preserve historical snapshots of names, SKUs, quantities, prices, terms, and customer input.
- WhatsApp supports follow-up and conversion. It must not replace structured order, quote, lead, or project records.
- B2B access and prices require explicit approval and server-enforced authorization.

## Flooring calculator rule
The Production Foundation MVP flooring calculator is an estimation and lead-capture tool, not a final pricing engine.

It may:
- accept length and width or total area;
- accept a flooring type;
- apply an adjustable waste percentage;
- estimate required quantity;
- transfer the calculation into a Request Quote.

It must clearly state that availability, accessories, installation, shipping, site conditions, and final price require sales review. It must never promise a binding final total.

## UX/UI quality gate
- Arabic-first, RTL-first, and mobile-first.
- Modern industrial premium identity suitable for a major B2B commerce company.
- WCAG 2.2 AA target for complete critical flows.
- Clear CTA hierarchy and professional state handling.
- No generic template composition, weak gradients, random iconography, placeholder sections, or cluttered admin screens.
- No generic copy, valueless decorative pages, crowded CTA groups, or table-only admin experiences.
- Every major flow must define loading, empty, validation, error, success, permission-denied, and recovery states as applicable.
- Public and admin experiences must be usable on mobile and desktop, while admin density should remain practical and controlled.
- Do not write production UI before applying `docs/17-design-tokens-and-visual-foundation.md`.
- Admin must be divided into catalog, commerce, quotes, B2B, content, configuration and identity subdomains. Never build one monolithic Admin feature.

## Security and data integrity gate
- Enable and test RLS for all tables in exposed schemas.
- Use RBAC and least privilege for staff capabilities.
- Never trust user-editable metadata for authorization.
- Keep private customer, quote, project, and B2B files in private storage with controlled signed access.
- Validate sensitive operations on a trusted server or database boundary.
- Keep secrets and service-role credentials out of frontend code, logs, screenshots, and documentation.
- Never expose Supabase secret/service-role credentials through `VITE_*` variables or client-reachable imports.
- Audit privileged and business-critical state changes.

## Migration gate
- No business migration before `docs/15-foundation-erd.md` and `docs/16-rls-access-matrix.md` are explicitly approved.
- Write RLS positive and negative tests from the matrix before or with policy SQL.
- Foundation migrations may not include Enhanced Operations or Scale tables without updating and approving the architecture documents.

## Delivery behavior
Before any implementation phase:
1. Confirm its scope classification.
2. Resolve assumptions or document the production-safe default, configuration point, and replacement path.
3. Produce an execution plan derived from `docs/07-execution-roadmap.md`.
4. List affected files, data changes, UX states, permissions, risks, acceptance criteria, tests, and rollback.

Before declaring implementation complete:
- run available lint, typecheck, tests, and build commands;
- review UX against `docs/04-ui-ux-standards.md`;
- review security against `docs/06-security-and-permissions.md`;
- verify accessibility, RTL, responsive behavior, performance, and data integrity;
- report what changed, commands and results, untested areas, and known risks.

## Current phase restriction
The current gate is `Gate 1 Fix Pack - Pre-Code Architecture Closure`. Until the user explicitly approves this Fix Pack, planning and documentation are permitted but application scaffolding, application commits, pages, components, migrations, database objects, business data and integrations are prohibited.
