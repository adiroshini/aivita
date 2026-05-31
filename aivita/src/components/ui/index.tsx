'use client';
// ─── Barrel export for @/components/ui ───────────────────────────────────────
// Re-exports existing components + adds Btn, StatCard, SectionHeader aliases

export { default as Button } from './Button';
export { default as Card } from './Card';
export { default as Badge } from './Badge';
export { Input, Textarea } from './Input';
export { default as Modal } from './Modal';
export { default as Skeleton } from './Skeleton';

// Re-export cn utility so code can do: import { cn } from '@/components/ui'
export { cn } from '@/lib/utils';

// ─── Btn — alias for Button with slightly different prop API ─────────────────
import Button from './Button';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Btn({ variant = 'primary', size = 'md', loading, icon, children, className, ...props }: BtnProps) {
  return (
    <Button variant={variant} size={size} loading={loading} icon={icon} className={className} {...props}>
      {children}
    </Button>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  unit?: string;
  sub?: string;
  bg?: string;
  style?: React.CSSProperties;
}

export function StatCard({ icon, label, value, unit, sub, bg, style }: StatCardProps) {
  return (
    <div
      className="rounded-[14px] border border-[#E2E8F0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
      style={{ background: bg ?? '#FFFFFF', ...style }}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8] mb-1">{label}</p>
      <p className="text-2xl font-extrabold text-[#0F172A] leading-none">
        {value}
        {unit && <span className="text-sm font-normal text-[#94A3B8] ml-0.5">{unit}</span>}
      </p>
      {sub && <p className="text-xs font-semibold text-[#0E9F6E] mt-1">{sub}</p>}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: () => void;
  actionLabel?: string;
  isMobile?: boolean;
}

export function SectionHeader({ title, subtitle, action, actionLabel, isMobile }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between gap-3', isMobile ? 'pt-5 pb-2' : 'pt-6 pb-2')}>
      <div>
        <h1 className={cn('font-extrabold text-[#0F172A] leading-tight', isMobile ? 'text-2xl' : 'text-3xl')}>
          {title}
        </h1>
        {subtitle && <p className="text-sm text-[#64748B] mt-1">{subtitle}</p>}
      </div>
      {action && (
        <button
          onClick={action}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B3F7E] text-white text-sm font-semibold hover:bg-[#2952A3] transition-colors flex-shrink-0"
        >
          + {actionLabel ?? 'Add'}
        </button>
      )}
    </div>
  );
}
