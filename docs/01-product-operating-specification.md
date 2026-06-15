# 01 - Product Operating Specification

## Product classification
`Production-Grade Assumption-Driven Ecommerce Platform`

المنصة حقيقية وقابلة للإطلاق، وليست Demo أو Prototype أو mock catalog. الافتراضات تعوض نقص التفاصيل الحالية، لكنها لا تخفض معايير الهندسة أو الأمن أو البيانات أو تجربة المستخدم.

## Product definition
EQ Store منصة تجارة وحلول تشغيلية متخصصة، وليست متجرًا عامًا. المنتج يجمع:
- Ecommerce للمنتجات القياسية.
- B2B procurement للحسابات المعتمدة.
- Request Quotation للمعدات والكميات والمشروعات.
- Project Commerce للأرضيات وتجهيز المراكز والتركيب.
- Product Catalog غني بالمواصفات والمقارنات والوثائق.
- Equipment & Center Setup journeys تحول الاحتياج إلى طلب منظم.

## Business position
يجب أن تقدم المنصة EQ كشريك توريد وتجهيز وتشغيل للمراكز الاحترافية. القيمة ليست في كثرة بطاقات المنتجات، بل في مساعدة العميل على اتخاذ قرار موثوق، ثم توجيهه إلى مسار تجاري مناسب.

## Primary business outcomes
- زيادة المبيعات المباشرة للمنتجات المناسبة.
- التقاط طلبات عروض سعر مؤهلة بدل المحادثات غير المنظمة.
- زيادة فرص تجهيز المراكز والأرضيات.
- دعم العملاء المتكررين والجملة دون كشف أسعارهم للعامة.
- بناء مصدر حقيقة للطلبات والعروض والعملاء والمنتجات.
- رفع الثقة عبر المحتوى الفني والمشروعات والبيانات الواضحة.

## Customer groups
- زائر أو مشترٍ قطاعي.
- فني تركيب أو محترف يبحث عن أدوات محددة.
- مركز قائم يعيد الشراء أو يطور تجهيزاته.
- صاحب مركز جديد يحتاج حلًا متكاملًا.
- مؤسسة أو عميل جملة معتمد.
- مندوب مبيعات، عمليات، كتالوج، محتوى، مالية وإدارة.

## Commerce domains

### Retail commerce
بحث واكتشاف وشراء مباشر لمنتجات ذات سعر ومخزون وشحن قابلين للتحديد.

### Consultative commerce
معدات أو منتجات تحتاج تأكيد توافق أو توافر أو شحن أو شروط خاصة.

### Project commerce
أرضيات وتجهيز مراكز وباقات وتركيب تبدأ ببيانات المشروع وتنتهي بعرض قابل للمراجعة.

### B2B procurement
حسابات مؤسسات معتمدة، أعضاء وصلاحيات وأسعار وشروط وكميات خاصة.

## Core journeys
- Discover product -> evaluate -> select variant -> buy or request quote.
- Search by use case -> compare options -> choose the correct commercial path.
- Enter flooring measurements -> receive estimate -> submit enriched RFQ.
- Describe center setup need -> qualify lead -> assign sales owner -> prepare quote.
- Apply for B2B -> review -> approve -> grant organization access and pricing.
- Admin receives record -> validates -> assigns -> progresses status -> records outcome.

## Operating principles
- لكل منتج وvariant ذي صلة `selling_mode` محفوظ في قاعدة البيانات.
- الـCTA نتيجة قاعدة أعمال، وليس اختيارًا بصريًا.
- البيانات التجارية الموثوقة مصدرها قاعدة البيانات والعمليات الموثوقة.
- القواعد التجارية المتغيرة تدار عبر typed configuration وAdmin، لا داخل components.
- business rules وdata access وpresentation طبقات منفصلة.
- Initial Seed Data وPlaceholder Business Data قابلة للاستبدال دون إعادة بناء المنصة.
- الطلبات والعروض تحفظ snapshots تاريخية.
- الحالات لها transitions محددة وسجل زمني.
- WhatsApp وEmail قنوات اتصال، وليستا مصدر الحقيقة.
- كل شاشة تخدم مستخدمًا وهدفًا تجاريًا وقرارًا واضحًا.

## Success measures
يتم تثبيت الأهداف الرقمية مع EQ، لكن القياسات المطلوبة تشمل:
- Product view to add-to-cart rate.
- Checkout completion rate.
- RFQ start and completion rates.
- Flooring calculation to RFQ conversion.
- Quote response time and quote-to-order conversion.
- Search zero-result rate.
- B2B application approval and repeat-order rates.
- Average order and quote values.
- Operational backlog by status and owner.

## Non-goals
- Marketplace متعدد البائعين.
- ERP أو نظام محاسبي كامل.
- تسعير أرضيات نهائي آلي في Production Foundation MVP.
- كشف أسعار الجملة للعامة.
- إدارة ميدانية متقدمة لمشروعات التركيب قبل تثبيت العملية.
- اعتماد rendering architecture قبل فحص المشروع وتسجيل القرار.
- بناء واجهة عرض منفصلة عن backend حقيقي أو استخدام mock-only flows.

## Configurability contract
يجب أن تكون قابلة للتعديل دون تغيير مكونات العرض:
- price visibility and direct-purchase eligibility.
- selling modes and sales-review requirements.
- shipping zones and fulfillment options.
- installation required/optional/unavailable rules.
- flooring waste defaults and calculation presets.
- discount policies and approval thresholds.
- product، order، quote and application statuses and allowed transitions.
- contact methods and channel availability.
- page content، navigation، support details and feature flags.

التخصيص لا يعني استخدام JSON غير منضبط. تستخدم أعمدة typed وجداول متخصصة وconstraints، مع إعدادات عامة فقط للقيم العامة فعلًا.

## Definition of product quality
المنصة الناجحة يجب أن تكون مفيدة تجاريًا، قابلة للتشغيل من فريق EQ، آمنة، سريعة، قابلة للوصول، وقابلة للتوسع دون إعادة بناء جوهر الطلب والعرض والكتالوج.
