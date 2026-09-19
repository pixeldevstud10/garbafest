import React, { useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, className, children, onClick, ...props }, ref) => {
    const rippleRef = useRef<HTMLSpanElement | null>(null);

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        const rippleSize = Math.max(rect.width, rect.height) * 2;
        ripple.style.cssText = `
          position: absolute;
          width: ${rippleSize}px;
          height: ${rippleSize}px;
          left: ${x - rippleSize / 2}px;
          top: ${y - rippleSize / 2}px;
          background: rgba(255,255,255,0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
        rippleRef.current = ripple;

        onClick?.(e);
      },
      [onClick]
    );

    const variants = {
      primary: `
        bg-gradient-to-r from-garba-saffron to-garba-rani text-white
        shadow-md shadow-orange-500/25 hover:shadow-orange-500/40 hover:brightness-105
        active:scale-[0.98]
      `,
      gold: `
        bg-gradient-to-r from-amber-500 to-amber-600 text-white
        shadow-md shadow-amber-500/25 hover:shadow-amber-500/40 hover:brightness-105
        active:scale-[0.98]
      `,
      secondary: `
        bg-white text-[#1A0A00] border border-[#EADCC8]
        hover:border-garba-saffron hover:bg-[#FFF8F0] shadow-sm
        active:scale-[0.98]
      `,
      ghost: `
        bg-transparent text-[#6B4226]
        hover:bg-garba-saffron/10 hover:text-garba-saffron
        active:scale-[0.98]
      `,
      outline: `
        bg-transparent text-garba-saffron border border-garba-saffron/40
        hover:bg-garba-saffron/10 hover:border-garba-saffron
        active:scale-[0.98]
      `,
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
      xl: 'px-10 py-5 text-xl',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'relative overflow-hidden rounded-xl font-body font-semibold',
          'transition-all duration-200 select-none inline-flex items-center justify-center',
          'focus-visible:ring-2 focus-visible:ring-garba-saffron focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          loading && 'cursor-wait',
          className
        )}
        onClick={handleClick}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Processing...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
