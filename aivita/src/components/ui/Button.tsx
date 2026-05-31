'use client';
import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}, ref) => {
  const base = 'inline-flex items-center justify-center gap-2 font-600 rounded-[14px] transition-all duration-200 cursor-pointer border-none outline-none select-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] focus-visible:ring-offset-2';

  const variants = {
    primary: 'bg-gradient-to-r from-[var(--blue-primary)] to-[#2D5FA0] text-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 active:scale-[0.97]',
    secondary: 'bg-[var(--blue-light)] text-[var(--blue-mid)] hover:bg-[var(--blue-primary)]/10 active:scale-[0.97]',
    danger: 'bg-gradient-to-r from-[var(--danger)] to-[#C0392B] text-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 active:scale-[0.97]',
    ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--blue-light)] hover:text-[var(--blue-primary)] active:scale-[0.97]',
    outline: 'bg-[var(--surface)] border-2 border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--blue-primary)] hover:text-[var(--blue-primary)] active:scale-[0.97]',
    success: 'bg-gradient-to-r from-[var(--success)] to-[#0F6E56] text-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 active:scale-[0.97]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-[14px] rounded-[10px] h-8 min-w-[32px]',
    md: 'px-5 py-3 text-[15px] h-11 min-w-[44px]',
    lg: 'px-6 py-3.5 text-[16px] h-12 min-w-[48px]',
    xl: 'px-8 py-4 text-[18px] rounded-[20px] h-14 min-w-[56px]',
  };

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        (disabled || loading) && 'opacity-60 cursor-not-allowed pointer-events-none',
        className
      )}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      ) : icon}
      {children}
      {!loading && iconRight}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
