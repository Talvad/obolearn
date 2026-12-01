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
    <section id={id} className={`py-16 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-10 max-w-2xl">
          {overline && (
            <p className="overline text-terracotta mb-3">{overline}</p>
          )}
          {title && (
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-3 leading-tight tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-lg text-ink-soft leading-relaxed">{subtitle}</p>
          )}
          <div className="mt-6 h-[3px] w-16 bg-terracotta" aria-hidden="true" />
        </div>
      )}
      {children}
    </section>
  );
}
