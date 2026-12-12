import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, cleanup, screen, fireEvent, waitFor } from "@testing-library/react"
import Drawer, { DrawerClose } from "./Drawer"

const SIDE_INITIAL_CLASS: Record<"left" | "right" | "bottom", string> = {
  left: "-translate-x-full",
  right: "translate-x-full",
  bottom: "translate-y-full",
}

describe("Drawer", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    )
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it("renders nothing when open is false", () => {
    render(<Drawer open={false}>Content</Drawer>)
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
    expect(document.body.textContent).not.toContain("Content")
  })

  it("renders as a portal overlay with role=dialog when open", async () => {
    render(<Drawer open>Hello Drawer</Drawer>)

    expect(document.body).toHaveTextContent("Hello Drawer")

    await waitFor(() => {
      expect(document.body.querySelector('[role="dialog"]')).not.toBeNull()
    })

    const overlay = document.body.querySelector('[role="dialog"]')
    expect(overlay).not.toBeNull()
    expect(overlay).toHaveAttribute("aria-modal", "true")
  })

  it("opens and closes via the open prop", async () => {
    const { rerender } = render(<Drawer open={false}>Content</Drawer>)
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()

    rerender(<Drawer open>Content</Drawer>)
    await waitFor(() => expect(document.body).toHaveTextContent("Content"))

    rerender(<Drawer open={false}>Content</Drawer>)
    await waitFor(() =>
      expect(document.body.querySelector('[role="dialog"]')).toBeNull(),
    )
  })

  it("calls onClose on Escape key", async () => {
    const onClose = vi.fn()
    render(<Drawer open onClose={onClose}>Content</Drawer>)
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())

    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "Escape" })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("calls onClose on backdrop click", async () => {
    const onClose = vi.fn()
    render(<Drawer open onClose={onClose}>Content</Drawer>)
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())

    const backdrop = document.body.querySelector('[aria-hidden="true"]')
    expect(backdrop).not.toBeNull()
    fireEvent.click(backdrop!)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("does not close on backdrop click when closeOnBackdropClick is false", async () => {
    const onClose = vi.fn()
    render(
      <Drawer open onClose={onClose} closeOnBackdropClick={false}>
        Content
      </Drawer>,
    )
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())

    const backdrop = document.body.querySelector('[aria-hidden="true"]')
    fireEvent.click(backdrop!)
    expect(onClose).not.toHaveBeenCalled()
  })

  it("does not close on ESC when closeOnEsc is false", async () => {
    const onClose = vi.fn()
    render(<Drawer open onClose={onClose} closeOnEsc={false}>Content</Drawer>)
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())

    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "Escape" })
    expect(onClose).not.toHaveBeenCalled()
  })

  it.each(["left", "right", "bottom"] as const)(
    "applies placement variant %s",
    (side) => {
      render(<Drawer open side={side}>Content</Drawer>)

      const panel = screen.getByRole("dialog")
      const classes = panel.className

      expect(classes).toContain(SIDE_INITIAL_CLASS[side])
    },
  )

  it("slides out on close before unmounting", async () => {
    const { rerender } = render(<Drawer open side="left">Content</Drawer>)
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())
    // Let the enter animation frame fire so the panel counts as "entered".
    await new Promise((resolve) => requestAnimationFrame(resolve))

    rerender(<Drawer open={false} side="left">Content</Drawer>)
    // Still mounted while exiting, with the slide-out (initial) class.
    const dialog = screen.getByRole("dialog")
    expect(dialog.className).toContain(SIDE_INITIAL_CLASS.left)

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), {
      timeout: 1000,
    })
  })

  it("omits animation classes when prefers-reduced-motion is set", () => {
    const matchMedia = vi.fn((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))
    vi.stubGlobal("matchMedia", matchMedia)

    render(<Drawer open side="left">Content</Drawer>)

    const panel = screen.getByRole("dialog")
    expect(panel.className).not.toContain("-translate-x-full")
  })

  it("renders Drawer.Close button inside the panel", async () => {
    const onClose = vi.fn()
    render(
      <Drawer open onClose={onClose}>
        <Drawer.Close onClose={onClose}>X</Drawer.Close>
      </Drawer>,
    )
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())

    const closeButton = screen.getByRole("button", { name: /close drawer/i })
    expect(closeButton).toBeInTheDocument()
    fireEvent.click(closeButton)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("exposes a displayName", () => {
    expect(Drawer.displayName).toBe("Drawer")
    expect(DrawerClose.displayName).toBe("Drawer.Close")
  })
})
