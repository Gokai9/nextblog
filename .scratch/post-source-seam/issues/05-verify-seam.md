# 05: Verify seam: cache + config + error behavior

**What to build:** Manual/smoke test: set `POSTS_DIR` to temp fixture, verify cache hit on second `getPosts()`, verify `getPost()` O(1), verify missing slug returns `undefined` (not throw), verify all 3 pages load.

**Blocked by:** 02, 03, 04

**Status:** ready-for-agent

- [ ] Set `POSTS_DIR` to temp fixture directory with known `.mdx` files
- [ ] Verify `getPosts()` returns parsed posts correctly
- [ ] Verify second call to `getPosts()` returns cached result (mtime match)
- [ ] Verify `getPost(slug)` returns `Post | undefined` without throwing
- [ ] Verify missing slug returns `undefined` (not throw)
- [ ] Verify TypeScript compiles with `npx tsc --noEmit`