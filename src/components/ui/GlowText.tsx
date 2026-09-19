import React from 'react';
import { cn } from '../../lib/utils';

interface GlowTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  gradient?: boolean;
  shimmer?: boolean;
  children: React.ReactNode;
}

export const GlowText: React.FC<GlowTextProps> = ({
  as: Tag = 'span',
  gradient = true,
  shimmer = false,
  className,
  children,
  ...props
}) => {
  return (
    <Tag
      className={cn(
        gradient && 'text-gold-gradient',
        shimmer && 'text-gold-shimmer',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};
