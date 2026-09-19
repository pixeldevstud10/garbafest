import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'gold' | 'dark' | 'cinema' | 'saffron' | 'rani' | 'warm';
  hover?: boolean;
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'glass', hover = false, className, children, ...props }, ref) => {
    const variants = {
      glass: 'bg-white/85 backdrop-blur-md border border-[#F0DEC8] shadow-[0_4px_24px_rgba(180,100,20,0.08)]',
      gold: 'bg-[#FFFBEB] border border-[#FDE68A] shadow-[0_4px_24px_rgba(245,158,11,0.12)]',
      dark: 'bg-[#1A0A00] text-white border border-[#3D1A04]',
      cinema: 'bg-white border border-[#F0DEC8] shadow-card',
      saffron: 'bg-[#FFF5E6] border border-[#FFD4A0] shadow-[0_4px_24px_rgba(255,122,0,0.12)]',
      rani: 'bg-[#FFF0F4] border border-[#FFB3C8] shadow-[0_4px_24px_rgba(225,29,72,0.12)]',
      warm: 'bg-[#FFF8F0] border border-[#F0DEC8] shadow-card',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl',
          variants[variant],
          hover && 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 hover:border-[#E8C89A]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
