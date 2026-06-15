export function meta() {
  return [
    { title: "حالة النظام" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export function loader() {
  return {
    status: "active",
  };
}

export default function Health() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-canvas text-ink-950 p-6">
      <div className="max-w-md w-full bg-surface border border-border rounded-sm p-6 text-center">
        <h1 className="text-xl font-bold text-success">النظام نشط</h1>
      </div>
    </div>
  );
}
