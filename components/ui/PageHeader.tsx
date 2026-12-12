import { Container, type ContainerProps } from "./Container"

export interface PageHeaderProps {
  /** Page title rendered as an <h1>. */
  title: string
  /** Optional page description rendered below the title. */
  description?: string
  /** Container size variant passed to Container. Defaults to "default". */
  size?: ContainerProps["size"]
  /** Additional Tailwind classes for composition. */
  className?: string
}

export function PageHeader({
  title,
  description,
  size = "default",
  className,
}: PageHeaderProps) {
  return (
    <Container size={size} className={className}>
      <h1 className="text-3xl font-bold text-foreground tracking-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      )}
    </Container>
  )
}

PageHeader.displayName = "PageHeader"

export default PageHeader
