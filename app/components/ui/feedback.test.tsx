import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { LoadingState, EmptyState, ErrorState, SuccessState } from "./feedback";

describe("Feedback states", () => {
  describe("LoadingState", () => {
    it("renders with accessibility role status and polite live region", () => {
      const { container } = render(<LoadingState message="جاري التحميل..." />);
      const statusElement = container.querySelector('[role="status"]');
      expect(statusElement).toBeInTheDocument();
      expect(statusElement?.getAttribute("aria-live")).toBe("polite");
      expect(screen.getByText("جاري التحميل...")).toBeInTheDocument();
    });
  });

  describe("EmptyState", () => {
    it("renders default title and description with action button click callback", () => {
      const handleAction = vi.fn();
      render(
        <EmptyState 
          description="لا توجد طلبات لعرضها حاليًا" 
          actionLabel="تصفح المنتجات" 
          onAction={handleAction} 
        />
      );
      
      expect(screen.getByText("لا توجد نتائج")).toBeInTheDocument();
      expect(screen.getByText("لا توجد طلبات لعرضها حاليًا")).toBeInTheDocument();
      
      const btn = screen.getByRole("button", { name: "تصفح المنتجات" });
      fireEvent.click(btn);
      expect(handleAction).toHaveBeenCalledTimes(1);
    });
  });

  describe("ErrorState", () => {
    it("renders error description, correlationId, and executes retry trigger", () => {
      const handleRetry = vi.fn();
      render(
        <ErrorState 
          message="فشل الاتصال بقاعدة البيانات" 
          correlationId="err-992-abc" 
          onRetry={handleRetry} 
        />
      );

      expect(screen.getByText("حدث خطأ ما")).toBeInTheDocument();
      expect(screen.getByText("فشل الاتصال بقاعدة البيانات")).toBeInTheDocument();
      expect(screen.getByText("ID: err-992-abc")).toBeInTheDocument();

      const btn = screen.getByRole("button", { name: "إعادة المحاولة" });
      fireEvent.click(btn);
      expect(handleRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("SuccessState", () => {
    it("renders success title, reference identifier, and call to action", () => {
      const handleAction = vi.fn();
      render(
        <SuccessState 
          message="تم إرسال طلب عرض السعر" 
          referenceNumber="RFQ-10293" 
          actionLabel="الرجوع للرئيسية" 
          onAction={handleAction} 
        />
      );

      expect(screen.getByText("تمت العملية بنجاح")).toBeInTheDocument();
      expect(screen.getByText("تم إرسال طلب عرض السعر")).toBeInTheDocument();
      expect(screen.getByText("رقم المرجع: RFQ-10293")).toBeInTheDocument();

      const btn = screen.getByRole("button", { name: "الرجوع للرئيسية" });
      fireEvent.click(btn);
      expect(handleAction).toHaveBeenCalledTimes(1);
    });
  });
});
