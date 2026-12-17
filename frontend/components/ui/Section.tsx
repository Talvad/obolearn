import { forwardRef } from "react";

interface SectionProps {
  title?: string;
  subtitle?: string;
  overline?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({
  title,
  subtitle,
  overline,
  children,
  className = "",
  id,
}: SectionProps) {
  return (
    <section id={id} className={`py-12 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-8 max-w-2xl">
          {overline && (
            <p className="overline text-muted-soft mb-2">{overline}</p>
          )}
          {title && (
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-2 leading-tight tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-muted leading-relaxed">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
