import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import PageHeader, { PageHeaderProps } from "./PageHeader"

describe("PageHeader", () => {
  afterEach(() => {
    cleanup()
  })

  it("renders the page title as an <h1>", () => {
    render(<PageHeader title="Blog" />)

    const heading = screen.getByRole("heading", { level: 1, name: "Blog" })
    expect(heading).toBeInTheDocument()
  })

  it("renders the optional description when provided", () => {
    render(
      <PageHeader title="Blog" description="Read my latest posts" />
    )

    expect(screen.getByText("Read my latest posts")).toBeInTheDocument()
  })

  it("does not render description when not provided", () => {
    render(<PageHeader title="Blog" />)

    expect(screen.queryByRole("heading", { level: 1 })).toBeInTheDocument()
    expect(screen.queryAllByText(/Read my latest posts/i)).toHaveLength(0)
  })

  it("applies extra className to the container", () => {
    render(<PageHeader title="Blog" className="custom-header" />)

    const heading = screen.getByRole("heading", { level: 1 })
    expect(heading.parentElement).toHaveClass("custom-header")
  })

  it("exposes a displayName", () => {
    expect(PageHeader.displayName).toBe("PageHeader")
  })

  it("accepts all PageHeaderProps without error", () => {
    const props: PageHeaderProps = {
      title: "About",
      description: "Learn more about me",
      size: "narrow",
      className: "my-class",
    }
    render(<PageHeader {...props} />)

    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeInTheDocument()
    expect(screen.getByText("Learn more about me")).toBeInTheDocument()
  })
})
