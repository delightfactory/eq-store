import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, helperText, type = "text", id, ...props }, ref) => {
    const fallbackId = React.useId();
    const inputId = id || fallbackId;
    
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;
    
    return (
      <div className="flex flex-col gap-1 w-full text-right">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-ink-700">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          type={type}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          className={`w-full min-h-[44px] px-3 py-2 text-sm bg-surface border rounded-sm outline-none transition-colors
            ${error ? "border-danger focus:border-danger" : "border-border focus:border-primary-900"}
            disabled:opacity-50 disabled:bg-surface-muted ${className}`}
          {...props}
        />
        {error && (
          <span id={errorId} className="text-xs text-danger flex items-center gap-1">
            <span aria-hidden="true">⚠</span>
            <span>{error}</span>
          </span>
        )}
        {helperText && (
          <span id={helperId} className="text-xs text-ink-500">{helperText}</span>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
