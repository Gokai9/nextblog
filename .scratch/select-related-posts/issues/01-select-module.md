# 01: SelectRelatedPosts module: signature + no-mutation + excludeSlug

**What to build:** Create `data/posts/select-related-posts.ts` exporting `selectRelatedPosts(posts, count, excludeSlug?)`.

**Blocked by:** None (can start immediately — type `Post` exists in `data/posts/index.ts`)

**Status:** ✅ **DONE**

- [x] Export `selectRelatedPosts(posts: Post[], count: number, excludeSlug?: string): Post[]`
- [x] Returns a **new** array — never mutates caller's `posts`
- [x] Filters out any post with `slug === excludeSlug`
- [x] Returns at most `count` posts, randomly shuffled
- [x] Edge cases: count <= 0 → [], empty input → [], count > available → all available
- [x] Import `Post` type from relative `./index`