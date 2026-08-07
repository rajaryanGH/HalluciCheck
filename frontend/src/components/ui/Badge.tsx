import React from 'react';

type BadgeVariant = 'verified' | 'hallucinated' | 'uncertain' | 'disputed' | 'analyzing' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md';
}

const variantStyles: Record<BadgeVariant, string> = {
  verified: 'bg-[var(--verified-bg)] text-[color:var(--verified)] border border-[#a7f3d0]',
  hallucinated: 'bg-[var(--hallucinated-bg)] text-[color:var(--hallucinated)] border border-[#fecaca]',
  uncertain: 'bg-[var(--uncertain-bg)] text-[color:var(--uncertain)] border border-[#fde68a]',
  disputed: 'bg-[var(--disputed-bg)] text-[color:var(--disputed)] border border-[#ddd6fe]',
  analyzing: 'bg-[var(--analyzing-bg)] text-[color:var(--analyzing)] border border-[#bfdbfe]',
  default: 'bg-secondary text-secondary-foreground border border-border',
};

const sizeStyles = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
};

export default function Badge({ variant = 'default', children, className = '', size = 'md' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}