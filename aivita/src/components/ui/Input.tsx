'use client';
import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  onIconRightClick?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  hint,
  icon,
  iconRight,
  onIconRightClick,
  className,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full py-3.5 border-[1.5px] border-gray-200 rounded-xl text-[15px] font-medium',
            'bg-white text-gray-800 placeholder:text-gray-400',
            'transition-all duration-200 outline-none',
            'focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(79,126,248,0.12)]',
            icon ? 'pl-10 pr-4' : 'px-4',
            iconRight ? 'pr-10' : '',
            error && 'border-red-400 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(240,82,82,0.12)]',
            className
          )}
          {...props}
        />
        {iconRight && (
          <button
            type="button"
            onClick={onIconRightClick}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {iconRight}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-sm text-red-500 font-medium">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-sm text-gray-500">{hint}</p>}
    </div>
  );
});
Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  hint,
  className,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={cn(
          'w-full px-4 py-3.5 border-[1.5px] border-gray-200 rounded-xl text-[15px] font-medium',
          'bg-white text-gray-800 placeholder:text-gray-400 resize-none',
          'transition-all duration-200 outline-none',
          'focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(79,126,248,0.12)]',
          error && 'border-red-400',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-red-500 font-medium">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-sm text-gray-500">{hint}</p>}
    </div>
  );
});
Textarea.displayName = 'Textarea';

export default Input;
