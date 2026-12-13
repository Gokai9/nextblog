// layout.tsx - Stays as Server Component

import BlogList from "@/app/blog/BlogList"
import { PostSource } from "@/data/posts"
import { sortPostsByDate } from "@/data/posts/blog-model"
import meta from "../../components/helper/metadata"

export const metadata = meta("Blogs", "Programming Blogs")

export default async function BlogsPage() {
  const posts = await PostSource.getPosts()
  const sortedPosts = sortPostsByDate(posts)
  return <BlogList posts={sortedPosts} />
}
