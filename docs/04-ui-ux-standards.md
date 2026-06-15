# 04 - UI/UX Standards

## Quality position
يجب أن تبدو EQ كشركة حلول وتجهيزات احترافية ذات خبرة، لا كقالب متجر صغير. الجودة تأتي من وضوح المحتوى، الصور الحقيقية، النظام البصري، التفاصيل التفاعلية والأداء، لا من الزخرفة.

هذه واجهة منصة إنتاج، وليست concept art أو prototype. كل شاشة يجب أن تعمل مع بيانات حقيقية، بيانات ناقصة، صلاحيات مختلفة، أحجام محتوى غير مثالية، وفشل الشبكة والخدمات.

Concrete visual tokens and component states are defined in `docs/17-design-tokens-and-visual-foundation.md`. One-off styles that conflict with those tokens require an explicit design decision.

## Mandatory principles
- Arabic-first.
- RTL-first using logical properties and direction-aware components.
- Mobile-first with deliberate tablet and desktop layouts.
- Modern industrial premium identity.
- WCAG 2.2 AA target for complete critical journeys.
- One obvious primary action per decision context.
- Realistic content and resilient layouts.
- Initial Seed Data and Placeholder Business Data must stress realistic lengths, states, and media ratios.
- Consistent loading, empty, validation, error, success, disabled, and permission states.

## Visual identity
- لوحة ألوان محايدة صناعية مع accent محدود ومعتمد.
- typography عربية واضحة بأوزان محدودة وسلم ثابت.
- مساحات بيضاء وتباين وهيكل بصري قوي.
- shadows وborders والحركة تستخدم لتوضيح الطبقات والحالة فقط.
- يمنع استخدام generic gradients الضعيفة، glass effects العشوائية، icon clutter، والـhero العام الذي لا يشرح قيمة EQ.
- يمنع generic copy والصفحات الشكلية التي لا تضيف قرارًا أو ثقة أو تحويلًا.

## Navigation and discovery
- بحث واضح ومستمر الوصول.
- taxonomy مبنية على نوع المنتج والاستخدام والحل.
- filters قابلة للفهم، قابلة للمسح، وتوضح النتائج النشطة.
- على الموبايل تستخدم filter/sort patterns مدمجة دون إخفاء الحالة.
- يدعم البحث الأخطاء الشائعة والمصطلحات العربية/الإنجليزية عند توفر البيانات.
- zero-results يقدم بدائل أو تصنيفات أو تواصلًا مناسبًا.

## Product cards
يجب أن تعرض:
- صورة عالية الجودة بنسبة ثابتة.
- الاسم والعلامة أو الفئة عند فائدتها.
- price أو `اطلب عرض سعر` دون غموض.
- variant/availability summary عند الحاجة.
- badge وظيفية فقط.
- CTA متوافقًا مع selling mode.

يمنع ازدحام البطاقة بالمواصفات أو CTA متعددة متساوية أو badges تسويقية غير موثقة.

## Product details
- gallery مستقرة وسريعة مع alt text.
- title، SKU، selling mode، availability والـCTA فوق الطية بوضوح.
- فوائد واستخدامات منفصلة عن المواصفات الفنية.
- variants مع disabled/unavailable states مفهومة.
- shipping، warranty، package contents، documents وrelated products حيث تنطبق.
- sticky mobile action لا يغطي المحتوى أو focus.

## RFQ experience
- مسار قصير ومطمئن مع progressive disclosure.
- يوضح لماذا تُطلب كل معلومة الحساسة أو غير المعتادة.
- يحفظ الإدخال أثناء الأخطاء والتنقل.
- يسمح بمنتجات متعددة، قياسات، ملاحظات ومرفقات وفق السياق.
- يعرض review summary قبل الإرسال.
- النجاح ينتج reference number وخطوة تالية وزمن استجابة متوقع بعد اعتماده.
- WhatsApp follow-up يحمل reference وليس بديلًا عن حفظ الطلب.

## Flooring calculator
- إدخال الطول والعرض أو المساحة الإجمالية.
- اختيار نوع الأرضية من بيانات معتمدة.
- waste percentage واضحة وقابلة للتعديل ضمن حدود.
- نتيجة كمية تقديرية مع تفسير الوحدة والتقريب.
- CTA لتحويل النتيجة كاملة إلى RFQ.
- disclaimer ظاهر: النتيجة والسعر غير نهائيين ويخضعان لمراجعة المبيعات والموقع والشحن والتركيب.

## Checkout
- guest checkout افتراضيًا ما لم يمنع قرار تجاري معتمد.
- أقل عدد حقول ممكن دون فقد بيانات التشغيل.
- التكلفة والرسوم المعروفة تظهر مبكرًا.
- لا يفقد المستخدم السلة أو البيانات عند خطأ قابل للاسترداد.
- ملخص واضح قبل التأكيد ومنع الإرسال المكرر.

## Admin UX
- عملي وكثيف بقدر الحاجة، لا زخرفي ولا مزدحم.
- يجمع overview، queues، detail views، timelines، filters وcontextual actions؛ لا يختزل الإدارة في جداول CRUD.
- filters وsearch وsaved views أو pagination وفق حجم البيانات.
- حالات وowners وnext action واضحة.
- destructive actions تتطلب confirmation مناسبًا.
- bulk actions محدودة وآمنة.
- permission denied وconflict states واضحة.
- mobile supports urgent review، بينما الأعمال الجدولية الثقيلة تحسن للديسكتوب دون كسر الموبايل.

## Accessibility
- semantic landmarks and heading order.
- keyboard-complete critical flows.
- visible, unobscured focus.
- target sizes مناسبة للمس.
- labels وتعليمات وأخطاء مرتبطة برمجيًا.
- contrast مطابق AA، ولا يعتمد المعنى على اللون وحده.
- status messages معلنة للتقنيات المساعدة.
- accessible authentication، reduced motion، zoom/reflow، وبدائل للوسائط.
- اختبار آلي ويدوي؛ النجاح الآلي وحده غير كاف.

## Performance UX
أهداف أولية تقاس على الشريحة المئوية 75 للموبايل والديسكتوب:
- LCP <= 2.5s.
- INP <= 200ms.
- CLS <= 0.1.

تستخدم image sizing، responsive formats، lazy loading خارج البداية، route/code splitting، skeletons مدروسة ومنع layout shifts.

## Screen acceptance gate
لا تعتمد شاشة قبل إثبات:
- user and business goal.
- clear primary CTA.
- RTL and responsive behavior.
- all relevant states.
- keyboard and screen-reader basics.
- realistic content stress test.
- acceptable performance.
- premium-client visual review.
