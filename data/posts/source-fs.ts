import "server-only";
import fs from "fs/promises";
import matter from "gray-matter";
import path from "path";
import type { Post } from "./index";

let cache: { mtime: string; posts: Post[] } | null = null;

async function getDirMtime(dir: string): Promise<string> {
  try {
    const stat = await fs.stat(dir);
    return stat.mtimeMs.toString();
  } catch {
    return "0";
  }
}

export const PostSource = {
  async getPosts(): Promise<Post[]> {
    const dir = process.env.POSTS_DIR || "./data/mdxblog/";
    const mtime = await getDirMtime(dir);

    if (cache && cache.mtime === mtime) {
      return cache.posts;
    }

    const entries = await fs.readdir(dir);
    const posts = await Promise.all(
      entries
        .filter((entry) => path.extname(entry) === ".mdx")
        .map(async (entry) => {
          const filePath = path.join(dir, entry);
          const fileContent = await fs.readFile(filePath, "utf8");
          const { data, content } = matter(fileContent);
          return { ...data, body: content } as Post;
        })
    );

    cache = { mtime, posts };
    return posts;
  },

  async getPost(slug: string): Promise<Post | undefined> {
    const posts = await PostSource.getPosts();
    return posts.find((post) => post.slug === slug);
  },
};