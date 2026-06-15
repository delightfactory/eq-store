import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { ErrorBoundary } from "./root";

// Mock React Router exports
vi.mock("react-router", () => ({
  isRouteErrorResponse: (error: unknown) =>
    error !== null && typeof error === "object" && "status" in error,
  Meta: () => null,
  Links: () => null,
  Outlet: () => null,
  Scripts: () => null,
  ScrollRestoration: () => null,
}));

describe("Root ErrorBoundary Component", () => {
  it("renders custom title and message when a 404 route error is provided", () => {
    const routeError = {
      status: 404,
      statusText: "Not Found",
      data: null,
    };

    render(<ErrorBoundary error={routeError} params={{}} />);

    expect(screen.getByText("خطأ 404")).toBeInTheDocument();
    expect(screen.getByText("الصفحة المطلوبة غير موجودة. تأكد من صحة الرابط وحاول مرة أخرى.")).toBeInTheDocument();
  });

  it("renders generic fallback message when standard Error instances occur", () => {
    const stdError = new Error("عطل غير معروف في النظام");

    render(<ErrorBoundary error={stdError} params={{}} />);

    expect(screen.getByText("حدث خطأ غير متوقع")).toBeInTheDocument();
    expect(screen.getByText("عذرًا، واجهنا مشكلة في تحميل الصفحة. يرجى المحاولة مرة أخرى أو الاتصال بالدعم الفني.")).toBeInTheDocument();
  });

  it("correctly handles and renders status codes and correlation IDs from custom AppError signatures", () => {
    const customError = {
      message: "الوصول غير مصرح به لهذا الحساب",
      status: 401,
      correlationId: "corr-val-987",
      isAppError: true,
    };

    render(<ErrorBoundary error={customError} params={{}} />);

    expect(screen.getByText("خطأ 401")).toBeInTheDocument();
    expect(screen.getByText("الوصول غير مصرح به لهذا الحساب")).toBeInTheDocument();
    expect(screen.getByText("ID: corr-val-987")).toBeInTheDocument();
  });
});
