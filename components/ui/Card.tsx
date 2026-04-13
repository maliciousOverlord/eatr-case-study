import type { PropsWithChildren, HTMLAttributes } from "react";

type CardProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "elevated" | "muted";
  }
>;

const base =
  "rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800";

const variants: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "",
  elevated: "shadow-sm",
  muted: "bg-slate-50 dark:bg-slate-900",
};

export function Card({
  className,
  variant = "default",
  ...props
}: CardProps) {
  const variantClasses = variants[variant];
  const merged =
    className != null && className.length > 0
      ? `${base} ${variantClasses} ${className}`
      : `${base} ${variantClasses}`;
  return (
    <div className={merged} {...props} />
  );
}

