"use client";

import type { ReactNode } from "react";

type Variant = "quiet" | "solid";

const variantClass: Record<Variant, string> = {
  quiet: "text-ink-muted hover:bg-paper hover:text-ink",
  solid: "bg-paper-raised text-ink shadow-lift hover:bg-paper",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40";

type CommonProps = { children: ReactNode; variant?: Variant; className?: string; label?: string };
type ButtonProps = CommonProps & ({ onClick: () => void; disabled?: boolean; href?: never } | { href: string; onClick?: never; disabled?: never });

/** The one button for presenter controls. With href it renders a link that opens in a new tab. */
export function Button({ children, variant = "quiet", className = "", label, ...action }: ButtonProps) {
  const classes = `${base} ${variantClass[variant]} ${className}`;
  if (action.href !== undefined) {
    return (
      <a href={action.href} target="_blank" aria-label={label} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={action.onClick} disabled={action.disabled} aria-label={label} className={classes}>
      {children}
    </button>
  );
}
