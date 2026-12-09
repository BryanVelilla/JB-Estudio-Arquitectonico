import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'crimson';
  type?: 'button' | 'submit' | 'reset';
  radius?: 'rounded' | 'pill';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  className = '',
  variant = 'primary',
  type = 'button',
  radius = 'rounded',
  size = 'md',
  isLoading = false,
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden relative group disabled:cursor-not-allowed disabled:opacity-60";
  const paddingStyles =
    size === 'lg' ? "px-8 py-4" : size === 'sm' ? "px-5 py-2.5" : "px-7 py-3.5";
  const radiusStyles = radius === 'pill' ? 'rounded-full' : 'rounded-[8px]';
  const textStyles = "font-label text-[11px] font-medium tracking-[0.16em] uppercase";

  let variantStyles = "";
  if (variant === 'primary') {
    variantStyles = "bg-[var(--color-text-main)] text-[var(--color-background)] shadow-[0_18px_45px_rgba(74,48,30,0.16)] hover:bg-[var(--color-accent-strong)]";
  } else if (variant === 'secondary') {
    variantStyles = "bg-[var(--color-surface-elevated)] text-[var(--color-text-main)] border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-panel)]";
  } else if (variant === 'outline') {
    variantStyles = "bg-transparent text-[var(--color-text-main)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:bg-[rgba(123,2,5,0.12)]";
  } else if (variant === 'ghost') {
    variantStyles = "bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]";
  } else if (variant === 'crimson') {
    variantStyles = "bg-[var(--color-accent)] text-[var(--color-background)] shadow-[0_18px_45px_rgba(123,2,5,0.24)] hover:bg-[var(--color-accent-strong)]";
  }

  const combinedClasses = `${baseStyles} ${paddingStyles} ${radiusStyles} ${textStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        <span className="relative z-10">{isLoading ? "Enviando..." : children}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      disabled={isLoading}
    >
      <span className="relative z-10">{isLoading ? "Enviando..." : children}</span>
    </button>
  );
}
