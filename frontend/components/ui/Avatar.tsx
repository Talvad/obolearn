import { forwardRef } from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses: Record<string, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-lg',
};

const bgColors = [
  'bg-red-100 text-red-600',
  'bg-orange-100 text-orange-600',
  'bg-amber-100 text-amber-600',
  'bg-yellow-100 text-yellow-600',
  'bg-lime-100 text-lime-600',
  'bg-green-100 text-green-600',
  'bg-emerald-100 text-emerald-600',
  'bg-teal-100 text-teal-600',
  'bg-cyan-100 text-cyan-600',
  'bg-sky-100 text-sky-600',
  'bg-blue-100 text-blue-600',
  'bg-indigo-100 text-indigo-600',
  'bg-violet-100 text-violet-600',
  'bg-purple-100 text-purple-600',
  'bg-fuchsia-100 text-fuchsia-600',
  'bg-pink-100 text-pink-600',
  'bg-rose-100 text-rose-600',
];

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = 'md', className = '' }, ref) => {
    const getInitials = (fullName: string): string => {
      const parts = fullName.trim().split(' ');
      if (parts.length === 0) return '';
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    };

    const initialColor = name
      ? bgColors[name.length % bgColors.length]
      : 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-300';

    return (
      <div
        ref={ref}
        className={`inline-flex items-center justify-center rounded-full font-semibold text-center ring-2 ring-white dark:ring-slate-900 ${sizeClasses[size]} ${className}`}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name || 'User avatar'}
            className="h-full w-full rounded-full object-cover"
          />
        ) : name ? (
          <div className={`${initialColor} rounded-full`}>
            {getInitials(name)}
          </div>
        ) : (
          <div className={`${initialColor} rounded-full`}>
            <svg className="h-1/2 w-1/2 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        )}
      </div>
    );
  },
);
Avatar.displayName = 'Avatar';
