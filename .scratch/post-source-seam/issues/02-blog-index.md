# 02: Blog index page: use PostSource

**What to build:** `app/blog/page.tsx` imports `{ PostSource }` from `@/data/posts`, calls `PostSource.getPosts()`. Page renders post list.

**Blocked by:** 01

**Status:** ✅ **DONE**

- [x] `app/blog/page.tsx` imports `{ PostSource }` from `@/data/posts`
- [x] Calls `PostSource.getPosts()` instead of old `getPosts()`
- [x] No other changes to the page