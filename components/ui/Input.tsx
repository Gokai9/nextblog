import type { ReactNode } from "react"
import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from "react"

export type InputVariant = "default" | "search" | "textarea"

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  /** Input variant. "default" (plain text), "search" (leading icon) or "textarea". Defaults to "default". */
  variant?: InputVariant
  /** Accessible label rendered above the input. */
  label?: string
  /** Helper text rendered below the input. */
  helperText?: string
  /** Error message rendered below the input (shows destructive border/text). */
  error?: string
  /** Leading icon (ReactNode) for the search variant. */
  icon?: ReactNode
}

const Input = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputProps & Partial<TextareaHTMLAttributes<HTMLTextAreaElement>>
>(
  (
    {
      variant = "default",
      label,
      helperText,
      error,
      icon,
      className,
      disabled,
      required,
      id,
      name,
      placeholder,
      type = "text",
      ...rest
    },
    ref,
  ) => {
    const isTextarea = variant === "textarea"
    const isSearch = variant === "search"
    const inputId = id || "input"
    const hasError = !!error
    const describedby: string[] = []
    if (helperText) describedby.push(`${inputId}-helper`)
    if (error) describedby.push(`${inputId}-error`)

    const base = [
      "block w-full rounded-xl border bg-primary text-foreground",
      `border-${hasError ? "destructive" : "border"}`,
      "placeholder:text-muted-foreground",
      "disabled:bg-muted disabled:text-muted-foreground",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      "focus:border-ring focus:ring-1 focus:ring-ring outline-none",
      "transition-colors duration-200 ease-out motion-reduce:transition-none",
    ]
      .filter(Boolean)
      .join(" ")

    const variantClass =
      variant === "textarea"
        ? "min-h-[100px] resize-y py-2"
        : isSearch
          ? "pl-10 pr-4 py-2"
          : "pl-4 pr-4 py-2"

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-primary">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && !isTextarea && (
            <span
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {icon}
            </span>
          )}
          {isTextarea ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              id={inputId}
              name={name}
              placeholder={placeholder}
              disabled={disabled}
              required={required}
              className={`${base} ${variantClass} ${className ?? ""}`}
              aria-describedby={
                describedby.length ? describedby.join(" ") : undefined
              }
              aria-invalid={hasError || undefined}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              id={inputId}
              name={name}
              type={type}
              placeholder={placeholder}
              disabled={disabled}
              required={required}
              className={`${base} ${variantClass} ${className ?? ""}`}
              aria-describedby={
                describedby.length ? describedby.join(" ") : undefined
              }
              aria-invalid={hasError || undefined}
              {...(rest as InputHTMLAttributes<HTMLInputElement>)}
            />
          )}
          {isSearch && icon && (
            <span
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {icon}
            </span>
          )}
        </div>
        {helperText && (
          <p id={`${inputId}-helper`} className="text-sm text-muted-foreground">
            {helperText}
          </p>
        )}
        {error && (
          <p id={`${inputId}-error`} className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = "Input"

export default Input
