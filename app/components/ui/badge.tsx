import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
}

export const Badge: React.FC<BadgeProps> = ({ className = "", variant = "neutral", children, ...props }) => {
  const baseStyle = "inline-flex items-center px-2 py-0.5 rounded-xs text-xs font-semibold tracking-wide w-fit";
  
  const variants = {
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-danger/15 text-danger",
    info: "bg-info/15 text-info",
    neutral: "bg-surface-muted text-ink-700 border border-border",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};
Badge.displayName = "Badge";
