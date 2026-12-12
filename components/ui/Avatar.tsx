import Image from "next/image"

type AvatarSize = "sm" | "md" | "lg" | "xl"

export interface AvatarProps {
  /** Image URL. When omitted, a 2-letter initials fallback is rendered. */
  src?: string
  /** Accessible label for the image or initials fallback. */
  alt?: string
  /** Display name used to derive the 2-letter initials fallback. */
  name?: string
  /** "sm" (32px), "md" (40px), "lg" (48px) or "xl" (64px). Defaults to "md". */
  size?: AvatarSize
  /** Additional Tailwind classes for composition. */
  className?: string
}

const SIZE: Record<AvatarSize, { dim: string; text: string; px: number }> = {
  sm: { dim: "h-8 w-8", text: "text-xs", px: 32 },
  md: { dim: "h-10 w-10", text: "text-sm", px: 40 },
  lg: { dim: "h-12 w-12", text: "text-base", px: 48 },
  xl: { dim: "h-16 w-16", text: "text-lg", px: 64 },
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ""
  if (parts.length >= 2) {
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
  }
  return parts[0].slice(0, 2).toUpperCase()
}

export function Avatar({
  src,
  alt,
  name,
  size = "md",
  className,
}: AvatarProps) {
  const { dim, text, px } = SIZE[size as AvatarSize]
  const baseImage = `rounded-full object-cover shrink-0 ${dim}`

  if (src) {
    return (
      <Image
        className={[baseImage, className].filter(Boolean).join(" ")}
        src={src}
        alt={alt ?? ""}
        width={px}
        height={px}
      />
    )
  }

  const label = alt ?? name ?? ""

  return (
    <div
      role="img"
      aria-label={label}
      className={[
        "flex items-center justify-center",
        dim,
        text,
        "bg-muted text-muted-foreground font-medium",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {name ? initials(name) : ""}
    </div>
  )
}

Avatar.displayName = "Avatar"

export default Avatar
