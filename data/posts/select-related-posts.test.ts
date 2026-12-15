import { describe, it, expect } from "vitest";
import { selectRelatedPosts } from "./select-related-posts";
import type { Post } from "./index";

function makePosts(slugs: string[]): Post[] {
  return slugs.map((slug, i) => ({
    title: `Title ${slug}`,
    slug,
    date: `2024-01-${String(i + 1).padStart(2, "0")}`,
    description: `Desc ${slug}`,
    body: `Body ${slug}`,
    category: ["cat"],
  }));
}

describe("selectRelatedPosts", () => {
  const slugs = ["a", "b", "c", "d", "e"];
  const posts = makePosts(slugs);

  it("returns a new array and does not mutate the input", () => {
    const original = [...posts];
    const originalSlugs = original.map((p) => p.slug);
    const result = selectRelatedPosts(posts, 3);

    // Input array content is unchanged
    expect(posts).toEqual(original);
    expect(posts.map((p) => p.slug)).toEqual(originalSlugs);
    // Returned array is a different reference
    expect(result).not.toBe(posts);
  });

  it("filters out the post with slug === excludeSlug", () => {
    const result = selectRelatedPosts(posts, 10, "c");
    const slugs = result.map((p) => p.slug);
    expect(slugs).not.toContain("c");
    expect(slugs).toHaveLength(4); // 5 - 1 excluded
  });

  it("returns at most count posts", () => {
    const result = selectRelatedPosts(posts, 3);
    expect(result).toHaveLength(3);
  });

  it("returns [] when count <= 0", () => {
    expect(selectRelatedPosts(posts, 0)).toEqual([]);
    expect(selectRelatedPosts(posts, -1)).toEqual([]);
  });

  it("returns [] for empty input", () => {
    expect(selectRelatedPosts([], 3)).toEqual([]);
  });

  it("returns all available when count > available", () => {
    const result = selectRelatedPosts(posts, 10);
    expect(result).toHaveLength(5);
    expect(result.map((p) => p.slug).sort()).toEqual([...slugs].sort());
  });

  it("produces the same order across repeated calls (deterministic)", () => {
    const orders = new Set<string>();
    for (let i = 0; i < 20; i++) {
      orders.add(selectRelatedPosts(posts, 5).map((p) => p.slug).join(","));
    }
    // With date-based sort, the order is deterministic across calls.
    expect(orders.size).toBe(1);
  });
});