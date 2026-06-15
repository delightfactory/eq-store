import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Input } from "./input";

describe("Input component", () => {
  it("renders input element successfully", () => {
    render(<Input placeholder="أدخل اسمك" />);
    expect(screen.getByPlaceholderText("أدخل اسمك")).toBeInTheDocument();
  });

  it("renders label associated with input via htmlFor", () => {
    render(<Input label="البريد الإلكتروني" id="email-field" />);
    const label = screen.getByText("البريد الإلكتروني");
    expect(label).toBeInTheDocument();
    expect(label.getAttribute("for")).toBe("email-field");
  });

  it("applies accessibility helper aria-describedby and error aria-invalid when in error state", () => {
    const { container } = render(
      <Input 
        id="test-input" 
        helperText="يرجى كتابة اسمك الثلاثي" 
        error="الاسم مطلوب" 
      />
    );
    const input = container.querySelector("input");
    expect(input).toBeInTheDocument();
    
    // Accessibility checks
    expect(input?.getAttribute("aria-invalid")).toBe("true");
    
    const describedBy = input?.getAttribute("aria-describedby") || "";
    expect(describedBy).toContain("test-input-error");
    expect(describedBy).toContain("test-input-helper");

    expect(screen.getByText("الاسم مطلوب")).toBeInTheDocument();
    expect(screen.getByText("يرجى كتابة اسمك الثلاثي")).toBeInTheDocument();
  });
});
