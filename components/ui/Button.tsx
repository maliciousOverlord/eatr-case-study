 "use client";

import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
  }
>;

const baseClasses =
  "inline-flex items-center justify-center font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary/90 rounded-xl px-8 py-4 text-lg hover:shadow-lg hover:shadow-primary/20",
  secondary:
    "bg-primary/10 text-primary hover:bg-primary/20 rounded-xl px-8 py-4 text-lg",
  ghost:
    "bg-white/10 text-white border border-white/20 hover:bg-white/20 rounded-2xl px-10 py-4 text-lg",
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const variantClasses = variants[variant];
  const merged =
    className != null && className.length > 0
      ? `${baseClasses} ${variantClasses} ${className}`
      : `${baseClasses} ${variantClasses}`;

  return (
    <button className={merged} {...props} />
  );
}

