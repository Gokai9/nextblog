import type { Post } from "./index";

export function filterPosts(
  posts: Post[],
  searchQuery: string,
  categoryFilter: string
): Post[] {
  if (searchQuery.trim() === "" && categoryFilter === "All") {
    return [...posts];
  }

  const normalizedQuery = searchQuery.toLowerCase().trim();

  return posts.filter((post) => {
    const matchesSearch =
      normalizedQuery === "" ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.body.toLowerCase().includes(normalizedQuery);

    const matchesCategory =
      categoryFilter === "All" || post.category.includes(categoryFilter);

    return matchesSearch && matchesCategory;
  });
}

export function sortPostsByDate(posts: Post[]): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export interface PaginatedResult {
  items: Post[];
  totalPages: number;
  currentPage: number;
}

export function paginatePosts(
  posts: Post[],
  page: number,
  perPage: number
): PaginatedResult {
  if (perPage <= 0) {
    return { items: [], totalPages: 0, currentPage: page };
  }

  const totalPages = Math.ceil(posts.length / perPage);
  const currentPage = Math.max(1, Math.min(page, totalPages));

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  return {
    items: posts.slice(start, end),
    totalPages,
    currentPage,
  };
}

export function getCategories(posts: Post[]): string[] {
  const categories = new Set<string>();
  for (const post of posts) {
    for (const category of post.category) {
      categories.add(category);
    }
  }
  return ["All", ...Array.from(categories).sort()];
}