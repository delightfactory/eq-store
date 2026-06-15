# 05 - Data Model Draft

## Status
هذه خريطة مفاهيمية لقاعدة إنتاج حقيقية. لا تنشأ migrations قبل اعتماد خطة التنفيذ، لكن التصميم يستهدف Production Foundation MVP وليس mock backend.

The migration-level Foundation reference is `docs/15-foundation-erd.md`. Where this conceptual document is broader, the Foundation ERD controls initial scope.

## Modeling principles
- UUID identifiers and explicit timestamps.
- money stored as integer minor units plus currency where applicable.
- immutable commercial snapshots داخل orders وquotes.
- status history منفصل للعمليات المهمة.
- soft archive بدل حذف السجلات التجارية عند الحاجة.
- JSONB فقط للبيانات المرنة غير الأساسية؛ المواصفات القابلة للفلترة تحتاج نموذجًا منظمًا.
- indexes للـforeign keys والبحث وRLS والحقول التشغيلية.
- typed configuration with constraints; avoid uncontrolled JSON business logic.
- configuration versions/audit and transaction snapshots for commercially significant rules.

## Identity and organizations
- `profiles`: امتداد آمن لـAuth user.
- `organizations`: عميل شركة أو مركز.
- `organization_members`: المستخدمون وأدوارهم داخل المؤسسة.
- `b2b_applications`: طلبات الانضمام والمراجعة.
- `customer_addresses`: عناوين يملكها مستخدم أو مؤسسة.

Relationships:
- Auth user 1:1 profile.
- organization 1:N members and addresses.
- application may become organization after approval.

## Authorization and operations
- `roles`, `permissions`, `role_permissions`.
- `staff_role_assignments`.
- `audit_logs`.
- `staff_assignments` لملكية quote/lead/project عند الحاجة.

يمكن تبسيط RBAC عند الإطلاق، لكن لا تدمج صلاحيات الموظفين في حقول قابلة للمستخدم للتعديل.

## Catalog
- `categories`: hierarchy and publishing.
- `brands`.
- `products`: shared identity, content, status, persisted `selling_mode` and default capabilities.
- `product_variants`: SKU، options، availability and explicit selling-mode overrides.
- `product_media`.
- `product_documents`.
- `attribute_definitions`, `attribute_options`, `product_attribute_values`.
- `product_relations`: related، alternative، accessory، bundle component.

Product has many variants/media/documents/attributes. Category may be hierarchical. Variant may override selling mode and price eligibility.

## Pricing
- `price_lists`.
- `prices`: product/variant price by list and validity.
- `customer_groups`.
- `organization_price_lists`.
- `tier_prices` when approved.

Production Foundation MVP may use one retail list, while B2B application and organization-ready ownership exist from the start. Advanced negotiated price lists belong to later phases.

## Inventory
- `inventory_locations`.
- `inventory_balances`.
- `stock_movements`.
- `inventory_reservations`.

هذه المجموعة ليست شرطًا كاملًا للإطلاق إذا لم يوجد مصدر مخزون موثوق. عند غياب المخزون الحقيقي تستخدم availability states واضحة دون ادعاء لحظية.

## Cart and orders
- `carts`, `cart_items`.
- `orders`.
- `order_items`.
- `order_addresses`.
- `order_status_events`.
- `payments`, `payment_events`.
- `shipments`, `shipment_items`, `shipment_events`.

Order items preserve product name, SKU, variant, unit price, tax/discount allocation and quantity snapshots. Trusted totals are created at a privileged boundary.

## Requests, quotes, and leads
- `quote_requests`.
- `quote_request_items`.
- `quote_request_attachments`.
- `quote_request_events`.
- `quotes`.
- `quote_versions`.
- `quote_lines`.
- `quote_terms`.
- `quote_events`.
- optional `leads` if non-quote contacts require a shared pipeline.

A request captures original customer input. A sales quote is a separate commercial response and may have versions. Conversion to order must preserve source references.

## Flooring and projects
- `flooring_types` or catalog-linked flooring configuration.
- `calculator_presets`.
- `flooring_calculations`.
- `flooring_calculation_lines`.
- `project_requests`.
- `projects`.
- `project_items`.
- `project_media`.
- `installation_visits`.

Production Foundation MVP needs calculation inputs, formula version, configurable waste preset, estimated quantity and disclaimer reference. Final prices do not originate from the calculation.

## Content
- `pages`.
- `case_studies`.
- `case_study_media`.
- `articles`.
- `faqs`.
- `navigation_items`.
- `site_settings`.

## Typed configuration domains
- `commerce_settings`: currency، tax presentation، guest checkout، order review defaults.
- `selling_mode_policies`: capability resolution and thresholds.
- `shipping_zones`, `shipping_methods`, `shipping_rules`.
- `installation_options`, `installation_service_areas`.
- `flooring_calculator_presets`.
- `discount_rules`, `discount_approval_thresholds`.
- `product_statuses`, `order_statuses`, `quote_statuses`, `application_statuses`.
- `status_transitions`: from/to، required permission، terminal flag.
- `contact_methods`: channel، value/reference، availability، priority.
- `feature_flags`: controlled rollout only, not permanent domain logic.
- `content_locales` or translation-ready content fields.

Core status identifiers should be stable machine keys with editable labels and allowed transitions. Configuration writes require validation and audit.

## Configuration precedence
عند انطباقها:
1. system/domain default.
2. category or product policy.
3. variant override.
4. customer group or organization policy.
5. transaction-time resolved snapshot.

لا تطبق الواجهة precedence بنفسها؛ تطبق في domain/data layer موحدة.

## Notifications and integrations
- `notifications`.
- `notification_deliveries`.
- `webhook_events` with idempotency and processing status.
- `integration_connections` metadata without exposing secrets.

## Key unresolved decisions
- product vs variant price ownership.
- taxonomy depth and multi-category membership.
- inventory source and reservation needs.
- quote status model and approvals.
- tax and shipping calculation source.
- B2B price hierarchy.
- bilingual content model.
- project lifecycle depth.
- anonymous cart persistence and retention.

## Required pre-migration artifacts
- entity relationship diagram.
- field dictionary and enum/state definitions.
- RLS access matrix.
- retention and deletion rules.
- Initial Seed Data/reference-data strategy and replaceable Placeholder Business Data plan.
- migration and rollback plan.
- database tests for constraints, totals, transitions and policies.
