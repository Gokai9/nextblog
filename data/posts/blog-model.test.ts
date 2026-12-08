import { describe, it, expect } from "vitest";
import {
  filterPosts,
  sortPostsByDate,
  paginatePosts,
  getCategories,
} from "./blog-model";
import type { Post } from "./index";

function makePosts(): Post[] {
  return [
    {
      title: "First Post",
      slug: "first-post",
      date: "2024-01-15",
      description: "Description 1",
      body: "This is the first post body",
      category: ["tech", "react"],
    },
    {
      title: "Second Post",
      slug: "second-post",
      date: "2024-02-20",
      description: "Description 2",
      body: "This is the second post body",
      category: ["tech", "typescript"],
    },
    {
      title: "Third Post",
      slug: "third-post",
      date: "2024-03-10",
      description: "Description 3",
      body: "This is the third post body",
      category: ["design"],
    },
    {
      title: "Fourth Post",
      slug: "fourth-post",
      date: "2024-04-05",
      description: "Description 4",
      body: "This is the fourth post body",
      category: ["tech"],
    },
    {
      title: "Fifth Post",
      slug: "fifth-post",
      date: "2024-05-01",
      description: "Description 5",
      body: "This is the fifth post body",
      category: ["react", "design"],
    },
  ];
}

describe("filterPosts", () => {
  const posts = makePosts();

  it("returns a new array and does not mutate the input", () => {
    const original = [...posts];
    const result = filterPosts(posts, "", "All");

    expect(posts).toEqual(original);
    expect(result).not.toBe(posts);
  });

  it("returns all posts when searchQuery is empty and categoryFilter is All", () => {
    const result = filterPosts(posts, "", "All");
    expect(result).toHaveLength(5);
  });

  it("filters by searchQuery matching title", () => {
    const result = filterPosts(posts, "First", "All");
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("first-post");
  });

  it("filters by searchQuery matching body", () => {
    const result = filterPosts(posts, "second post body", "All");
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("second-post");
  });

  it("filters by searchQuery case-insensitive", () => {
    const result = filterPosts(posts, "THIRD", "All");
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("third-post");
  });

  it("filters by categoryFilter", () => {
    const result = filterPosts(posts, "", "design");
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.slug).sort()).toEqual(
      ["third-post", "fifth-post"].sort()
    );
  });

  it("combines searchQuery and categoryFilter", () => {
    const result = filterPosts(posts, "post", "tech");
    expect(result).toHaveLength(3);
    expect(result.every((p) => p.category.includes("tech"))).toBe(true);
  });

  it("returns empty array when no matches", () => {
    const result = filterPosts(posts, "nonexistent", "All");
    expect(result).toEqual([]);
  });

  it("returns empty array when category has no posts", () => {
    const result = filterPosts(posts, "", "nonexistent");
    expect(result).toEqual([]);
  });

  it("handles empty input array", () => {
    const result = filterPosts([], "anything", "All");
    expect(result).toEqual([]);
  });

  it("treats whitespace-only searchQuery as empty", () => {
    const result = filterPosts(posts, "   ", "All");
    expect(result).toHaveLength(5);
  });
});

describe("sortPostsByDate", () => {
  const posts = makePosts();

  it("returns a new array and does not mutate the input", () => {
    const original = [...posts];
    const result = sortPostsByDate(posts);

    expect(posts).toEqual(original);
    expect(result).not.toBe(posts);
  });

  it("sorts posts newest first (descending)", () => {
    const result = sortPostsByDate(posts);
    const dates = result.map((p) => p.date);
    expect(dates).toEqual(["2024-05-01", "2024-04-05", "2024-03-10", "2024-02-20", "2024-01-15"]);
  });

  it("handles empty input array", () => {
    const result = sortPostsByDate([]);
    expect(result).toEqual([]);
  });

  it("handles single post", () => {
    const single = [posts[0]];
    const result = sortPostsByDate(single);
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("first-post");
  });
});

describe("paginatePosts", () => {
  const posts = makePosts();
  // paginatePosts expects posts already sorted by date (newest first)
  const sortedPosts = sortPostsByDate(posts);

  it("returns correct items for page 1", () => {
    const result = paginatePosts(sortedPosts, 1, 2);
    expect(result.items).toHaveLength(2);
    expect(result.items.map((p) => p.slug)).toEqual(["fifth-post", "fourth-post"]);
    expect(result.currentPage).toBe(1);
    expect(result.totalPages).toBe(3);
  });

  it("returns correct items for page 2", () => {
    const result = paginatePosts(sortedPosts, 2, 2);
    expect(result.items).toHaveLength(2);
    expect(result.items.map((p) => p.slug)).toEqual(["third-post", "second-post"]);
    expect(result.currentPage).toBe(2);
    expect(result.totalPages).toBe(3);
  });

  it("returns correct items for last page", () => {
    const result = paginatePosts(sortedPosts, 3, 2);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].slug).toBe("first-post");
    expect(result.currentPage).toBe(3);
    expect(result.totalPages).toBe(3);
  });

  it("clamps page to 1 when page < 1", () => {
    const result = paginatePosts(posts, 0, 2);
    expect(result.currentPage).toBe(1);
    expect(result.items).toHaveLength(2);
  });

  it("clamps page to totalPages when page > totalPages", () => {
    const result = paginatePosts(posts, 10, 2);
    expect(result.currentPage).toBe(3);
  });

  it("returns empty items when perPage <= 0", () => {
    const result = paginatePosts(posts, 1, 0);
    expect(result.items).toEqual([]);
    expect(result.totalPages).toBe(0);
  });

  it("handles empty input array", () => {
    const result = paginatePosts([], 1, 2);
    expect(result.items).toEqual([]);
    expect(result.totalPages).toBe(0);
    expect(result.currentPage).toBe(1);
  });

  it("does not mutate input array", () => {
    const original = [...posts];
    paginatePosts(posts, 1, 2);
    expect(posts).toEqual(original);
  });
});

describe("getCategories", () => {
  const posts = makePosts();

  it("returns unique sorted categories prepended with All", () => {
    const result = getCategories(posts);
    expect(result).toEqual(["All", "design", "react", "tech", "typescript"]);
  });

  it("returns only All for empty input", () => {
    const result = getCategories([]);
    expect(result).toEqual(["All"]);
  });

  it("handles posts with no categories", () => {
    const postsNoCat: typeof posts = [
      { ...posts[0], category: [] },
      { ...posts[1], category: [] },
    ];
    const result = getCategories(postsNoCat);
    expect(result).toEqual(["All"]);
  });

  it("does not mutate input array", () => {
    const original = [...posts];
    getCategories(posts);
    expect(posts).toEqual(original);
  });

  it("handles duplicate categories across posts", () => {
    const result = getCategories(posts);
    const uniqueCategories = new Set(result.slice(1));
    expect(uniqueCategories.size).toBe(result.length - 1);
  });
});