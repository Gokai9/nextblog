export type Post = {
  title: string;
  slug: string;
  date: string;
  description: string;
  body: string;
  category: string[];
};

export type Posts = {
  posts: Post;
};

export { PostSource } from "./source-fs";
export {
  filterPosts,
  sortPostsByDate,
  paginatePosts,
  getCategories,
  type PaginatedResult,
} from "./blog-model";