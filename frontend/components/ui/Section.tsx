import { forwardRef } from "react";

interface SectionProps {
  title?: string;
  subtitle?: string;
  overline?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({
  title,
  subtitle,
  overline,
  action,
  children,
  className = "",
  id,
}: SectionProps) {
  return (
    <section id={id} className={`py-14 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-6">
          <div className="max-w-2xl">
            {overline && (
              <p className="overline text-primary mb-2">{overline}</p>
            )}
            {title && (
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-text-primary mb-2 leading-tight tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-text-secondary leading-relaxed">{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
