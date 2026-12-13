import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import Select from "./Select"

describe("Select", () => {
  afterEach(() => {
    cleanup()
  })

  it("renders the label above the select", () => {
    render(
      <Select label="Category filter" id="blog-category">
        <option value="All">All Categories</option>
        <option value="design">Design</option>
      </Select>
    )

    expect(screen.getByLabelText("Category filter")).toBeInTheDocument()
  })

  it("forwards value and onChange to the underlying select", () => {
    let selected = ""
    render(
      <Select
        label="Category filter"
        id="blog-category"
        value="All"
        onChange={(e) => {
          selected = e.target.value
        }}
      >
        <option value="All">All Categories</option>
        <option value="design">Design</option>
      </Select>
    )

    fireEvent.change(screen.getByLabelText("Category filter"), {
      target: { value: "design" },
    })

    expect(selected).toBe("design")
  })

  it("applies extra className to the select", () => {
    render(
      <Select label="Category filter" id="blog-category" className="my-select">
        <option value="All">All Categories</option>
      </Select>
    )

    expect(screen.getByLabelText("Category filter")).toHaveClass("my-select")
  })

  it("exposes a displayName", () => {
    expect(Select.displayName).toBe("Select")
  })
})
