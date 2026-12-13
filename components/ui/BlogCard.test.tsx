import { describe, it, expect, afterEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import BlogCard from "./BlogCard"
import type { Post } from "@/data/posts"

const post: Post = {
  title: "Hello Next.js",
  slug: "hello-next-js",
  date: "2024-01-15",
  description: "A first look at Next.js and the App Router.",
  body: "This is the full body of the post.",
  category: ["nextjs", "react"],
}

describe("BlogCard", () => {
  afterEach(() => {
    cleanup()
  })

  it("renders the post title as a link to /blog/[slug]", () => {
    render(<BlogCard post={post} />)

    const link = screen.getByRole("link", { name: post.title })
    expect(link).toHaveAttribute("href", `/blog/${post.slug}`)
  })

  it("renders the post date and excerpt", () => {
    render(<BlogCard post={post} />)

    expect(screen.getByText(post.date)).toBeInTheDocument()
    expect(screen.getByText(post.description)).toBeInTheDocument()
  })

  it("renders a category badge for each category", () => {
    render(<BlogCard post={post} />)

    for (const category of post.category) {
      expect(screen.getByText(category)).toBeInTheDocument()
    }
  })

  it("has hover and tap feedback on the card", () => {
    const { container } = render(<BlogCard post={post} />)
    const card = container.firstElementChild as HTMLElement

    expect(card.className).toContain("hover:shadow-strong")
    expect(card.className).toContain("active:scale-95")
  })

  it("exposes a displayName", () => {
    expect(BlogCard.displayName).toBe("BlogCard")
  })
})
