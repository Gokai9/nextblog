import { describe, it, expect, afterEach, beforeEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import BlogList from "./BlogList"
import type { Post } from "@/data/posts"

function makePosts(): Post[] {
  // Ordered newest -> first, as the server wrapper would deliver them.
  return [
    {
      title: "Fifth Post",
      slug: "fifth-post",
      date: "2024-05-01",
      description: "Description 5",
      body: "React and design body",
      category: ["react", "design"],
    },
    {
      title: "Fourth Post",
      slug: "fourth-post",
      date: "2024-04-05",
      description: "Description 4",
      body: "Tech body",
      category: ["tech"],
    },
    {
      title: "Third Post",
      slug: "third-post",
      date: "2024-03-10",
      description: "Description 3",
      body: "Design body",
      category: ["design"],
    },
    {
      title: "Second Post",
      slug: "second-post",
      date: "2024-02-20",
      description: "Description 2",
      body: "Tech and typescript body",
      category: ["tech", "typescript"],
    },
    {
      title: "First Post",
      slug: "first-post",
      date: "2024-01-15",
      description: "Description 1",
      body: "Tech and react body",
      category: ["tech", "react"],
    },
  ]
}

const postsPerPage = 2

function renderBlogList(posts: Post[] = makePosts()) {
  return render(<BlogList posts={posts} />)
}

function visibleTitles() {
  return Array.from(
    document.querySelectorAll<HTMLElement>('a[href^="/blog/"]')
  ).map((el) => el.textContent)
}

describe("BlogList (search / filter / pagination)", () => {
  beforeEach(() => {
    cleanup()
  })

  afterEach(() => {
    cleanup()
  })

  it("renders the first page of posts via BlogCard", () => {
    renderBlogList()

    expect(visibleTitles()).toEqual(["Fifth Post", "Fourth Post"])
    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Next" })).not.toBeDisabled()
  })

  it("search filters posts and resets to page 1", () => {
    renderBlogList()

    const search = screen.getByLabelText("Search posts")
    fireEvent.change(search, { target: { value: "react" } })

    // Fifth Post (react, design) and First Post (tech, react) match.
    expect(visibleTitles()).toEqual(["Fifth Post", "First Post"])
    expect(screen.getByText("Page 1 of 1")).toBeInTheDocument()
    expect(screen.queryByText("Fourth Post")).not.toBeInTheDocument()
  })

  it("category filter filters posts and resets to page 1", () => {
    renderBlogList()

    // Go to page 2 first, then change category — must reset to page 1.
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument()

    const category = screen.getByLabelText("Category filter")
    fireEvent.change(category, { target: { value: "design" } })

    // Fifth Post (react, design) and Third Post (design) match.
    expect(visibleTitles()).toEqual(["Fifth Post", "Third Post"])
    expect(screen.getByText("Page 1 of 1")).toBeInTheDocument()
    expect(screen.queryByText("Fourth Post")).not.toBeInTheDocument()
  })

  it("pagination next/previous works", () => {
    renderBlogList()

    expect(visibleTitles()).toEqual(["Fifth Post", "Fourth Post"])

    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(visibleTitles()).toEqual(["Third Post", "Second Post"])
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(visibleTitles()).toEqual(["First Post"])
    expect(screen.getByText("Page 3 of 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled()

    fireEvent.click(screen.getByRole("button", { name: "Previous" }))
    expect(visibleTitles()).toEqual(["Third Post", "Second Post"])
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument()
  })

  it("previous is disabled on the first page", () => {
    renderBlogList()
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled()
  })

  it("shows 'No posts found' when nothing matches", () => {
    renderBlogList()

    const search = screen.getByLabelText("Search posts")
    fireEvent.change(search, { target: { value: "nonexistent" } })

    expect(visibleTitles()).toEqual([])
    expect(screen.getByText("No posts found.")).toBeInTheDocument()
    expect(screen.getByText("Page 1 of 0")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled()
  })

  it("does not render posts beyond postsPerPage", () => {
    renderBlogList()
    expect(visibleTitles()).toHaveLength(postsPerPage)
    expect(screen.queryByText("Third Post")).not.toBeInTheDocument()
  })
})
