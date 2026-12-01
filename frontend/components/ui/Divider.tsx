import { forwardRef } from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = 'horizontal', className = '' }, ref) => {
    const baseClasses = 'bg-gray-200 dark:bg-slate-700';

    if (orientation === 'horizontal') {
      return (
        <div
          ref={ref}
          className={`${baseClasses} h-px w-full ${className}`}
          role="separator"
          aria-orientation="horizontal"
        />
      );
    }

    return (
      <div
        ref={ref}
        className={`${baseClasses} w-px h-full ${className}`}
        role="separator"
        aria-orientation="vertical"
      />
    );
  },
);
Divider.displayName = 'Divider';
