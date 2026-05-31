'use client';
import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glass?: boolean;
  gradient?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(({
  hover = false,
  glass = false,
  gradient,
  padding = 'md',
  className,
  children,
  ...props
}, ref) => {

  // Spacing system (8pt)
  const paddings = {
    none: '',
    sm: 'p-4',   // 16px
    md: 'p-6',   // 24px
    lg: 'p-8',   // 32px
  };

  return (
    <div
      ref={ref}
      className={cn(
        // Border radius and border from design system
        'rounded-[14px] border border-[var(--border)]',
        glass
          ? 'bg-[rgba(255,255,255,0.72)] backdrop-blur-xl border-[var(--border-light)]'
          : 'bg-[var(--surface)]',
        // Shadow system
        'shadow-[var(--shadow-card)]',
        hover && 'transition-all duration-200 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 cursor-pointer',
        paddings[padding],
        gradient,
        className
      )}
      style={{ transitionProperty: 'box-shadow, transform, background', transitionTimingFunction: 'ease', transitionDuration: '200ms' }}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';
export default Card;
