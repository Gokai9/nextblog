"use client"
import { Post } from "@/data/posts";
import {
  filterPosts,
  sortPostsByDate,
  paginatePosts,
  getCategories,
  type PaginatedResult,
} from "@/data/posts/blog-model";
import BlogCard from "../../components/ui/BlogCard";
import { useState, useMemo } from "react";

export default function Blog({
  posts,
}: {
  posts: Post[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 2;

  const categories = useMemo(() => getCategories(posts), [posts]);

  const filteredPosts = useMemo(
    () => filterPosts(posts, searchQuery, categoryFilter),
    [posts, searchQuery, categoryFilter]
  );

  const sortedPosts = useMemo(
    () => sortPostsByDate(filteredPosts),
    [filteredPosts]
  );

  const paginatedResult = useMemo(
    () => paginatePosts(sortedPosts, currentPage, postsPerPage),
    [sortedPosts, currentPage, postsPerPage]
  );

  const { items: paginatedPosts, totalPages } = paginatedResult;

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-center mb-6">My Blog</h1>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="p-2 border border-gray-300 rounded-md"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        {/* Blog Posts */}
        <div className="space-y-8">
          {paginatedPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="bg-blue-500 text-white p-2 rounded-md disabled:opacity-50"
          >
            Previous
          </button>
          <span className="flex items-center">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="bg-blue-500 text-white p-2 rounded-md disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}