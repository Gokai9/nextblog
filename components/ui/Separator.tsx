type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorProps {
  /** "horizontal" (default) or "vertical" divider. */
  orientation?: SeparatorOrientation;
  /** Additional Tailwind classes for composition. */
  className?: string;
  /** When `true` (default) the divider is purely decorative and hidden from assistive tech. */
  decorative?: boolean;
}

export function Separator({
  orientation = "horizontal",
  className,
  decorative = true,
}: SeparatorProps) {
  const orientationClass =
    orientation === "vertical" ? "h-full w-px" : "h-px w-full";

  const classes = ["border-border", "shrink-0", orientationClass, className]
    .filter(Boolean)
    .join(" ");

  const shared = {
    className: classes,
    "aria-hidden": decorative || undefined,
  };

  if (orientation === "vertical") {
    return (
      <div role="separator" aria-orientation="vertical" {...shared} />
    );
  }

  return <hr {...shared} />;
}

Separator.displayName = "Separator";

export default Separator;
