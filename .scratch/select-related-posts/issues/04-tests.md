# 04: Tests for selectRelatedPosts

**What to build:** Test `selectRelatedPosts` external behavior (no-mutation, excludeSlug, count limits, edge cases).

**Blocked by:** 01 (SelectRelatedPosts module)

**Status:** ✅ **DONE**

- [x] Fixture: array of posts with known slugs
- [x] Assert original `posts` array is untouched after call (mutation test)
- [x] Assert `excludeSlug` post is omitted from result
- [x] Assert at most `count` posts returned
- [x] Assert edge cases: count <= 0 → [], empty input → [], count > available → all available
- [x] Assert repeated calls give different results (shuffle varies)
- [x] `npx vitest run data/posts/select-related-posts.test.ts` — 7 passed
- [x] `npx tsc --noEmit` — exit 0