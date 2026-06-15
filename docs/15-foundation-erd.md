# 15 - Foundation ERD

## Scope
This ERD covers only tables required for the Production Foundation MVP and its first vertical slices. It is a pre-migration design reference, not SQL.

## Phase legend
- **F:** Foundation MVP.
- **E:** Enhanced Operations.
- **S:** Scale & Integrations.

## Foundation relationship diagram

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : has
  AUTH_USERS ||--o{ ORGANIZATION_MEMBERS : joins
  ORGANIZATIONS ||--o{ ORGANIZATION_MEMBERS : contains
  AUTH_USERS ||--o{ B2B_APPLICATIONS : submits
  B2B_APPLICATIONS o|--o| ORGANIZATIONS : creates

  BRANDS ||--o{ PRODUCTS : brands
  PRODUCTS ||--o{ PRODUCT_TRANSLATIONS : translates
  PRODUCTS ||--o{ PRODUCT_VARIANTS : has
  PRODUCTS ||--o{ PRODUCT_MEDIA : has
  PRODUCTS ||--o{ PRODUCT_CATEGORIES : classified
  CATEGORIES ||--o{ CATEGORY_TRANSLATIONS : translates
  CATEGORIES ||--o{ PRODUCT_CATEGORIES : contains
  PRODUCT_VARIANTS ||--o{ PRICES : priced

  AUTH_USERS o|--o{ CARTS : owns
  CARTS ||--o{ CART_ITEMS : contains
  PRODUCT_VARIANTS ||--o{ CART_ITEMS : selected

  AUTH_USERS o|--o{ ORDERS : places
  ORDERS ||--o{ ORDER_ITEMS : contains
  ORDERS ||--o{ ORDER_EVENTS : records
  PRODUCT_VARIANTS o|--o{ ORDER_ITEMS : snapshots

  AUTH_USERS o|--o{ QUOTE_REQUESTS : submits
  QUOTE_REQUESTS ||--o{ QUOTE_REQUEST_ITEMS : contains
  QUOTE_REQUESTS ||--o{ QUOTE_REQUEST_EVENTS : records
  QUOTE_REQUESTS ||--o{ QUOTE_ATTACHMENTS : secures
  PRODUCT_VARIANTS o|--o{ QUOTE_REQUEST_ITEMS : references

  FLOORING_PRESETS ||--o{ FLOORING_CALCULATIONS : applies
  FLOORING_CALCULATIONS o|--o| QUOTE_REQUESTS : enriches

  PAGES ||--o{ PAGE_TRANSLATIONS : translates
  AUTH_USERS o|--o{ AUDIT_LOGS : acts
```

## Foundation table specification

### Identity and B2B

| Table | Phase | Key fields and nullability | Constraints | Index candidates |
|---|---|---|---|---|
| `profiles` | F | `id uuid PK/FK auth.users NOT NULL`, `display_name text NULL`, `phone text NULL`, `staff_role text NULL`, `is_active bool NOT NULL`, timestamps | one profile per Auth user; constrained staff roles | `staff_role`, `is_active` |
| `organizations` | F | `id uuid PK`, `name text NOT NULL`, `status text NOT NULL`, `tax_id text NULL`, timestamps | `status` check; optional unique normalized `tax_id` when present | `status`, normalized `name` |
| `organization_members` | F | `organization_id uuid NOT NULL`, `user_id uuid NOT NULL`, `member_role text NOT NULL`, `status text NOT NULL`, timestamps | composite PK/unique `(organization_id,user_id)` | `user_id`, `(organization_id,status)` |
| `b2b_applications` | F | `id uuid PK`, `applicant_user_id uuid NULL`, contact/company fields NOT NULL, `status text NOT NULL`, `assigned_to uuid NULL`, timestamps | unique active application per normalized email/company where practical; status check | `status`, `assigned_to`, `created_at` |

### Catalog

| Table | Phase | Key fields and nullability | Constraints | Index candidates |
|---|---|---|---|---|
| `brands` | F | `id uuid PK`, `slug text NOT NULL`, `name text NOT NULL`, `status text NOT NULL` | unique `slug`; status check | `status`, lower `name` |
| `categories` | F | `id uuid PK`, `parent_id uuid NULL`, `slug text NOT NULL`, `status text NOT NULL`, `sort_order int NOT NULL` | unique `slug`; no self-parent | `parent_id`, `(status,sort_order)` |
| `category_translations` | F | `category_id uuid NOT NULL`, `locale text NOT NULL`, `name text NOT NULL`, `description text NULL`, SEO fields NULL | unique `(category_id,locale)`; locale check | `(locale,name)` |
| `products` | F | `id uuid PK`, `brand_id uuid NULL`, `slug text NOT NULL`, `status text NOT NULL`, `selling_mode text NOT NULL`, `price_visibility text NOT NULL`, availability/install/shipping fields NOT NULL, timestamps | unique `slug`; checks for modes/statuses | `(status,created_at)`, `brand_id`, `selling_mode` |
| `product_translations` | F | `product_id uuid NOT NULL`, `locale text NOT NULL`, `name text NOT NULL`, `short_description text NULL`, `description text NULL`, SEO fields NULL | unique `(product_id,locale)` | `(locale,name)`; search index later |
| `product_variants` | F | `id uuid PK`, `product_id uuid NOT NULL`, `sku text NOT NULL`, `title text NULL`, option JSONB NOT NULL default `{}`, explicit overrides NULL, `is_default bool NOT NULL`, timestamps | unique `sku`; max one default variant per product via partial unique index | `product_id`, partial default index, availability |
| `product_categories` | F | `product_id uuid NOT NULL`, `category_id uuid NOT NULL`, `is_primary bool NOT NULL` | composite PK; max one primary category per product | `category_id`, partial primary index |
| `product_media` | F | `id uuid PK`, `product_id uuid NOT NULL`, `variant_id uuid NULL`, `storage_path text NOT NULL`, `media_type text NOT NULL`, `alt_ar text NULL`, `alt_en text NULL`, `sort_order int NOT NULL` | unique storage path; type check | `(product_id,sort_order)`, `variant_id` |
| `prices` | F | `id uuid PK`, `variant_id uuid NOT NULL`, `currency char(3) NOT NULL`, `amount_minor bigint NOT NULL`, `compare_at_minor bigint NULL`, validity timestamps NULL, `is_active bool NOT NULL` | nonnegative amounts; only one active overlapping retail price per variant/currency | `(variant_id,currency,is_active)`, validity |

### Cart and orders

| Table | Phase | Key fields and nullability | Constraints | Index candidates |
|---|---|---|---|---|
| `carts` | F | `id uuid PK`, `user_id uuid NULL`, `guest_token_hash text NULL`, `status text NOT NULL`, `currency char(3) NOT NULL`, `expires_at timestamptz NOT NULL`, timestamps | exactly one owner mechanism; unique `guest_token_hash`; active cart uniqueness per user by partial index | `user_id`, `guest_token_hash`, `expires_at` |
| `cart_items` | F | `id uuid PK`, `cart_id uuid NOT NULL`, `variant_id uuid NOT NULL`, `quantity numeric NOT NULL`, timestamps | unique `(cart_id,variant_id)`; quantity > 0 | `cart_id`, `variant_id` |
| `orders` | F | `id uuid PK`, `order_number text NOT NULL`, `user_id uuid NULL`, guest email/phone NOT NULL when user absent, `status text NOT NULL`, currency/totals NOT NULL, address snapshots JSONB NOT NULL, policy snapshot JSONB NOT NULL, timestamps | unique `order_number`; amount checks; owner/contact check | `user_id`, `status`, `created_at`, normalized guest email |
| `order_items` | F | `id uuid PK`, `order_id uuid NOT NULL`, `variant_id uuid NULL`, product/SKU/name/price snapshots NOT NULL, `quantity numeric NOT NULL`, totals NOT NULL | quantity > 0; nonnegative amounts | `order_id`, `variant_id` |
| `order_events` | F | `id uuid PK`, `order_id uuid NOT NULL`, `event_type text NOT NULL`, `from_status text NULL`, `to_status text NULL`, `actor_id uuid NULL`, `note text NULL`, `created_at NOT NULL` | append-only | `(order_id,created_at)`, `event_type` |

### RFQ and flooring

| Table | Phase | Key fields and nullability | Constraints | Index candidates |
|---|---|---|---|---|
| `quote_requests` | F | `id uuid PK`, `reference_number text NOT NULL`, `user_id uuid NULL`, contact fields NOT NULL, `request_type text NOT NULL`, `status text NOT NULL`, `assigned_to uuid NULL`, `source text NOT NULL`, timestamps | unique `reference_number`; status/type checks | `status`, `assigned_to`, `created_at`, `user_id` |
| `quote_request_items` | F | `id uuid PK`, `quote_request_id uuid NOT NULL`, `variant_id uuid NULL`, product/SKU/name snapshot fields NULL, `quantity numeric NULL`, `notes text NULL` | item requires variant or descriptive name/notes | `quote_request_id`, `variant_id` |
| `quote_request_events` | F | `id uuid PK`, `quote_request_id uuid NOT NULL`, event/status/actor fields, `created_at NOT NULL` | append-only | `(quote_request_id,created_at)` |
| `quote_attachments` | F | `id uuid PK`, `quote_request_id uuid NOT NULL`, `storage_path text NOT NULL`, file metadata NOT NULL, `uploaded_by uuid NULL`, timestamps | unique storage path; size/type checks at trusted boundary | `quote_request_id` |
| `flooring_presets` | F | `id uuid PK`, `flooring_variant_id uuid NULL`, `version int NOT NULL`, unit coverage and waste limits NOT NULL, rounding mode NOT NULL, effective dates, `is_active NOT NULL` | unique `(flooring_variant_id,version)`; valid percentage/coverage checks | active/effective lookup |
| `flooring_calculations` | F | `id uuid PK`, `user_id uuid NULL`, `preset_id uuid NOT NULL`, `preset_version int NOT NULL`, `inputs jsonb NOT NULL`, `applied_snapshot jsonb NOT NULL`, `estimated_area numeric NOT NULL`, `estimated_quantity numeric NOT NULL`, `quote_request_id uuid NULL`, timestamps | positive outputs; max one linked quote as designed | `user_id`, `quote_request_id`, `created_at` |

### Content, configuration and audit

| Table | Phase | Key fields and nullability | Constraints | Index candidates |
|---|---|---|---|---|
| `pages` | F | `id uuid PK`, `page_key text NOT NULL`, `status text NOT NULL`, timestamps | unique `page_key` | `status` |
| `page_translations` | F | `page_id uuid NOT NULL`, `locale text NOT NULL`, title/body/SEO fields | unique `(page_id,locale)` | `locale` |
| `site_settings` | F | `key text PK`, `value jsonb NOT NULL`, `value_type text NOT NULL`, `is_public bool NOT NULL`, timestamps | approved key registry and schema validation | `is_public` |
| `shipping_zones` | F | `id uuid PK`, `code text NOT NULL`, names, `status NOT NULL` | unique code | `status` |
| `contact_methods` | F | `id uuid PK`, `channel text NOT NULL`, `value text NOT NULL`, `is_active bool NOT NULL`, `priority int NOT NULL` | channel/value validation | `(is_active,priority)` |
| `audit_logs` | F | `id uuid PK`, `actor_id uuid NULL`, `actor_role text NULL`, `action text NOT NULL`, `target_type text NOT NULL`, `target_id uuid NULL`, before/after JSONB NULL, `created_at NOT NULL` | append-only; action naming convention | `(target_type,target_id,created_at)`, `actor_id`, `action` |

## Deferred tables

| Table/domain | Phase | Reason deferred |
|---|---|---|
| `quotes`, `quote_versions`, approval chains | E | Foundation captures actionable RFQs; formal negotiated quotes are later |
| inventory locations, balances, movements, reservations | E | Foundation uses availability states without real-time stock accounting |
| shipments and installation visits/projects | E | deeper operational workflows are not required for first slices |
| fine-grained permissions tables | E | fixed functional roles are sufficient initially |
| notification deliveries and templates | E | basic direct notifications can be introduced with their feature |
| payment attempts/webhook events | S | introduced with real payment gateway |
| integration connections and sync logs | S | introduced with CRM/ERP/shipping integrations |
| advanced price lists and tier prices | S | Foundation uses retail pricing; negotiated B2B pricing is later |

## Delete behavior
- commercial/history tables: restrict or soft archive; never cascade-delete orders, RFQs, calculations or audit history.
- cart items may cascade with cart deletion after retention expiry.
- translations/media may cascade only when deleting a draft entity that has no commercial references.
- brands/categories referenced by products use restrict or nullable archival strategy.

## Migration gate
No migration may be written until:
1. this ERD is approved;
2. `docs/16-rls-access-matrix.md` is approved;
3. enum/check values and storage policies are converted into a migration execution plan.

