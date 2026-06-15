# 16 - RLS Access Matrix

## Scope and notation
This is the pre-policy access contract for Foundation tables.

- **Y:** permitted subject to conditions.
- **N:** denied.
- **T:** trusted server/database operation only.
- **Own:** user-owned records only.
- Staff roles must be active.
- `admin` is not the Supabase service role.
- The secret/service role is outside personas and may exist only in narrowly scoped server operations.
- Any persona/operation combination not explicitly permitted below is denied.

## Public catalog and content

| Table | Persona | SELECT | INSERT | UPDATE | DELETE | Conditions | Notes |
|---|---|---:|---:|---:|---:|---|---|
| brands/categories/translations/products/variants/media/prices | anon, customer, b2b_member | Y | N | N | N | active/published records; active public retail price according to visibility | hidden/B2B prices require separate protected read path |
| same | catalog_manager | Y | Y | Y | N | all non-deleted records | archive instead of delete |
| same | sales_agent, operations, content_editor, finance | Y | N | N | N | internal read only where job requires | finance price read allowed |
| same | admin | Y | Y | Y | Y* | destructive delete only for unreferenced drafts | commercial references restrict |
| same | tech_edge_support | Y | N | N | N | time-bound support role; masked sensitive internals | no bulk export |
| pages/page_translations | anon, customer, b2b_member | Y | N | N | N | published pages only | drafts hidden |
| same | content_editor | Y | Y | Y | N | content only | archive/publish permissions |
| same | admin | Y | Y | Y | Y* | unreferenced drafts only | audited |
| site_settings | anon, customer, b2b_member | Y | N | N | N | `is_public = true` only | never expose secrets |
| same | content_editor | Y | N | Y | N | approved content/contact keys only | domain-scoped update |
| same | admin | Y | Y | Y | N | validated key registry | audited |
| contact_methods | anon, customer, b2b_member | Y | N | N | N | active public methods only | values may be public |
| contact_methods | content_editor, admin | Y | Y | Y | N | validated channels | audited |
| shipping_zones | anon, customer, b2b_member | Y | N | N | N | active public zones only | rates/rules may be server-resolved |
| shipping_zones | operations, admin | Y | Y | Y | N | active/inactive management | audited |

## Identity and B2B

| Table | Persona | SELECT | INSERT | UPDATE | DELETE | Conditions | Notes |
|---|---|---:|---:|---:|---:|---|---|
| profiles | anon | N | N | N | N | - | profile creation via trusted trigger/action |
| profiles | customer, b2b_member | Own | N | Own | N | editable safe fields only | cannot edit staff role |
| profiles | staff roles | Y | N | N | N | minimum operational fields | sensitive fields limited by view/read model |
| profiles | admin | Y | T | Y | N | role assignment audited | user deletion handled through Auth workflow |
| profiles | tech_edge_support | Y | N | N | N | time-bound, masked | no role changes |
| organizations | anon/customer | N | N | N | N | customer gains access only via membership | - |
| organizations | b2b_member | Own | N | Own* | N | own organization; limited profile fields | commercial status not editable |
| organizations | sales_agent | Y | N | Y* | N | sales-owned commercial notes/status as approved | Foundation may expose all active organizations |
| organizations | admin | Y | T | Y | N | creation from approved application | audited |
| organization_members | b2b_member | Own | N | N | N | own organization membership | member management deferred |
| organization_members | sales_agent | Y | N | N | N | read for customer context | - |
| organization_members | admin | Y | T | Y | T | controlled membership workflow | audited |
| b2b_applications | anon | N | T | N | N | submission via trusted action | prevents arbitrary owner/status values |
| b2b_applications | customer | Own | T | Own* | N | may supply requested information before terminal status | status change server-controlled |
| b2b_applications | b2b_member | Own | N | N | N | historical own application | - |
| b2b_applications | sales_agent | Y | N | Y | N | review, assignment, notes and allowed transitions | transition function preferred |
| b2b_applications | admin | Y | Y | Y | N | all | approval atomic |
| b2b_applications | tech_edge_support | Y | N | N | N | masked/time-bound | no documents by default |

## Carts and orders

| Table | Persona | SELECT | INSERT | UPDATE | DELETE | Conditions | Notes |
|---|---|---:|---:|---:|---:|---|---|
| carts/cart_items | anon | N | T | T | T | opaque HttpOnly guest token via server action | no direct anon Data API access |
| carts/cart_items | customer, b2b_member | Own | Y | Own | Own | active cart only; eligibility rechecked | direct access may be narrowed to RPC |
| carts/cart_items | operations, sales_agent | N | N | N | N | no routine access | abandoned-cart access not Foundation |
| carts/cart_items | admin | Y | N | N | T | support/cleanup only | no manual commercial manipulation |
| orders/order_items/order_events | anon | N | T | N | N | guest order creation/tracking via trusted signed access | no broad anon policies |
| same | customer, b2b_member | Own | T | N | N | own authenticated orders; cancellation via trusted action if allowed | immutable items/events |
| same | operations | Y | N | T | N | all orders; allowed status transitions | items immutable |
| same | sales_agent | Y | N | T* | N | read all; limited review/contact actions | no totals editing |
| same | finance | Y | N | T* | N | totals/payment-related read; approved finance fields only | payment model later |
| same | admin | Y | T | T | N | trusted correction/transition only | audited |
| same | tech_edge_support | Y | N | N | N | time-bound, masked | no export |

## RFQ and flooring

| Table | Persona | SELECT | INSERT | UPDATE | DELETE | Conditions | Notes |
|---|---|---:|---:|---:|---:|---|---|
| quote_requests/items/events | anon | N | T | N | N | submit and track via trusted reference flow | no direct anon table access |
| same | customer, b2b_member | Own | T | Own* | N | add requested info before terminal state | status/event server-controlled |
| same | sales_agent | Y | N | T | N | review, assign and transition | events append-only |
| same | operations | Y | N | T* | N | operational notes/actions only | limited transitions |
| same | admin | Y | T | T | N | all | audited |
| same | tech_edge_support | Y | N | N | N | masked/time-bound | attachments excluded unless needed |
| quote_attachments | anon | N | T | N | N | signed upload flow after RFQ creation | private bucket |
| quote_attachments | customer, b2b_member | Own | T | N | T* | own RFQ; delete only before processing if allowed | signed URLs |
| quote_attachments | sales_agent, admin | Y | N | N | N | role + record access; signed URLs | no public URLs |
| quote_attachments | tech_edge_support | N* | N | N | N | explicit temporary escalation only | audit required |
| flooring_presets | anon, customer, b2b_member | Y | N | N | N | active/effective presets; only public-safe fields | formula internals may be server-resolved |
| flooring_presets | catalog_manager, admin | Y | Y | Y | N | versioned; never overwrite historical version | deactivate instead |
| flooring_calculations | anon | N | T | N | N | opaque reference/server flow | no broad access |
| flooring_calculations | customer, b2b_member | Own | T | N | N | own calculations | immutable result |
| flooring_calculations | sales_agent | Y | N | N | N | linked RFQ context | - |
| flooring_calculations | admin | Y | T | N | N | support/recompute creates new row | no overwrite |

## Audit

| Table | Persona | SELECT | INSERT | UPDATE | DELETE | Conditions | Notes |
|---|---|---:|---:|---:|---:|---|---|
| audit_logs | anon, customer, b2b_member | N | N | N | N | - | internal only |
| audit_logs | sales_agent, operations, catalog_manager, content_editor, finance | Y* | T | N | N | rows relevant to own domain/action | insertion only through trusted operations |
| audit_logs | admin | Y | T | N | N | all | append-only |
| audit_logs | tech_edge_support | Y* | N | N | N | time-bound incident scope | no export |

## Staff role summary
- `sales_agent`: RFQ, B2B and customer-context workflows.
- `operations`: orders, fulfillment settings and operational transitions.
- `catalog_manager`: catalog, media, pricing and flooring presets.
- `content_editor`: pages, translations and public contact content.
- `finance`: commercial totals and future payment/refund workflows.
- `admin`: role assignment, configuration and all trusted workflows.
- `tech_edge_support`: time-bound, read-mostly, masked support access; never a permanent super-admin.

Assignment fields are workflow filters in Foundation, not security isolation. Fine-grained "only assigned rows" policies may be introduced in Enhanced Operations.

## Storage path contract
- public product media: `products/{product_id}/{uuid}.{ext}`
- private RFQ attachments: `quotes/{quote_request_id}/{uuid}.{ext}`
- private B2B documents: `b2b/{application_id}/{uuid}.{ext}`
- future private projects: `projects/{project_id}/{uuid}.{ext}`

Bucket privacy, record ownership and signed URL issuance must agree with this matrix.

## Policy implementation gate
Before policy SQL:
1. convert every permitted cell into positive and negative tests;
2. verify Data API grants separately from RLS;
3. index ownership and policy predicate columns;
4. test UPDATE with required SELECT visibility;
5. keep security-definer functions out of exposed schemas.
