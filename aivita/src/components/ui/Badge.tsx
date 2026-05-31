import { cn } from '@/lib/utils';
import { ReactNode, CSSProperties } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'gray';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
  // Extended props for inline-style usage
  color?: string;
  bg?: string;
  style?: CSSProperties;
}

export default function Badge({ children, variant = 'primary', size = 'sm', dot = false, className, color, bg, style }: BadgeProps) {
  const variants = {
    primary: 'bg-blue-50 text-blue-600',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-red-50 text-red-600',
    purple: 'bg-violet-50 text-violet-600',
    gray: 'bg-gray-100 text-gray-600',
  };

  const dotColors = {
    primary: 'bg-blue-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    purple: 'bg-violet-500',
    gray: 'bg-gray-500',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  };

  // If color/bg props are provided, use inline styles instead of variant classes
  const inlineStyle: CSSProperties = color || bg
    ? { backgroundColor: bg ?? (color ? color + '18' : undefined), color: color ?? undefined, ...style }
    : style ?? {};

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        color || bg ? sizes[size] : cn(variants[variant], sizes[size]),
        className
      )}
      style={inlineStyle}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />}
      {children}
    </span>
  );
}
