# 04: Blog client component: use PostSource

**What to build:** `app/blog/blog.tsx` imports `{ PostSource }`, calls `PostSource.getPosts()`; filter/sort/paginate logic unchanged. Client component renders paginated list.

**Blocked by:** 01

**Status:** ✅ **NO CHANGES NEEDED**

- [x] `app/blog/blog.tsx` receives `posts` as props from parent (`app/blog/page.tsx`)
- [x] No direct import of `getPosts`/`getPost` in this component
- [x] Type import `Post` from `@/data/posts` still works (re-exported)