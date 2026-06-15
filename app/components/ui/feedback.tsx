import * as React from "react";
import { Button } from "./button";

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = "جاري التحميل..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 gap-4 text-center" role="status" aria-live="polite">
      <svg className="animate-spin h-8 w-8 text-primary-900" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
      <p className="text-ink-700 text-sm">{message}</p>
    </div>
  );
};
LoadingState.displayName = "LoadingState";

interface EmptyStateProps {
  title?: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "لا توجد نتائج",
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-dashed border-border rounded-md text-center max-w-md mx-auto space-y-4">
      <svg className="w-12 h-12 text-ink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
      <div className="space-y-1">
        <h3 className="font-bold text-ink-950">{title}</h3>
        <p className="text-ink-700 text-sm">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
EmptyState.displayName = "EmptyState";

interface ErrorStateProps {
  title?: string;
  message: string;
  correlationId?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "حدث خطأ ما",
  message,
  correlationId,
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-danger/20 bg-danger/5 rounded-md text-center max-w-md mx-auto space-y-4">
      <svg className="w-12 h-12 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div className="space-y-1">
        <h3 className="font-bold text-danger">{title}</h3>
        <p className="text-ink-700 text-sm">{message}</p>
        {correlationId && (
          <p className="text-ink-500 text-xs mt-2" dir="ltr">
            ID: {correlationId}
          </p>
        )}
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          إعادة المحاولة
        </Button>
      )}
    </div>
  );
};
ErrorState.displayName = "ErrorState";

interface SuccessStateProps {
  title?: string;
  message: string;
  referenceNumber?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SuccessState: React.FC<SuccessStateProps> = ({
  title = "تمت العملية بنجاح",
  message,
  referenceNumber,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-success/20 bg-success/5 rounded-md text-center max-w-md mx-auto space-y-4">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success text-white">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="space-y-1">
        <h3 className="font-bold text-success">{title}</h3>
        <p className="text-ink-700 text-sm">{message}</p>
        {referenceNumber && (
          <div className="bg-success/10 px-3 py-1.5 rounded text-success text-sm font-bold mt-2">
            رقم المرجع: {referenceNumber}
          </div>
        )}
      </div>
      {actionLabel && onAction && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
SuccessState.displayName = "SuccessState";
