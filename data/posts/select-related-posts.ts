import { Post } from "./index";

export function selectRelatedPosts(
  posts: Post[],
  count: number,
  excludeSlug?: string
): Post[] {
  if (count <= 0) return [];

  const eligible = posts.filter(
    (post) => post.slug !== excludeSlug
  );

  const shuffled = [...eligible].sort((a, b) => {
    // Sort by date (newest first) so related posts are deterministic
    // across renders — required for visual regression testing.
    const aDate = new Date(a.date).getTime();
    const bDate = new Date(b.date).getTime();
    return bDate - aDate;
  });

  return shuffled.slice(0, count);
}