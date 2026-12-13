import { forwardRef, SelectHTMLAttributes } from "react"

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Accessible label rendered above the select. */
  label?: string
  /** Helper text rendered below the select. */
  helperText?: string
  /** Error message rendered below the select (shows destructive border/text). */
  error?: string
  /** Additional Tailwind classes for composition. */
  className?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      error,
      className,
      disabled,
      required,
      id,
      name,
      children,
      ...rest
    },
    ref,
  ) => {
    const inputId = id || "select"
    const hasError = !!error
    const describedby: string[] = []
    if (helperText) describedby.push(`${inputId}-helper`)
    if (error) describedby.push(`${inputId}-error`)

    const base = [
      "block w-full rounded-xl border bg-primary text-primary-foreground",
      `border-${hasError ? "destructive" : "border"}`,
      "disabled:bg-muted disabled:text-muted-foreground",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      "focus:border-ring focus:ring-1 focus:ring-ring outline-none",
      "transition-colors duration-200 ease-out motion-reduce:transition-none",
      "pl-4 pr-4 py-2",
    ]
      .filter(Boolean)
      .join(" ")

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-primary">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          name={name}
          disabled={disabled}
          required={required}
          className={[base, className].filter(Boolean).join(" ")}
          aria-describedby={
            describedby.length ? describedby.join(" ") : undefined
          }
          aria-invalid={hasError || undefined}
          {...rest}
        >
          {children}
        </select>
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

Select.displayName = "Select"

export default Select
