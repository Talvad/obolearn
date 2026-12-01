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
          <label
            htmlFor={id}
            className="text-sm font-semibold text-gray-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            className={[
              "block w-full rounded-xl px-4 py-2.5 text-sm shadow-sm transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:shadow-md",
              "disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed",
              "border-gray-300 dark:border-slate-600 dark:bg-slate-800 dark:text-white",
              error
                ? "border-red-400 focus:ring-red-500 dark:border-red-500"
                : "border-gray-300 dark:border-slate-600",
              icon ? "pl-10" : "",
              className,
            ].join(" ")}
            {...rest}
          />
        </div>
        {error && (
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-gray-500 dark:text-slate-400">{hint}</p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";
