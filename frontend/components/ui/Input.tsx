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
          <label htmlFor={id} className="text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-soft">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            className={[
              "block w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-soft/60",
              "transition-colors duration-150",
              "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary",
              "disabled:bg-surface disabled:text-muted disabled:cursor-not-allowed disabled:shadow-none",
              error ? "border-error focus:border-error focus:ring-error" : "border-border",
              icon ? "pl-10" : "",
              className,
            ].join(" ")}
            {...rest}
          />
        </div>
        {error && (
          <p className="text-xs font-medium text-error">{error}</p>
        )}
        {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      </div>
    );
  },
);
Input.displayName = "Input";
