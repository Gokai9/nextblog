# 05: Verify seam behavior (end-to-end)

**What to build:** Manual/smoke test: `[slug]` page loads without mutation error, sidebar renders 3 posts excluding current post.

**Blocked by:** 02, 03

**Status:** ✅ **DONE**

- [x] Blog post page renders with sidebar showing 3 related posts
- [x] Current post slug is not in sidebar list (`excludeSlug = post.slug`)
- [x] Sidebar posts list is not mutated between page loads (`selectRelatedPosts` returns a new array)
- [x] `npx tsc --noEmit` passes (exit code 0)