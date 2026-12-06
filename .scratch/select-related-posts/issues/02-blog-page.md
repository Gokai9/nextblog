# 02: Update blog post page to use selectRelatedPosts

**What to build:** `app/blog/[slug]/page.tsx` imports `{ selectRelatedPosts }` from `@/data/posts/select-related-posts`, replaces the `getRandomArray(posts, 3)` call in the `Page` component with `selectRelatedPosts(posts, 3)`. The `generateStaticParams` call should remain `PostSource.getPosts()`.

**Blocked by:** 01 (SelectRelatedPosts module)

**Status:** ✅ **DONE**

- [x] Import `{ selectRelatedPosts }` from `@/data/posts/select-related-posts`
- [x] Replace `getRandomArray(posts, 3)` with `selectRelatedPosts(posts, 3)` in the `Page` component (line 29)
- [x] The import of `getRandomArray` is removed
- [x] `posts` array is not mutated after the call