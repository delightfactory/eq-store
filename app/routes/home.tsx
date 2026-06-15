export function meta() {
  return [
    { title: "EQ Store" },
    { name: "description", content: "الموقع قيد الإنشاء" },
  ];
}

export default function Home() {
  return (
    <main className="p-8 max-w-lg mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold">الصفحة الرئيسية</h1>
      <p className="text-ink-700">هذه الصفحة قيد الإنشاء والتهيئة الهيكلية.</p>
    </main>
  );
}
