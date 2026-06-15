# 13 - Domain and Configuration Architecture

## Objective
Separate presentation from business decisions so EQ can change commercial behavior without rewriting pages or duplicating rules.

The architecture has five boundaries:
1. UI and route composition.
2. application use cases.
3. pure domain rules.
4. configuration and data access.
5. server-side trusted operations.

## Dependency direction

```text
UI / Routes
    -> Application Use Cases
        -> Domain Rules
        -> Repository Interfaces
            -> Supabase Adapters
        -> Trusted Operations
            -> Database Functions / Transactions / Edge Functions

Configuration Tables
    -> Configuration Repository
        -> Policy Resolver
            -> Domain Capabilities
                -> UI View Model + Transaction Snapshot
```

UI may depend on domain types and application outputs. Domain rules must not depend on React, routing, Supabase clients or Tailwind.

## Layer responsibilities

### UI
Responsible for:
- rendering typed view models and capabilities.
- collecting input.
- accessibility, responsive behavior and feedback states.
- invoking route actions or application use cases.

Not responsible for:
- deciding price visibility.
- authorizing checkout or RFQ.
- calculating trusted totals.
- interpreting staff permissions.
- inventing allowed status transitions.

### Application layer
Responsible for orchestrating use cases:
- get product commerce view.
- add eligible item to cart.
- submit order.
- submit quote request.
- evaluate flooring calculation.
- review B2B application.
- transition order or quote status.

It coordinates domain rules, repositories, authorization and trusted operations.

### Domain rules
Pure, deterministic logic where possible:
- capability resolution.
- state transition validation.
- flooring quantity calculation.
- price-display policy.
- installation/shipping review rules.
- discount approval requirements.

Inputs and outputs are typed. Pure rules receive explicit configuration rather than reading environment variables or database clients.

### Configuration
Stores changeable policies and labels. Configuration is:
- typed and constrained.
- versioned where calculation history matters.
- auditable.
- cached with explicit invalidation.
- resolved with documented precedence.
- snapshotted into commercial transactions where required.

### Data access
Repository adapters:
- own Supabase queries and mapping.
- return stable domain objects, not raw table shapes throughout the app.
- centralize pagination, filtering and error mapping.
- avoid leaking secret clients into browser code.

### Server-side trusted operations
Responsible for:
- authentication and current authorization checks.
- reloading trusted product, price and configuration data.
- atomic transactions.
- trusted totals and status changes.
- signed URL creation.
- external API secrets and webhooks.
- idempotency and audit records.

## Trusted operation placement

| Operation | Preferred boundary |
|---|---|
| public product/category read | route loader + RLS-safe repository |
| cart eligibility recheck | route action + database query/function |
| trusted order totals and creation | PostgreSQL function/transaction |
| RFQ items and initial event | PostgreSQL function/transaction |
| RFQ attachment authorization | server action/Edge Function + Storage policy |
| B2B approval | PostgreSQL function/transaction |
| status transition and event | PostgreSQL function |
| signed URL generation | request-scoped server operation |
| email/WhatsApp provider call | Edge Function |
| payment session/webhook | Edge Function |

Data-centric atomic work stays in Postgres. External secret-bearing work stays in Edge/server functions.

## Configuration model principles
- stable machine keys; editable localized labels.
- explicit active/effective dates where policies change over time.
- database constraints for valid values.
- JSONB only for noncritical extension data.
- no arbitrary executable expressions stored in configuration.
- policy resolver has deterministic precedence and tests.
- invalid or incomplete configuration fails closed.
- important changes require preview and audit.

## Policy resolution
Recommended precedence where relevant:
1. system/domain default.
2. category policy.
3. product policy.
4. variant override.
5. customer group or B2B organization policy.
6. request-context conditions such as quantity or destination.
7. resolved transaction snapshot.

Not every domain uses every level. Unused levels must not be added speculatively.

## Product commerce capability
The application should return a resolved object similar in meaning to:

```text
sellingMode
showPrice
pricePresentation
canAddToCart
canCheckout
canRequestQuote
canContactSales
requiresSalesReview
shippingMode
installationMode
reasonCodes
configurationVersion
```

UI renders this result. It does not derive it from `price != null` or duplicate switch statements across cards and pages.

## Configurable rules

### `selling_mode`
Storage:
- required field on `products`.
- optional explicit override on `product_variants`.
- constrained values: `buy_now`, `request_quote`, `contact_sales`, `hybrid`.

Resolution:
- variant override, then product, then safe default.

Effects:
- CTA hierarchy.
- cart and checkout.
- RFQ and contact.
- price presentation.
- administration queue.

Trusted checks:
- cart add and checkout re-resolve the current mode.
- order/quote stores the resolved mode snapshot.

### Price visibility
Suggested machine values:
- `public`.
- `authenticated`.
- `b2b_only`.
- `starting_from`.
- `hidden`.

Price visibility is distinct from whether a trusted price exists. Hidden price does not mean the database may omit pricing needed for internal calculations.

### Checkout availability
Resolved from:
- selling mode.
- product/variant status.
- price resolution.
- quantity limits.
- availability or backorder policy.
- shipping/install review requirements.
- customer/B2B eligibility.

Checkout must revalidate on the trusted boundary. A disabled button is not enforcement.

### RFQ availability
Resolved from:
- selling mode.
- quantity threshold.
- installation/project selection.
- customer segment.
- manual-review policies.

RFQ configuration also chooses the required form context and admin queue, not only CTA visibility.

### Shipping rules
Domain tables:
- shipping zones.
- methods.
- product shipping class.
- rule priority.
- destination applicability.
- standard/manual-review/pickup behavior.

The Production Foundation may avoid automatic rate calculation, but it must still represent whether shipping is selectable, reviewed manually or unavailable.

### Installation rules
Suggested modes:
- `unavailable`.
- `optional`.
- `required`.
- `quote_only`.

Inputs may include product/category, destination service area, project type and quantity. Installation pricing remains nonbinding until approved.

### Flooring waste percentage
Store in versioned flooring calculator presets:
- flooring type/product reference.
- default percentage.
- allowed minimum and maximum.
- unit coverage.
- rounding rule.
- effective dates and version.

User adjustment is clamped and validated. Each calculation stores input, resolved preset version, applied waste and output.

### B2B application status
Use stable keys and a transition table. Initial proposed statuses:
- `submitted`.
- `under_review`.
- `more_information_required`.
- `approved`.
- `rejected`.
- `suspended`.

Transitions specify required permission and whether notes or reasons are mandatory. Approval creates or links the organization in an atomic trusted operation.

### Product status
Initial machine states:
- `draft`.
- `active`.
- `inactive`.
- `archived`.

Availability is modeled separately so publishing and stock/availability are not conflated.

### Order status
Initial states should remain small:
- `submitted`.
- `under_review`.
- `confirmed`.
- `processing`.
- `ready`.
- `fulfilled`.
- `cancelled`.

Payment and shipment status are separate domains. Do not encode every operational fact in one order status.

### Quote status
Initial states:
- `submitted`.
- `qualified`.
- `in_preparation`.
- `sent`.
- `accepted`.
- `declined`.
- `expired`.
- `cancelled`.

Advanced versions and approvals belong to Enhanced Operations, but the status model must permit extension.

### Feature flags
Use for:
- controlled rollout.
- emergency disable.
- environment-specific integration availability.

Do not use flags as permanent substitutes for product status, permissions or selling modes. Flags require owner, purpose, default, expiry/review date and audit.

## Status architecture
Use:
- stable status definition table or constrained machine keys.
- localized labels and descriptions.
- explicit allowed-transition records.
- required permission per transition.
- optional reason/note requirements.
- terminal/reversible flags.
- status-event history tables.

The server validates transitions. Dropdown options shown by the UI are advisory and generated from allowed capabilities.

## Configuration administration
Admin configuration screens need:
- clear domain grouping.
- safe defaults and explanations.
- validation before activation.
- preview of customer/admin impact.
- optimistic concurrency or version checks.
- audit history.
- permission-specific edit access.
- confirmation for high-impact changes.
- rollback or reactivation of a prior version where practical.

## Caching and invalidation
- public configuration may be cached with a short explicit TTL.
- staff/session capabilities should be refreshed after role changes.
- commercial mutations invalidate affected products, carts, admin queues and route data.
- configuration cache keys include version.
- transaction creation always reads authoritative current configuration, not stale browser cache.

## Failure behavior
Examples:
- missing selling mode: product unavailable/manual review.
- unresolved trusted price: block checkout; allow RFQ only if policy permits.
- invalid status transition: conflict error, no partial update.
- missing shipping rule: require manual review or block destination.
- invalid flooring preset: disable calculation and preserve RFQ/contact fallback.
- permission uncertainty: deny and refresh session/capabilities.

Fail closed for commercial and authorization decisions while giving the user a recoverable next step.

## Testing strategy

### Unit tests
- capability resolution matrix.
- precedence.
- selling-mode behavior.
- waste/rounding calculations.
- transition rules.
- price visibility.

### Integration/database tests
- constraints.
- configuration activation.
- transaction snapshots.
- atomic transitions.
- audit records.

### RLS tests
- public/customer/B2B/staff personas.
- cross-customer isolation.
- protected configuration writes.
- private attachment access.

### End-to-end tests
- Buy Now reaches checkout only when eligible.
- RFQ-only products never enter cart.
- Hybrid CTA changes with configured threshold.
- configuration changes update presentation and trusted behavior.
- stale client data is rejected or refreshed safely.
- admin status actions match permissions and transitions.

## Architectural guardrails
- no business decision in JSX conditionals unless it consumes a resolved capability.
- no raw Supabase calls inside visual primitives.
- no trusted totals from browser payloads.
- no role checks based only on route visibility.
- no unversioned calculation presets.
- no catch-all JSON configuration for core commerce.
- no status change without event history.
- no configuration change without validation and audit.

## First implementation artifact after approval
Before commercial features, create an architecture skeleton containing:
- route/public/admin boundaries.
- domain and adapter folders.
- environment validation.
- error/result types.
- configuration interfaces and capability contract.
- test harness with representative pure-domain tests.

This skeleton must not create pages, production business migrations or Placeholder Business Data.
