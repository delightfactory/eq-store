export function meta() {
  return [
    { title: "حسابي | EQ Store" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Account() {
  return (
    <main className="p-8 max-w-lg mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold">حسابي الشخصي</h1>
      <p className="text-ink-700">هذه مساحة حساب العميل قيد الإنشاء والتهيئة الهيكلية.</p>
    </main>
  );
}
