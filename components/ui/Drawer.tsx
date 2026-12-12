"use client"

import * as React from "react"
import * as ReactDOM from "react-dom"

export interface DrawerProps {
  /** Whether the drawer is open. Defaults to false. */
  open?: boolean
  /** Callback fired when the drawer requests to close (ESC or backdrop click). */
  onClose?: () => void
  /** Drawer placement. "left" | "right" | "bottom". Defaults to "left". */
  side?: "left" | "right" | "bottom"
  /** Whether to close on backdrop click. Defaults to true. */
  closeOnBackdropClick?: boolean
  /** Whether to close on ESC key. Defaults to true. */
  closeOnEsc?: boolean
  /** Additional Tailwind classes for the drawer panel. */
  className?: string
  /** Children rendered inside the drawer panel. */
  children?: React.ReactNode
}

type DrawerSide = "left" | "right" | "bottom"

const SIDE_VARIANTS: Record<DrawerSide, string> = {
  left: "fixed top-0 left-0 h-full w-full max-w-xs z-[60] transform transition duration-300 ease-out",
  right: "fixed top-0 right-0 h-full w-full max-w-xs z-[60] transform transition duration-300 ease-out",
  bottom: "fixed bottom-0 left-0 right-0 h-[50vh] z-[60] transform transition duration-300 ease-out",
}

const SIDE_INITIAL: Record<DrawerSide, string> = {
  left: "-translate-x-full",
  right: "translate-x-full",
  bottom: "translate-y-full",
}

const SIDE_OPEN: Record<DrawerSide, string> = {
  left: "translate-x-0",
  right: "translate-x-0",
  bottom: "translate-y-0",
}

export function Drawer({
  open = false,
  onClose,
  side = "left",
  closeOnBackdropClick = true,
  closeOnEsc = true,
  className,
  children,
}: DrawerProps) {
  const panelRef = React.useRef<HTMLDivElement>(null)

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // Starts true when motion is reduced so the panel appears in place without a
  // slide-in frame; otherwise starts false and animates in after mount.
  const [entered, setEntered] = React.useState(() => prefersReducedMotion)
  const [exiting, setExiting] = React.useState(false)
  // Tracks whether the panel has ever been visible, so an initially-closed
  // drawer stays unmounted while a previously-opened one can slide out on close.
  const hasBeenEntered = React.useRef(prefersReducedMotion)

  const requestClose = React.useCallback(() => {
    onClose?.()
  }, [onClose])

  // Animate the panel in after mount (slide-in), and out on close (slide-out),
  // unless motion is reduced. setState in the open branch runs inside a
  // requestAnimationFrame callback (never synchronously in the effect body) to
  // avoid cascading renders; the close branch's synchronous setState is the
  // intentional trigger of the exit transition. `entered` is deliberately NOT a
  // dependency, so setEntered(false) cannot re-run this effect and clear the
  // close timeout.
  React.useEffect(() => {
    if (open) {
      if (prefersReducedMotion) {
        hasBeenEntered.current = true
        return undefined
      }
      const id = requestAnimationFrame(() => {
        setEntered(true)
        setExiting(false)
        hasBeenEntered.current = true
      })
      return () => cancelAnimationFrame(id)
    }
    // Closing: only animate out if the panel was previously visible. Keep the
    // panel mounted long enough to slide out, then unmount.
    if (hasBeenEntered.current) {
      const id = setTimeout(() => {
        setEntered(false)
        setExiting(false)
      }, 300)
      setEntered(false)
      setExiting(true)
      return () => clearTimeout(id)
    }
    return undefined
  }, [open, prefersReducedMotion])

  // Close on ESC key (single document-level listener; the wrapper does not
  // duplicate Escape handling, so onClose fires once per Escape).
  React.useEffect(() => {
    if (!open || !closeOnEsc) return undefined
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        requestClose()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, closeOnEsc, requestClose])

  const handleBackdropClick = React.useCallback(
    (event: React.MouseEvent) => {
      if (!closeOnBackdropClick) return
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        requestClose()
      }
    },
    [closeOnBackdropClick, requestClose],
  )

  if (!open && !exiting) return null

  const animationClasses = prefersReducedMotion
    ? ""
    : exiting || !entered ? SIDE_INITIAL[side] : SIDE_OPEN[side]

  const portalClasses = [
    "fixed inset-0 z-[50] bg-black/40 backdrop-blur-sm",
    closeOnBackdropClick ? "cursor-pointer" : "",
  ]
    .filter(Boolean)
    .join(" ")

  const panelClasses = [
    SIDE_VARIANTS[side],
    "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl",
    animationClasses,
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-[60] flex"
      onClick={handleBackdropClick}
    >
      <div className={portalClasses} aria-hidden="true" />
      <div
        ref={panelRef}
        className={panelClasses}
        role="dialog"
        aria-modal="true"
        aria-label="Drawer"
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

Drawer.displayName = "Drawer"

export interface DrawerCloseProps {
  /** Additional Tailwind classes for the close button. */
  className?: string
  /** Callback fired when the close button is clicked. */
  onClose?: () => void
  /** Custom close icon/content. Defaults to an "X" SVG. */
  children?: React.ReactNode
}

export function DrawerClose({ className, onClose, children }: DrawerCloseProps) {
  const classes = [
    "absolute top-2 right-2 z-[61] p-2 text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-200",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button type="button" className={classes} onClick={onClose} aria-label="Close drawer">
      {children ?? (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox=" 0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      )}
    </button>
  )
}

DrawerClose.displayName = "Drawer.Close"
Drawer.Close = DrawerClose

export default Drawer
