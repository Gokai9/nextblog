import React, { forwardRef } from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant. "primary" (accent bg), "secondary" (tertiary bg), "ghost" (transparent), "outline" (border only) or "destructive" (red accent). Defaults to "primary". */
  variant?: ButtonVariant
  /** Button size. "sm" (px-3 py-1.5 text-sm), "md" (px-4 py-2 text-base) or "lg" (px-6 py-3 text-lg). Defaults to "md". */
  size?: ButtonSize
  /** When true, shows a spinner and disables interaction. Defaults to false. */
  loading?: boolean
  /** When true, applies opacity-50 and cursor-not-allowed. Defaults to false. */
  disabled?: boolean
  /** When true, renders a single child element with merged props (for Link/router integration). Defaults to false. */
  asChild?: boolean
  /** Additional Tailwind classes for composition. */
  className?: string
}

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "destructive"
export type ButtonSize = "sm" | "md" | "lg"

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-primary-foreground hover:bg-accent-hover",
  secondary: "bg-tertiary text-foreground",
  ghost: "bg-transparent text-foreground hover:bg-muted",
  outline: "border border-border text-foreground bg-transparent hover:bg-accent/10",
  destructive: "bg-destructive text-primary-foreground hover:bg-destructive-hover",
}

const SIZES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      asChild = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = [
      "inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
      VARIANTS[variant],
      SIZES[size],
      className,
    ]
      .filter(Boolean)
      .join(" ")

    const isDisabled = disabled || loading

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<{
        className?: string
      }>
      return React.cloneElement(
        child,
        {
          ...props,
          ref,
          className: [className, classes, child.props.className]
            .filter(Boolean)
            .join(" "),
          disabled: isDisabled,
        } as unknown as Parameters<typeof React.cloneElement>[1],
      )
    }

    return (
      <button
        ref={ref}
        className={classes}
        disabled={isDisabled}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-1.5">
            <svg
              className="animate-spin -ml-1 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx={12}
                cy={12}
                r={10}
                stroke="currentColor"
                strokeWidth={4}
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    )
  },
)

Button.displayName = "Button"

export default Button
