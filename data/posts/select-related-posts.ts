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

  const shuffled = [...eligible].sort(() => 0.5 - Math.random());

  return shuffled.slice(0, count);
}