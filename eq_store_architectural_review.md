# تقرير المراجعة المعمارية المستقلة — EQ Store
**المراجع:** Senior Product / Engineering / UX Reviewer  
**التاريخ:** 15 يونيو 2026  
**الملفات المراجعة:** AGENTS.md · README_HOW_TO_USE.md · docs/00→08 · docs/12 · docs/13 · skills/×4  
**الحالة:** Gate 1 — لا يوجد كود تطبيق بعد

---

## أولاً — Executive Review

> **الحكم: شبه جاهز — مع فجوات محددة يجب سدّها قبل أول commit كود**

المشروع في وضع تخطيطي أفضل بكثير من المعدل المعتاد لهذا النوع من المشاريع. الرؤية صحيحة، وقواعد العمل موثقة بعناية، والمعمارية مقبولة في جوهرها. لكن هناك فجوات في التحديد التشغيلي وقرارات معلقة قد تسبب تعقيدًا غير مبرر أو تراجعًا في الجودة إذا بدأ التنفيذ قبل سدّها.

**التفصيل:**
- الرؤية ✅ صحيحة ومحمية بوضوح
- AGENTS.md ✅ قوي جدًا كحارس قواعد
- نموذج البيانات ⚠️ خريطة مفاهيمية ممتازة لكنها بدون ERD أو RLS matrix فعلية
- المعمارية التقنية ✅ مناسبة للـ stack مع ملاحظات
- SEO / Rendering ⚠️ قرار SSR صحيح لكنه معلق على hosting لم يُحدد
- تجربة المستخدم ⚠️ المعايير قوية لكن لا يوجد wireframe أو design token أو component catalogue
- الأمن ✅ سياسة واضحة لكن بدون اختبارات أو RLS matrix مكتوبة
- خطة التنفيذ ⚠️ 11 مرحلة ضخمة بدون تقديرات أو تفكيك أولي

---

## ثانيًا — What is Strong (نقاط القوة)

### 1. الرؤية المنتجية واضحة ومحمية
AGENTS.md يمنع بوضوح تحويل المشروع إلى demo أو متجر عادي. هذه حماية نادرة في مشاريع من هذا النوع وتستحق التقدير.

### 2. نموذج selling_mode مفكّر فيه جيدًا
الفصل بين `buy_now / request_quote / contact_sales / hybrid` مع capability object ناتج (`can_add_to_cart`, `can_checkout`, etc.) هو أحد أقوى القرارات في التصميم. يحمي السلة والـcheckout من أخطاء تجارية جسيمة.

### 3. فصل طبقة الـ business rules عن الـ UI
المطالبة الصريحة بأن الـ UI ترسم capabilities محسوبة من domain layer وليس conditionals في JSX هي ممارسة هندسية ممتازة، وموثقة بشكل لا يترك مجالاً للتفسير.

### 4. نموذج البيانات المفاهيمي شامل
تغطية catalog + pricing + inventory + orders + quotes + flooring + B2B + content + config tables في وثيقة واحدة متماسكة. الفصل بين `quote_requests` و`quotes` و`orders` كيانات مستقلة قرار صحيح.

### 5. معايير الأمن صريحة وشاملة
RLS as deny-by-default، عدم استخدام service role في المتصفح، private storage للمرفقات، audit logs للعمليات الحساسة — كلها متطلبات مكتوبة وليست نوايا مفتوحة.

### 6. خارطة طريق هندسية منطقية الترتيب
ترتيب المراحل 0→10 يحترم الأولويات: domain architecture قبل schema، schema قبل UI، design system قبل features. هذا الترتيب يمنع الديون التقنية الأكثر شيوعًا.

### 7. سجل الافتراضات واضح ومنضبط
الفصل بين Confirmed / Assumed / Client Validation Required ويضمن عدم تحول الافتراض إلى حقيقة تصميمية. هذه نقطة قوة نادرة.

### 8. ADR الخاصة بـ React Router Framework Mode مدروسة
رفض SPA-only لأسباب SEO صحيح. شرح الـ rejected alternatives مع أسبابه يعكس تفكيرًا معماريًا جادًا.

---

## ثالثًا — Critical Gaps (الفجوات الحرجة)

> هذه نقاط يجب حلها **قبل أول سطر كود تطبيق**

### Gap 1: Hosting runtime لم يُحدد — وهذا يحجب كل شيء
**المشكلة:** ADR-02 يختار React Router Framework Mode مع `ssr: true` لكن يشير صراحةً إلى أن "production hosting runtime and React Router adapter must be approved before scaffolding." هذا القرار معلق.

**الخطر:** اختيار adapter خاطئ (Vercel vs Cloudflare Workers vs Node.js) سيؤثر على:
- كيفية إنشاء Supabase SSR client
- طريقة تعامل route loaders مع cookies
- حدود streaming وedge runtimes
- حتى حجم bundle المسموح به

**المطلوب:** قرار مكتوب بـ hosting target واحد قبل `npx create-react-router`.

---

### Gap 2: لا يوجد ERD حقيقي — الـ schema conceptual فقط
**المشكلة:** doc 05 هو خريطة مفاهيمية ممتازة لكن بدون:
- علاقات مرسومة (1:1، 1:N، N:M)
- أنواع الحقول الفعلية
- nullable vs NOT NULL decisions
- unique constraints
- index strategy مكتوبة

**الخطر:** بدون ERD، كل migration هي تخمين. أول schema conflict ستكتشفه في Phase 7 عند checkout، وستحتاج rewrites مؤلمة.

**المطلوب:** ERD فعلي (حتى في Markdown أو draw.io) قبل أول `supabase migration new`.

---

### Gap 3: RLS Access Matrix غائبة كلياً
**المشكلة:** doc 06 تضع سياسة أمان ممتازة لكن بدون matrix تحدد:
- كل جدول
- كل persona (anon / customer / b2b_member / sales_agent / admin / etc.)
- كل operation (SELECT / INSERT / UPDATE / DELETE)
- حالة مسموح / محظور / مقيد

**الخطر:** هذا النوع من المشاريع يُبنى وتُفتح في RLS لاحقًا "للسرعة" ثم لا تُغلق أبدًا. أو تُكتب سياسات خاطئة تسمح لعميل برؤية بيانات عميل آخر.

**المطلوب:** RLS matrix مكتوبة كجزء لا يتجزأ من Phase 4 قبل أي migration.

---

### Gap 4: قرار bilingual content model معلق
**المشكلة:** doc 08 يطرح السؤال: "هل الإطلاق عربي فقط أم ثنائي اللغة؟" وdoc 02 يقول "قابلية إضافة الإنجليزية لاحقًا في content model." لكن لا يوجد قرار مكتوب بنموذج المحتوى.

**الخطر:** خياران رئيسيان لكليهما تبعات schema جذرية:
- **نموذج أ:** حقول `name_ar / name_en` في كل جدول → بسيط لكن يضاعف الحقول
- **نموذج ب:** جدول translations منفصل → مرن لكن أكثر تعقيدًا في queries

اختيار الخاطئ الآن يعني migration ضخم لاحقًا عند إضافة الإنجليزية.

**المطلوب:** قرار schema قبل كتابة أي migration.

---

### Gap 5: Anonymous cart — لا قرار واضح
**المشكلة:** doc 05 يذكر "anonymous cart persistence and retention" كـ unresolved decision. لكن cart هي جزء أساسي من checkout flow في Phase 7.

**الخطر:** بدون قرار مبكر:
- هل تُحفظ في `localStorage` (تضيع عند تغيير جهاز)؟
- أم في `carts` table بدون auth (تحتاج RLS خاص لـ anon)
- وكيف تُدمج عند تسجيل الدخول لاحقًا؟

**المطلوب:** قرار مكتوب بآلية anonymous cart واضح قبل Phase 7.

---

### Gap 6: لا يوجد design token system أو component catalogue
**المشكلة:** doc 04 يضع معايير UX ممتازة لكن بدون:
- color palette فعلية (hex / HSL values)
- typography scale محددة (font family, sizes, weights)
- spacing scale
- component states مرئية

**الخطر:** كل developer سيبني بأسلوبه مما يؤدي إلى تشتت بصري يكسر premium positioning.

**المطلوب:** قبل Phase 5 (Engineering Foundation)، يجب تحديد design tokens في ملف CSS variables وTailwind config، حتى كـ minimal set.

---

### Gap 7: SEO strategy لـ dynamic catalog غير محددة
**المشكلة:** الـ SSR مُختار بشكل صحيح لكن:
- كيف تُولَّد `<meta>` لـ product pages؟
- هل هناك `sitemap.xml` dynamic؟
- كيف تُعالج canonical URLs للـ variants؟
- ما خطة `robots.txt` للـ admin routes؟

هذه قرارات يجب أن تُبنى في route module من البداية، ليس تُضاف لاحقًا.

**المطلوب:** SEO specifications ضمن Phase 2 (Information Architecture) وليس Phase 10.

---

### Gap 8: مسار الـ Admin مبهم في بنية الملفات
**المشكلة:** ADR-03 يقترح `features/admin/` لكن Admin هو نصف حجم المنصة تقريبًا. خلط admin كـ feature واحدة مع catalog + commerce + quotes + B2B admin سيخلق feature folder ضخمة غير قابلة للإدارة.

**المطلوب:** Admin feature structure يجب أن تكون مُفصّلة بنفس مستوى تفصيل الـ public features.

---

## رابعًا — Overengineering Risks (مخاطر التعقيد الزائد)

### OE-1: 11 مرحلة تنفيذ قبل أول feature
الخارطة 0→10 ممتازة كإطار تفكير، لكنها كخطة تنفيذ حرفية ستجعل عرض أي شيء يعمل يستغرق شهورًا. هذا يضر بثقة العميل ويصعّب الـ feedback المبكر.

**التوصية:** دمج Phase 1+2 (Domain + IA) معًا، ودمج Phase 3+5 (Design System + Engineering Foundation) في sprint واحد. الهدف: أول page تعمل على Supabase حقيقي بسرعة أكبر.

---

### OE-2: نموذج البيانات المفاهيمي أكبر من Production Foundation MVP
كيانات مثل `invoice_visits`, `project_media`, `webhook_events`, `notification_deliveries`, `integration_connections` ذُكرت في data model رغم أنها تنتمي لـ Enhanced Operations أو Scale Phase.

**التوصية:** تصنيف كل جدول صراحةً: Foundation MVP / Enhanced Ops / Scale. مطلوب قبل schema design لتجنب migration ضخم لا فائدة منه في البداية.

---

### OE-3: TanStack Query + Route Loaders قد يتعارضان
doc 12 يقول: "route loaders for route-critical data" و "TanStack Query for long-lived client server-state." هذا صحيح نظريًا لكن في التطبيق يحتاج قاعدة واضحة جدًا وإلا سيحدث state duplication.

**التوصية:** وثيقة قصيرة تحدد: "متى أستخدم loader؟ ومتى أستخدم useQuery؟" مع أمثلة محددة (product page = loader, admin order list = TanStack Query).

---

### OE-4: RBAC permissions كـ capabilities قد يكون أعقد مما تحتاجه Phase 1
بناء نظام `quotes.assign` و`orders.update_status` كـ capabilities منفصلة ممتاز للمدى البعيد لكنه مكلف في البداية.

**التوصية:** ابدأ بـ role-based checks بسيطة (customer / staff / admin) مع تصميم يسمح بإضافة fine-grained capabilities لاحقًا. لا تبنِ permissions engine كاملة قبل أن يطلبها العميل.

---

### OE-5: quote_versions في Foundation MVP
ذُكرت `quote_versions` في data model. هذا تعقيد Enhanced Operations. في Foundation MVP القبول بـ single quote per request يكفي.

**التوصية:** ابدأ بـ `quotes` بدون versioning. الـ schema يجب أن يسمح بإضافة الـ versioning لاحقًا بدون breaking changes لكن لا تبنيه الآن.

---

## خامسًا — Underengineering Risks (مخاطر التبسيط الزائد)

### UE-1: لا يوجد Error Boundary Strategy مكتوبة بما يكفي
doc 12 يذكر "root and route-level error boundaries" لكن بدون تفصيل:
- ما الفرق بين 404 وpermission denied وserver error في التجربة؟
- كيف تتعامل loaders مع Supabase network failures؟
- ما الذي يصل للمستخدم مقابل ما يُسجَّل في observability؟

هذا ليس تفصيلًا ثانويًا، هو جزء من premium UX مطلوب في كل شاشة.

---

### UE-2: سياسة الـ Guest Checkout غير محسومة
doc 04 يقول "guest checkout افتراضيًا ما لم يمنع قرار تجاري معتمد." لكن:
- هل guest order يحتاج email؟ وكيف يتتبعه العميل لاحقًا؟
- هل يمكن تحويل guest إلى account بعد الطلب؟
- هل guest يرى quote status؟

هذه قرارات تؤثر على schema وauth وUX ويجب حسمها قبل Phase 7.

---

### UE-3: سياسة الـ Inventory الأولية تحتاج تحديدًا أوضح
"استخدام availability states واضحة دون ادعاء لحظية" صحيح كمبدأ، لكن:
- ماذا يحدث عند إضافة منتج للسلة ثم نفاد المخزون قبل checkout؟
- هل يُمنع الإضافة مسبقًا أم تُظهر رسالة عند checkout؟
- من يحدّث availability؟ Admin فقط أم trigger عند Order confirmation؟

هذه الحالات الحدية ستُواجهك في Phase 7 وتحتاج قرارًا مكتوبًا.

---

### UE-4: نموذج الـ Flooring Calculator يحتاج تفصيلًا في formula versioning
"store formula version in preset" مذكور لكن:
- هل الـ calculation يُخزن output فقط أم input + applied_preset_id + output؟
- ماذا يحدث لـ calculations قديمة عند تغيير preset؟
- هل العميل يرى الـ version في الـ RFQ؟

الجواب يؤثر على schema وهو ليس تفصيلًا يمكن تأجيله.

---

### UE-5: الـ WhatsApp Integration غير مُعرَّفة تقنيًا
المشروع يذكر WhatsApp كـ follow-up channel مرارًا لكن لا يوجد تفصيل:
- هل هي WhatsApp Business API أم رابط wa.me بسيط؟
- كيف تحمل reference number؟
- هل تُفتح بعد حفظ RFQ أم قبله؟

هذا يؤثر على UX flow وحتى على privacy requirements.

---

### UE-6: ضعف تعريف Admin Role Hierarchy
الأدوار المذكورة (sales_agent / operations_agent / catalog_manager / etc.) جيدة لكن:
- هل كل agent يرى فقط ما assign إليه أم كل السجلات؟
- هل يوجد manager فوق sales_agent يعتمد العروض؟
- من يعطي الأدوار للموظفين؟

هذه قرارات تنتمي لـ doc 06 وتؤثر على RLS وAdmin UX وتحتاج إجابات.

---

## سادسًا — Architecture Recommendations (التوصيات المعمارية)

### Rec-1: أضف ADR-17 لـ Hosting Runtime (الأولوية: حرجة)
```
ADR-17: Hosting and SSR Adapter
Decision: [Vercel | Cloudflare Pages | Fly.io | Node.js custom]
Adapter: [@react-router/vercel | cloudflare | node]
Reason: يحكم على كل server-side pattern في المشروع
```
لا تبدأ scaffold قبل هذا القرار.

---

### Rec-2: اعتمد "Vertical Slice" لأول feature بدلاً من بناء الطبقات أفقيًا
بدلاً من بناء كل domain layer ثم كل data layer ثم كل UI layer، ابنِ feature واحدة كاملة عمودياً (مثال: Product Details Page) عبر كل الطبقات كـ reference implementation. ثم اتبع نفس النمط في بقية الـ features.

هذا يُثبت أن الـ architecture تعمل قبل الاستثمار الكامل فيها.

---

### Rec-3: حدّد حدود Supabase Edge Functions بوضوح أكبر
doc 12 يقول Edge Functions لـ "secret-bearing third-party integrations." هذا صحيح. لكن أضف:

| العملية | Where |
|---|---|
| order total calculation | Database Function (PL/pgSQL) |
| cart eligibility re-check | Database Function |
| email notification | Edge Function |
| WhatsApp message trigger | Edge Function |
| payment session creation | Edge Function |
| signed URL generation | Database Function أو Edge Function |

بدون هذا التحديد ستجد edge functions تكبر لتحتوي منطق business.

---

### Rec-4: ضع constraint على حجم features/admin
اقترح تقسيم `features/admin/` إلى:
```
features/admin/
  catalog/       ← products, variants, categories, brands
  commerce/      ← orders, carts, payments
  quotes/        ← rfq, quotes, assignments
  b2b/           ← applications, organizations
  content/       ← pages, case studies, settings
  configuration/ ← selling modes, shipping, flooring, statuses
  identity/      ← staff, roles, audit logs
```
بدون هذا التقسيم المسبق سينمو `features/admin/` ليصبح غير قابل للإدارة.

---

### Rec-5: ضع قاعدة واحدة للـ Data Fetching في كل route
```
Rule:
- SSR route with public data + SEO → loader only
- Admin grid with pagination/filters → TanStack Query
- Mutation (form submit) → route action
- Real-time updates (order status) → TanStack Query with polling or Supabase realtime
```

---

### Rec-6: اعتمد Zod schemas كـ single source of truth
```
1. نفس Zod schema يُستخدم في:
   - client-side validation (React Hook Form)
   - server action validation
   - database function input validation (via Edge Function)
2. لا تكتب validation logic مرتين
3. خطأ validation من server يُعاد تعيينه لحقل محدد في form
```

---

## سابعًا — UI/UX Recommendations (توصيات تجربة المستخدم)

### UX-1: حدّد الـ Visual Identity قبل أول component
المطلوب فعلياً قبل كتابة أول Tailwind class:
```css
/* design-tokens.css */
--color-primary: ...      /* industrial dark teal or charcoal? */
--color-accent: ...       /* warm amber or electric blue? */
--color-surface: ...
--color-border: ...
--font-arabic: 'Cairo' or 'IBM Plex Arabic' or 'Noto Kufi'
--font-scale-base: 16px
--radius-sm: 4px
--radius-md: 8px
--space-unit: 4px
```
بدون هذا، "modern industrial premium" تبقى نية لا تصميم.

---

### UX-2: Product Card — الحالات الحرجة يجب تصميمها مبكراً
كل product card يجب أن تغطي:
- `buy_now` مع سعر و"أضف للسلة"
- `request_quote` مع "اطلب عرض سعر" و`price_visibility = starting_from`
- `contact_sales` مع "تواصل مع المبيعات" و`price hidden`
- `hybrid` مع CTA أساسي وثانوي
- حالة `out_of_stock`
- حالة `archived/inactive` (لا تظهر للعامة)
- صورة مفقودة — placeholder محدد

هذه 7 حالات تغطيها بطاقة واحدة مُصممة جيدًا تحل 80% من مشاكل CTA.

---

### UX-3: RFQ Journey — الأكثر تأثيرًا تجارياً
أوصي بتصميم RFQ كـ multi-step form بمرحلتين فقط:
- **Step 1:** ماذا تريد (منتج + كمية + ملاحظات + مرفق)
- **Step 2:** بيانات التواصل + review + submit

لا تجعلها أكثر من خطوتين في Foundation MVP. التعقيد يقتل التحويل.

---

### UX-4: Flooring Calculator — تجربة جذابة لا تقنية
تصميمي الحاسبة كـ conversational UI:
1. "ما نوع الأرضية؟" → select بصور
2. "ما أبعاد المساحة؟" → input بسيط مع تبديل between م² و م×م
3. "نسبة الهالك" → slider مع قيمة default مشروحة
4. النتيجة: كمية تقديرية + disclaimer واضح + CTA كبير "اطلب عرض سعر"

---

### UX-5: Admin Dashboard — 3 أشياء تميّز Admin الاحترافي
1. **Work Queues** — مش جداول: "لديك 3 عروض أسعار تنتظر ردًا، أقدمها منذ 48 ساعة"
2. **Contextual Actions** — عند فتح طلب: أزرار الحالة المسموحة فقط (وليس dropdown بكل الحالات)
3. **Timeline على كل سجل** — كل order / quote / application يجب أن يكون له timeline مرئي

---

### UX-6: Mobile-First ليس Mobile-Compatible
3 نقاط تحكم:
- **Sticky bottom CTA** على صفحة المنتج: "أضف للسلة" أو "اطلب عرض سعر" يبقى مرئيًا دائمًا
- **Filter drawer** على catalog بدلاً من sidebar يأخذ نصف الشاشة
- **Admin على mobile**: focus على review وapproval فقط، ليس data entry

---

### UX-7: Arabic Typography — قرار لازم الآن
اختر font عربية واحدة قبل أي implementation. الاختيارات الموصى بها لـ B2B:
- **IBM Plex Arabic** — أكثر industrial وتقني
- **Cairo** — أكثر حيادية وقابلية للقراءة
- **Noto Kufi Arabic** — أكثر رسمية

لا تؤجل هذا القرار. Typography هي الـ visual foundation.

---

## ثامناً — Supabase / Security Recommendations

### Sec-1: اعتمد Local Supabase Development من البداية
```bash
supabase init
supabase start
```
لا تعمل مباشرة على Supabase cloud project حتى تكون migrations مستقرة. Local development يسرع iteration ويمنع schema drift.

---

### Sec-2: RLS — اكتب Tests قبل السياسات لا بعدها
```sql
-- نمط موصى به
BEGIN;
SET LOCAL ROLE anon;
-- اختبر أن customer لا يرى quotes الآخرين
SELECT * FROM quotes WHERE id != my_quote_id;
-- يجب أن ترجع 0 rows
ROLLBACK;
```
اكتب الـ test أولاً ثم اكتب السياسة لتُمرّره. هذا يمنع false sense of security.

---

### Sec-3: Database Functions للعمليات الذرية — لا negotiation
العمليات التالية يجب أن تكون داخل PostgreSQL Functions / transactions لا Edge Functions:
- `create_order()` — يحسب الإجمالي ويحجز المخزون ويُنشئ snapshot
- `submit_rfq()` — يحفظ items + attachments + initial event atomically
- `approve_b2b()` — ينشئ organization ويمنح pricing access atomically
- `transition_order_status()` — يتحقق من allowed transitions ويُسجل event

---

### Sec-4: Cookie-based Auth Session — لا localStorage
لـ SSR مع Supabase، استخدم `@supabase/ssr` مع cookie-based session:
```typescript
// server.ts
import { createServerClient } from '@supabase/ssr'
// cookies من request headers — لا window.localStorage
```
أي استخدام لـ localStorage للـ auth token هو ثغرة XSS.

---

### Sec-5: Storage Naming Convention من البداية
```
private/quotes/{quote_id}/{uuid}.{ext}
private/b2b/{application_id}/{uuid}.{ext}
private/projects/{project_id}/{uuid}.{ext}
public/products/{product_id}/{uuid}.webp
```
حدد هذه الـ paths قبل أول upload. لاحقًا صعب التغيير.

---

### Sec-6: Audit Log — لا تبنِ نظامًا معقدًا، ابنِ جدولاً بسيطًا يعمل
```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID,        -- from auth.uid()
  actor_role TEXT,
  action TEXT NOT NULL, -- 'order.status_changed'
  target_type TEXT,     -- 'order'
  target_id UUID,
  before_state JSONB,
  after_state JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```
المعقد يُؤجَّل إلى ما لا نهاية. البسيط يُبنى اليوم ويُكمَّل لاحقًا.

---

### Sec-7: Service Role Key — يجب ألا يصل للـ Client Bundle
في Vite، أي متغير `VITE_*` يصبح جزءاً من bundle. الـ Service Role Key يجب أن تكون فقط في:
- Edge Function environment
- Route action servers (.server.ts)
- لا في أي ملف يبدأ بـ VITE_

أضف lint rule أو gitignore check لهذا من اليوم الأول.

---

## تاسعاً — Pre-Code Checklist (قائمة الجاهزية)

هذه هي الأشياء التي يجب اعتمادها قبل `git init` وقبل أول سطر كود:

```
[ ] 1. تحديد hosting target و SSR adapter — ADR-17
[ ] 2. تحديد Supabase project/local strategy
[ ] 3. إنشاء ERD أولي بالعلاقات والأنواع وNOT NULL constraints
[ ] 4. كتابة RLS access matrix (جدول × persona × operation)
[ ] 5. حسم bilingual content model (حقول مزدوجة vs translations table)
[ ] 6. حسم anonymous cart strategy (localStorage vs DB row)
[ ] 7. حسم guest checkout policy (email required? order tracking?)
[ ] 8. تصنيف كل جدول في data model: Foundation MVP / Enhanced Ops / Scale
[ ] 9. تحديد design tokens: colors, typography, spacing baseline
[ ] 10. اختيار Arabic font واختباره مع محتوى عربي حقيقي
[ ] 11. كتابة قاعدة "متى loader؟ متى useQuery؟" بأمثلة
[ ] 12. كتابة feature execution plan template للـ features الكبيرة
[ ] 13. تحديد inventory availability model الأولي
[ ] 14. تحديد WhatsApp integration approach
[ ] 15. تثبيت Node version وpackage manager في .nvmrc وpackageManager
```

---

## عاشراً — Final Verdict

### هل تنصح ببدء التنفيذ؟

**نعم — لكن بعد 3 قرارات غير قابلة للتأجيل:**

#### القرار الأول (يوم 1): Hosting Runtime
اختر Vercel أو Cloudflare Pages أو Node.js قبل أي scaffold. هذا يحدد كيفية بناء كل route loader وSSR client. تجاهله يعني إعادة scaffold من الصفر لاحقًا.

#### القرار الثاني (أسبوع 1): ERD + RLS Matrix
ابنِ ERD أولياً لـ Foundation MVP tables فقط (ليس كل الـ schema). اكتب RLS access matrix بجانبه. هذان الوثيقتان هما مرجع كل migration.

#### القرار الثالث (أسبوع 1): Design Tokens
حدد 5 ألوان أساسية + font عربية + spacing scale قبل أول Tailwind class. هذا يمنع تشتت البناء البصري من أول يوم.

---

### الاقتراح التنفيذي

بعد الـ 3 قرارات أعلاه، ابدأ بـ **Reference Feature Sprint** مدته أسبوعان:

> ابنِ صفحة Product Details Page كاملة عمودياً:
> - Route loader يُحضر product من Supabase
> - Domain layer يحسب selling_mode capabilities
> - UI يعرض product info + selling-mode-driven CTA
> - RLS يمنع الوصول غير المصرح
> - Arabic RTL + mobile layout

هذا الـ sprint يُثبت:
- أن الـ architecture تعمل
- أن الـ Supabase integration سليمة
- أن الـ SSR/loaders تعمل مع الـ adapter المختار
- أن التصميم جيد وعملي

وبعده تنطلق الـ features الأخرى بثقة.

---

## ملاحظة نهائية للفريق

المشروع يمتلك أفضل نقطة انطلاق رأيتها لمشروع من هذا الحجم: رؤية واضحة، قواعد حارسة، فصل صارح بين الـ business rules والـ UI، وسياسة أمان حقيقية. هذا ليس مجاملة، هذا ما يمنع إعادة البناء من الصفر بعد 6 أشهر.

لكن الوثائق الممتازة لا تكتب الكود. ما يلي سيكشف مدى قوة الـ architecture في مواجهة الواقع: بيانات ناقصة، قرارات عميل متأخرة، edge cases في RLS، وضغط الوقت.

الفرق بين منصة احترافية ومنصة متوسطة ليس في الخطة — هو في الانضباط عند التنفيذ.

---

*تم إنتاج هذا التقرير بناءً على مراجعة كاملة لـ 13 وثيقة + 4 skills. لا يوجد كود تطبيق مراجعته. التقرير يعكس حالة Gate 1 بتاريخ 15 يونيو 2026.*
