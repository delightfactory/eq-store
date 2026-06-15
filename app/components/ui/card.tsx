import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ className = "", hoverable = false, children, ...props }) => {
  return (
    <div
      className={`bg-surface border border-border rounded-md p-6 
        ${hoverable ? "hover:border-border-strong hover:shadow-level1 transition-all duration-180" : ""} 
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
Card.displayName = "Card";
