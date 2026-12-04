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