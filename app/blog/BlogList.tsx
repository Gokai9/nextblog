"use client"
import { Post } from "@/data/posts"
import {
  filterPosts,
  getCategories,
  paginatePosts,
  sortPostsByDate,
} from "@/data/posts/blog-model"
import BlogCard from "@/components/ui/BlogCard"
import { useMemo, useState } from "react"

export interface BlogListProps {
  posts: Post[]
}

export default function BlogList({ posts }: BlogListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const POSTS_PER_PAGE = 2

  const categories = useMemo(() => getCategories(posts), [posts])

  const filteredPosts = useMemo(
    () => sortPostsByDate(filterPosts(posts, searchQuery, categoryFilter)),
    [posts, searchQuery, categoryFilter]
  )

  const { items: paginatedPosts, totalPages } = useMemo(
    () => paginatePosts(filteredPosts, currentPage, POSTS_PER_PAGE),
    [filteredPosts, currentPage, POSTS_PER_PAGE]
  )

  const goToPage = (nextPage: number) => {
    setCurrentPage(Math.max(1, Math.min(nextPage, totalPages)))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-6">My Blog</h1>

      {/* Search */}
      <div className="mb-4">
        <input
          aria-label="Search posts"
          type="text"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setCurrentPage(1)
          }}
          className="w-full p-2 border border-border rounded-md text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        />
      </div>

      {/* Category filter */}
      <div className="mb-4">
        <select
          aria-label="Category filter"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value)
            setCurrentPage(1)
          }}
          className="p-2 border border-border rounded-md focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      {/* Blog posts */}
      <div className="space-y-8">
        {paginatedPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
        {paginatedPosts.length === 0 && (
          <p className="text-center text-muted-foreground">No posts found.</p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="bg-primary text-primary-foreground p-2 rounded-md disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Previous
        </button>
        <span className="flex items-center">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="bg-primary text-primary-foreground p-2 rounded-md disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Next
        </button>
      </div>
    </div>
  )
}

BlogList.displayName = "BlogList"
