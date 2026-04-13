import type { PropsWithChildren, HTMLAttributes } from "react";

type IconBadgeProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function IconBadge({ className, ...props }: IconBadgeProps) {
  const base = "inline-flex p-3 bg-primary/10 text-primary rounded-xl";
  const merged =
    className != null && className.length > 0
      ? `${base} ${className}`
      : base;
  return (
    <div className={merged} {...props} />
  );
}

