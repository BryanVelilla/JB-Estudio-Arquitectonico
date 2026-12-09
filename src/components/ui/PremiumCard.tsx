import React from 'react';

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function PremiumCard({ children, className = '', hoverEffect = true }: PremiumCardProps) {
  return (
    <div 
      className={`
        glass-panel 
        rounded-[8px] 
        border border-[var(--color-border)]
        transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${hoverEffect ? 'hover:border-[rgba(123,2,5,0.48)] hover:bg-[rgba(255,248,236,0.72)] hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
