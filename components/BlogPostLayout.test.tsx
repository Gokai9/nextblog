import { afterEach, describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import BlogPostLayout, { DEFAULT_RELATED_COUNT } from "./BlogPostLayout";

vi.mock("@/data/mdx/Layout", () => ({
  Layout: ({ children }: { children: unknown }) => (
    <div data-testid="mdx-layout">{String(children)}</div>
  ),
}));

const makePost = (overrides: Partial<import("@/data/posts").Post> = {}) => ({
  title: "Judul Postingan",
  slug: "judul-postingan",
  date: "2024-01-01",
  description: "Deskripsi singkat.",
  body: "<p>Isi postingan.</p>",
  category: ["React", "JavaScript"],
  ...overrides,
});

const makePosts = (slugs: string[]) =>
  slugs.map((slug) => ({
    title: `Title ${slug}`,
    slug,
    date: "2024-01-01",
    description: `Desc ${slug}`,
    body: `Body ${slug}`,
    category: ["cat"],
  }));

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => cleanup());

describe("BlogPostLayout", () => {
  it("renders the post title and date", () => {
    const post = makePost();
    const posts = makePosts(["a", "b", "c"]);
    render(<BlogPostLayout post={post} posts={posts} />);

    expect(screen.getByText("Judul Postingan")).toBeInTheDocument();
    expect(screen.getByText(/Dipublikasikan pada 2024-01-01/)).toBeInTheDocument();
  });

  it("renders the post body inside the MDX layout", () => {
    const post = makePost();
    const posts = makePosts(["a", "b", "c"]);
    render(<BlogPostLayout post={post} posts={posts} />);

    expect(screen.getByTestId("mdx-layout")).toBeInTheDocument();
    expect(screen.getByTestId("mdx-layout").textContent).toContain(
      "Isi postingan.",
    );
  });

  it("renders a category list in the sidebar", () => {
    const post = makePost({ category: ["React", "JavaScript"] });
    const posts = makePosts(["a", "b", "c"]);
    render(<BlogPostLayout post={post} posts={posts} />);

    expect(screen.getByText("Kategori")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
  });

  it("renders related posts from selectRelatedPosts", () => {
    const post = makePost({ slug: "judul-postingan" });
    const posts = makePosts(["a", "b", "c", "judul-postingan"]);
    render(<BlogPostLayout post={post} posts={posts} />);

    expect(screen.getByText("Postingan Terbaru")).toBeInTheDocument();
    // Related posts are rendered as links; the current post is excluded.
    const relatedLinks = screen.getAllByRole("link", { name: /^Title /i });
    expect(relatedLinks.length).toBeLessThanOrEqual(DEFAULT_RELATED_COUNT);
    // Current post's slug must never appear among related-post hrefs.
    expect(
      relatedLinks.map((link) => link.getAttribute("href")),
    ).not.toContain(`/blog/${post.slug}`);
  });

  it("responsive sidebar collapse: stacked on mobile, two columns on lg", () => {
    const post = makePost();
    const posts = makePosts(["a", "b", "c"]);
    render(<BlogPostLayout post={post} posts={posts} />);

    const grid = screen.getByTestId("blog-layout-grid");
    // Mobile default: stacked column.
    expect(grid).toHaveClass("flex-col");
    expect(grid).not.toHaveClass("flex-row");
    // lg+: two columns side by side.
    expect(grid).toHaveClass("lg:flex-row");

    const sidebar = screen.getByText("Kategori").closest("aside");
    expect(sidebar).toHaveClass("w-full");
    expect(sidebar).toHaveClass("lg:w-1/3");
  });
});
