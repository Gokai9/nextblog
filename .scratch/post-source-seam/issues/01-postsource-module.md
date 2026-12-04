# 01: PostSource module: interface + FS adapter

**What to build:** `data/posts/index.ts` exports `PostSource` (interface + `Post` type); `data/posts/source-fs.ts` implements `getPosts()` / `getPost()` with `POSTS_DIR` env var and mtime-keyed cache. No callers updated yet.

**Blocked by:** None (can start immediately)

**Status:** ✅ **DONE**

- [x] `data/posts/index.ts` exports `Post` type and `PostSource` object
- [x] `data/posts/source-fs.ts` implements `getPosts()` reading from `POSTS_DIR` (default `./data/mdxblog/`)
- [x] `getPosts()` uses mtime-keyed in-memory cache
- [x] `getPost(slug)` delegates to cached `getPosts()` and returns `Post | undefined`
- [x] No callers updated in this ticket (module only)