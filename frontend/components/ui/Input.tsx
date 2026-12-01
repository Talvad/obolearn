import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className = "", icon, ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="overline text-ink-soft">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            className={[
              "block w-full rounded-[2px] border-2 bg-cream px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60",
              "transition-colors duration-150",
              "focus:outline-none focus:border-ink focus:shadow-print-sm",
              "disabled:bg-paper-soft disabled:text-ink-soft disabled:cursor-not-allowed disabled:shadow-none",
              error ? "border-terracotta" : "border-line",
              icon ? "pl-10" : "",
              className,
            ].join(" ")}
            {...rest}
          />
        </div>
        {error && (
          <p className="text-xs font-medium text-terracotta">{error}</p>
        )}
        {hint && !error && <p className="text-xs text-ink-soft">{hint}</p>}
      </div>
    );
  },
);
Input.displayName = "Input";
