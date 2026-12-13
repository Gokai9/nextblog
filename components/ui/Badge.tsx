export interface BadgeProps {
  /** "default" (solid accent bg), "outline" (border only) or "soft" (subtle accent bg). */
  variant?: "default" | "outline" | "soft";
  /** "sm" (px-2 py-0.5 text-xs) or "md" (px-2.5 py-1 text-sm). */
  size?: "sm" | "md";
  /** Additional Tailwind classes for composition. */
  className?: string;
  children?: React.ReactNode;
}

export function Badge({
  variant = "default",
  size = "md",
  className,
  children,
}: BadgeProps) {
  const variants = {
    default: "bg-accent text-primary-foreground",
    outline: "border border-border text-foreground bg-transparent",
    soft: "bg-accent/10 text-accent border border-accent/20",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
  };

  const classes = [
    "inline-flex items-center gap-1.5 rounded-full font-medium shrink-0 whitespace-nowrap",
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes}>{children}</span>;
}

Badge.displayName = "Badge";

export default Badge;
