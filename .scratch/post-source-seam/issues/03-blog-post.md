# 03: Blog post page: use PostSource

**What to build:** `app/blog/[slug]/page.tsx` imports `{ PostSource }`, uses `PostSource.getPost()` in `generateMetadata` + page, and `PostSource.getPosts()` for sidebar. Page renders single post + sidebar.

**Blocked by:** 01

**Status:** ✅ **DONE**

- [x] `app/blog/[slug]/page.tsx` imports `{ PostSource }` from `@/data/posts`
- [x] `generateMetadata` uses `PostSource.getPost(params.slug)`
- [x] `generateStaticParams` uses `PostSource.getPosts()`
- [x] `Page` component uses `PostSource.getPost(params.slug)` and `PostSource.getPosts()`
- [x] Sidebar `getRandomArray` call unchanged (out of scope)