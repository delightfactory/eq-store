import * as React from "react";

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  badge?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ className = "", title, description, badge, ...props }) => {
  return (
    <div className={`space-y-2 text-right ${className}`} {...props}>
      {badge && (
        <span className="inline-block text-accent-500 font-semibold tracking-wider text-xs uppercase bg-primary-100/10 px-2 py-0.5 rounded-sm">
          {badge}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-950">
        {title}
      </h2>
      {description && (
        <p className="text-ink-700 text-sm max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
};
SectionHeader.displayName = "SectionHeader";
