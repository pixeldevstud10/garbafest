import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'registered' | 'gold' | 'maroon' | 'neutral' | 'saffron' | 'rani';
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'registered',
  pulse = false,
  className,
  children,
  ...props
}) => {
  const variants = {
    registered: 'bg-emerald-50 text-emerald-700 border-emerald-300',
    gold: 'bg-amber-50 text-amber-800 border-amber-300',
    maroon: 'bg-rose-50 text-rose-800 border-rose-300',
    saffron: 'bg-orange-50 text-orange-800 border-orange-300',
    rani: 'bg-pink-50 text-pink-800 border-pink-300',
    neutral: 'bg-[#FFF8F0] text-[#6B4226] border-[#F0DEC8]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border',
        'tracking-wider uppercase',
        variants[variant],
        className
      )}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {children}
    </span>
  );
};
