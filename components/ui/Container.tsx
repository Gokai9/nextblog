type ContainerSize = "narrow" | "default" | "wide"

export interface ContainerProps {
  /** Size variant. "narrow" (prose, max-w-3xl), "default" (max-w-6xl / container-max token) or "wide" (max-w-7xl). Defaults to "default". */
  size?: ContainerSize
  /** Additional Tailwind classes for composition. */
  className?: string
  /** Element type to render: "div" (default), "main", "section" or "article". */
  as?: "div" | "main" | "section" | "article"
  children?: React.ReactNode
}

const MAX_WIDTH: Record<ContainerSize, string> = {
  narrow: "max-w-3xl",
  default: "max-w-[var(--container-max)]",
  wide: "max-w-7xl",
}

export function Container({
  size = "default",
  className,
  as: As = "div",
  children,
}: ContainerProps) {
  const classes = [
    "mx-auto",
    "px-4 md:px-6 lg:px-8",
    MAX_WIDTH[size ?? "default"],
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return <As className={classes}>{children}</As>
}

Container.displayName = "Container"

export default Container
