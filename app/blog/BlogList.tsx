"use client"
import { Post } from "@/data/posts"
import {
  filterPosts,
  getCategories,
  paginatePosts,
  sortPostsByDate,
} from "@/data/posts/blog-model"
import BlogCard from "@/components/ui/BlogCard"
import Button from "@/components/ui/Button"
import Container from "@/components/ui/Container"
import Input from "@/components/ui/Input"
import PageHeader from "@/components/ui/PageHeader"
import Select from "@/components/ui/Select"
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
    <Container as="main" className="py-10">
      <PageHeader title="My Blog" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Input
          id="blog-search"
          label="Search posts"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setCurrentPage(1)
          }}
        />
        <Select
          id="blog-category"
          label="Category filter"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value)
            setCurrentPage(1)
          }}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </Select>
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
        <Button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <span className="flex items-center">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </Button>
      </div>
    </Container>
  )
}

BlogList.displayName = "BlogList"
