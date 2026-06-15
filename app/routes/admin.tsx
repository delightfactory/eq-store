export function meta() {
  return [
    { title: "لوحة الإدارة | EQ Store" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Admin() {
  return (
    <main className="p-8 max-w-lg mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold">لوحة الإدارة</h1>
      <p className="text-ink-700">هذه المساحة الإدارية قيد الإنشاء والتهيئة الهيكلية.</p>
    </main>
  );
}
