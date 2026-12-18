import React, { forwardRef, type ForwardRefExoticComponent, type RefAttributes } from "react"

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Card variant. "default" (bg-primary, border-border), "bordered" (stronger border), "elevated" (shadow-medium) or "interactive" (elevated + hover:shadow-strong with a shadow transition). Defaults to "default". */
  variant?: CardVariant
  /** Additional Tailwind classes for composition. */
  className?: string
}

export type CardVariant = "default" | "bordered" | "elevated" | "interactive"

const VARIANTS: Record<CardVariant, string> = {
  default: "bg-primary border border-border",
  bordered: "bg-primary border-2 border-border",
  elevated: "bg-primary border border-border shadow-medium",
  interactive:
    "bg-primary border border-border shadow-medium transition-shadow hover:shadow-strong",
}

interface CardComponent
  extends ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>> {
  Header: typeof CardHeader
  Body: typeof CardBody
  Footer: typeof CardFooter
  Title: typeof CardTitle
  Description: typeof CardDescription
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", className, children, ...props }, ref) => {
    const classes = [
      "rounded-2xl",
      VARIANTS[variant],
      className,
    ]
      .filter(Boolean)
      .join(" ")

    return <div ref={ref} className={classes} {...props}>{children}</div>
  },
) as CardComponent

Card.displayName = "Card"

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Additional Tailwind classes for composition. */
  className?: string
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  const classes = ["px-6 py-4", className].filter(Boolean).join(" ")
  return <div className={classes} {...props} />
}

CardHeader.displayName = "Card.Header"

export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Additional Tailwind classes for composition. */
  className?: string
}

function CardBody({ className, ...props }: CardBodyProps) {
  const classes = ["px-6 py-4", className].filter(Boolean).join(" ")
  return <div className={classes} {...props} />
}

CardBody.displayName = "Card.Body"

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Additional Tailwind classes for composition. */
  className?: string
}

function CardFooter({ className, ...props }: CardFooterProps) {
  const classes = ["px-6 py-4 flex items-center justify-between gap-2", className]
    .filter(Boolean)
    .join(" ")
  return <div className={classes} {...props} />
}

CardFooter.displayName = "Card.Footer"

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Additional Tailwind classes for composition. */
  className?: string
}

function CardTitle({ className, ...props }: CardTitleProps) {
  const classes = ["text-xl font-semibold text-foreground", className]
    .filter(Boolean)
    .join(" ")
  return <h3 className={classes} {...props} />
}

CardTitle.displayName = "Card.Title"

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Additional Tailwind classes for composition. */
  className?: string
}

function CardDescription({ className, ...props }: CardDescriptionProps) {
  const classes = ["text-sm text-muted-foreground", className]
    .filter(Boolean)
    .join(" ")
  return <p className={classes} {...props} />
}

CardDescription.displayName = "Card.Description"

Card.Header = CardHeader
Card.Body = CardBody
Card.Footer = CardFooter
Card.Title = CardTitle
Card.Description = CardDescription

export default Card
