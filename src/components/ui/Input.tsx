import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const hasValue = Boolean(props.value || props.defaultValue);

    return (
      <div className="relative">
        <div className="relative">
          <input
            ref={ref}
            id={id}
            className={cn(
              'peer w-full px-4 pt-6 pb-2 rounded-xl text-sm font-medium',
              'bg-[#FFFDF9] border text-[#1A0A00]',
              'placeholder-transparent',
              'transition-all duration-200 shadow-sm',
              'focus:outline-none focus:ring-2 focus:ring-garba-saffron/20',
              error
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#EADCC8] focus:border-garba-saffron',
              'hover:border-[#DFCAAF]',
              className
            )}
            placeholder={label}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />
          <label
            htmlFor={id}
            className={cn(
              'absolute left-4 transition-all duration-200 pointer-events-none font-medium select-none',
              error ? 'text-red-500' : 'text-[#6B4226]',
              focused || hasValue
                ? 'top-1.5 text-xs text-garba-saffron font-semibold'
                : 'top-1/2 -translate-y-1/2 text-sm text-[#8C6239]'
            )}
          >
            {label}
          </label>
        </div>

        {/* Error message */}
        {error && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium">
            <svg viewBox="0 0 16 16" className="w-3 h-3 flex-shrink-0" fill="currentColor">
              <path d="M8 1a7 7 0 100 14A7 7 0 008 1zM7 4h2v5H7V4zm0 6h2v2H7v-2z" />
            </svg>
            {error}
          </p>
        )}

        {/* Hint */}
        {hint && !error && (
          <p className="mt-1.5 text-xs text-[#8C6239]">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
