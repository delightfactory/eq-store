# 06 - Security and Permissions

## Security objective
حماية بيانات العملاء والأسعار والطلبات والعروض والمرفقات وصلاحيات الإدارة وفق least privilege وdefense in depth.

متطلبات الأمن جزء من Production Foundation MVP، وليست hardening مؤجلًا.

The pre-policy authorization contract is `docs/16-rls-access-matrix.md`. No policy migration may start before that matrix is approved and converted into positive/negative tests.

## Trust boundaries
- المتصفح غير موثوق للحسابات أو الصلاحيات أو الأسعار النهائية.
- Supabase Auth يثبت الهوية، لكنه لا يحدد وحده صلاحية كل عملية.
- Database constraints وRLS تحمي الصفوف.
- Database/Edge Functions تعالج العمليات الحساسة والتكاملات.
- أي نظام دفع أو شحن خارجي يعامل كحد ثقة مستقل مع webhook verification.

## RLS
- تفعيل RLS لكل جدول في exposed schema.
- deny-by-default ثم سياسات صريحة لـanon وauthenticated والموظفين.
- اختبار SELECT/INSERT/UPDATE/DELETE لكل persona.
- UPDATE يحتاج سياسات رؤية وتعديل مناسبة.
- فهرسة أعمدة السياسات والملكية.
- views العامة تستخدم security-invoker عند ملاءمتها أو توضع في schema غير مكشوف.
- يمنع استخدام service role في المتصفح.

## RBAC
أدوار مبدئية:
- customer.
- b2b_member / b2b_buyer.
- sales_agent.
- operations_agent.
- catalog_manager.
- content_editor.
- finance.
- admin.
- tech_edge_support restricted and time-bounded where possible.

الصلاحيات تبنى كقدرات مثل `quotes.assign` و`orders.update_status` بدل الاعتماد على أسماء أدوار داخل الواجهة فقط.

Authorization data تستخدم مصدرًا موثوقًا مثل app metadata أو جداول RBAC محمية. يمنع الاعتماد على user-editable metadata. يجب مراعاة أن claims قد تتأخر حتى refresh، لذلك العمليات شديدة الحساسية تتحقق من المصدر الحالي.

## Audit logs
تسجل على الأقل:
- تغييرات الأدوار والصلاحيات.
- نشر المنتج وتغيير selling mode أو السعر.
- تغييرات حالات الطلب والعرض والدفع.
- assignment والتصدير والوصول الإداري الحساس.
- إنشاء/إلغاء signed access عند الحاجة.
- تغييرات configuration التجارية مثل الشحن والضرائب والهالك والحالات والـtransitions وطرق التواصل.

السجل يحتوي actor، action، target، timestamp، request/correlation id، وbefore/after آمنين دون أسرار أو بيانات زائدة. لا يستطيع المستخدم العادي تعديله.

## Storage
- product media العامة فقط في public buckets عند الاعتماد.
- quote attachments، project photos، B2B documents وgenerated quotes في private buckets.
- المسارات مرتبطة بالمالك/السجل وتخضع لسياسات Storage.
- signed URLs قصيرة العمر ولغرض محدد.
- تحقق من type، size، extension/content، والعدد.
- أسماء تخزين مولدة، مع منع تنفيذ الملفات ومراجعة malware strategy حسب المخاطر.

## Sensitive operations
تتم عبر trusted boundary:
- إنشاء order totals وتأكيد الطلب.
- تطبيق الأسعار والخصومات والضرائب.
- تغيير الحالات المقيدة.
- B2B approval and price access.
- quote generation/conversion.
- payment session creation and webhook processing.
- signed URL generation.
- privileged exports and notifications.

يجب استخدام validation schema مشتركة قدر الإمكان، idempotency للعمليات القابلة للتكرار، transactions عند تعديل أكثر من سجل مترابط، وrate limits/anti-spam للنماذج العامة.

## Server-side validation
- كل input يخضع للتحقق في الواجهة لتحسين التجربة، ثم يعاد التحقق منه عند trusted server/database boundary.
- لا تقبل الأسعار أو الخصومات أو الإجماليات أو organization/owner IDs المرسلة من العميل كمصدر حقيقة.
- يعاد تحميل المنتجات والأسعار والصلاحيات والحالات الحالية قبل تنفيذ العملية الحساسة.
- تتحقق state transitions وقواعد الكمية والتوافر والعلاقات داخل transaction عند الحاجة.
- رسائل الخطأ للمستخدم مفيدة دون كشف SQL أو stack traces أو أسرار أو تفاصيل صلاحيات حساسة.
- configuration values and transition rules are validated before activation; invalid configuration fails closed.

## Authentication
- guest checkout مسموح دون منحه وصولًا لاحقًا لسجل لا يملكه.
- staff authentication أقوى من customer authentication، وMFA مطلوب للأدوار الحساسة عند الجاهزية.
- session expiry/revocation تؤخذ في الاعتبار.
- password reset وemail verification لا يكشفان وجود الحساب بلا داع.

## Privacy and logging
- جمع الحد الأدنى من البيانات.
- تحديد retention لكل leads، carts، attachments، logs وexports.
- عدم تسجيل tokens أو passwords أو payment details أو service keys.
- إخفاء البيانات الحساسة في monitoring.
- توفير سياسات حذف/تصحيح/تصدير وفق المتطلبات القانونية المعتمدة.

## Security verification
- RLS tests لكل persona.
- authorization negative tests.
- validation and injection tests.
- upload and signed URL tests.
- webhook signature/replay tests.
- dependency and secret scanning.
- OWASP ASVS كمرجع تحقق مناسب للمخاطر.
- backup/restore and incident-response readiness قبل الإنتاج.
