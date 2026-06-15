import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

import { ErrorState } from "./components/ui/feedback";

export const links: Route.LinksFunction = () => [];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = "حدث خطأ غير متوقع";
  let message = "عذرًا، واجهنا مشكلة في تحميل الصفحة. يرجى المحاولة مرة أخرى أو الاتصال بالدعم الفني.";
  let correlationId: string | undefined;

  if (isRouteErrorResponse(error)) {
    title = `خطأ ${error.status}`;
    if (error.status === 404) {
      message = "الصفحة المطلوبة غير موجودة. تأكد من صحة الرابط وحاول مرة أخرى.";
    } else {
      const err = error as Record<string, unknown>;
      message = (err.message as string) || error.statusText || message;
    }
  } else if (error && typeof error === "object") {
    const err = error as Record<string, unknown>;
    if (err.isAppError === true && err.message && typeof err.message === "string") {
      message = err.message;
      if (err.status && typeof err.status === "number") {
        title = `خطأ ${err.status}`;
      }
    }
  }

  // Extract correlationId unconditionally if present on any object-like error
  if (error && typeof error === "object") {
    const err = error as Record<string, unknown>;
    if (err.correlationId && typeof err.correlationId === "string") {
      correlationId = err.correlationId;
    }
  }

  const handleRetry = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-canvas p-6">
      <ErrorState
        title={title}
        message={message}
        correlationId={correlationId}
        onRetry={handleRetry}
      />
    </div>
  );
}

