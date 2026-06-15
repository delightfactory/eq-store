import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Button } from "./button";

describe("Button component", () => {
  it("renders children text content successfully", () => {
    render(<Button>اضغط هنا</Button>);
    expect(screen.getByRole("button", { name: "اضغط هنا" })).toBeInTheDocument();
  });

  it("applies correct variant styling classes", () => {
    const { rerender } = render(<Button variant="primary">زر</Button>);
    let button = screen.getByRole("button");
    expect(button.className).toContain("bg-primary-900");

    rerender(<Button variant="destructive">زر</Button>);
    button = screen.getByRole("button");
    expect(button.className).toContain("bg-danger");
  });

  it("renders loader animation and disables button when isLoading is true", () => {
    render(<Button isLoading>موافق</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(screen.getByText("جاري التحميل...")).toBeInTheDocument();
  });

  it("is disabled when disabled prop is explicitly passed", () => {
    render(<Button disabled>زر معطل</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });
});
