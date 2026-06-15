# 02 - Production Scope

## Scope rule
جميع المراحل Production-grade. كلمة MVP تحدد أول مجموعة قيمة قابلة للإطلاق، ولا تعني Demo أو Prototype أو جودة مؤقتة.

أي ميزة جديدة تصنف قبل التنفيذ. لا تنتقل ميزة بين المراحل دون قرار مكتوب يوضح القيمة والتكلفة والمخاطر والاعتماديات.

## Production Foundation MVP
منصة إطلاق حقيقية ذات أساس هندسي وتشغيلي وأمني كامل، مع أفضل الافتراضات المهنية وبيانات أولية قابلة للاستبدال.

### Premium public experience
- Arabic-first، RTL-first، mobile-first interface بجودة بصرية عالية.
- Home Page قوية تبيع قيمة EQ كحلول وتجهيزات.
- Catalog/Shop مع categories، search، filters، sorting وpagination.
- Category landing pages مفيدة تجاريًا وليست grids فقط.
- Product Details قوية بالصور والمواصفات والوثائق والحالات.
- persisted selling modes and capability-driven CTAs.
- Cart للمنتجات المؤهلة للشراء المباشر.
- guest-friendly basic Checkout مع trusted totals للمنتجات المباشرة.
- structured Request Quote للمنتجات والمعدات والكميات والمشروعات.
- Flooring Calculator تقديرية، versioned وقابلة للتطوير، وتحول النتيجة إلى RFQ.
- B2B Application حقيقية مع review status وإدارة أساسية.
- Solutions، Center Setup، Case Studies، Contact، Support والسياسات الأساسية.
- قابلية إضافة الإنجليزية لاحقًا في content model وlayout دون إلزام إطلاق ثنائي اللغة.

### Production admin dashboard
- dashboard overview and actionable queues.
- products، variants، categories، brands، media and publishing.
- selling modes، price visibility and product availability.
- orders، order details، statuses and history.
- quote requests، assignment، statuses، notes and attachments.
- B2B applications and approval/rejection workflow.
- page content، navigation، contact details and basic site settings.
- configuration for flooring presets، shipping zones، installation options، contact methods and allowed statuses to the approved depth.
- role-aware navigation and actions; admin ليس مجموعة جداول مزدحمة فقط.

### Real backend and security foundation
- production Supabase schema and migrations.
- Supabase Auth for customers/staff where required.
- RLS and tested access policies from the beginning.
- RBAC and least-privilege staff capabilities.
- public/private Storage buckets and policies.
- signed access for protected files.
- server/database validation for sensitive operations.
- audit logs for privileged and commercially significant changes.
- immutable order/quote snapshots.
- seed/reference strategy using Initial Seed Data and replaceable Placeholder Business Data.
- monitoring، error handling، analytics events، backup and rollback readiness.

### Production quality gates
- strict TypeScript.
- reusable design system and feature-based architecture.
- automated tests for critical rules and RLS.
- responsive and browser QA.
- WCAG 2.2 AA target for critical flows.
- Core Web Vitals targets and image performance.
- secure configuration and secret handling.
- no mock-only path that differs from production behavior.

### Deliberate limits
- external payment gateway may be deferred, but order submission and payment-method configuration are real.
- external shipping provider may be deferred, but shipping zones/options and review-required behavior are real.
- inventory can begin with controlled availability rather than real-time multi-warehouse sync.
- quote revisions and approval chains remain basic here.
- flooring output remains non-binding and sales-reviewed.

## Enhanced Operations MVP
- advanced quote authoring، versions، terms، expiration، PDF and customer acceptance.
- approval chains for discounts، quotes، refunds and sensitive changes.
- expanded staff roles، delegation، workload ownership and escalation.
- deeper shipping rules، heavy-item handling، delivery tracking and installation workflows.
- advanced inventory balances، movements، reservations، purchase/arrival visibility and multi-location support.
- project records، site visits، installation scheduling and media.
- advanced B2B organization members، reorder and negotiated operational terms.
- stronger operational reports، saved views، exports and service-level monitoring.
- enhanced notification templates and delivery tracking.

## Scale & Integrations Phase
- production payment gateways and verified webhooks.
- shipping carrier integrations.
- CRM، ERP and accounting integrations.
- advanced B2B price lists، tier pricing، credit limits and negotiated terms.
- advanced analytics، attribution، dashboards and data warehouse exports.
- marketing automation، lifecycle messaging and campaign integrations.
- multilingual launch and international commerce when approved.
- advanced search، recommendations، loyalty and promotion engine.
- PWA/offline field workflows where justified.

## Production Foundation acceptance
لا تعتمد المرحلة الأولى إلا إذا:
- تعمل الرحلات العامة والإدارية فوق backend حقيقي.
- يمكن تغيير البيانات والإعدادات المعتمدة دون تعديل UI code.
- selling mode يفرض السلوك من قاعدة البيانات إلى الإدارة والواجهة.
- checkout وRFQ وB2B Application تحفظ سجلات صحيحة وقابلة للمتابعة.
- RLS/RBAC/Storage policies مختبرة.
- لا توجد بيانات placeholder مضللة أو أسرار أو أفعال إدارية غير محمية.
- التجربة ممتازة بالعربية وعلى الموبايل والديسكتوب.
