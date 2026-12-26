/** Sub-path the site is served from (GitHub Pages: "/repo-name"). Empty on a normal domain. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Resolves a file in /public. In the normal Next.js build this returns the
 * path, prefixed with the sub-path if there is one. The single-file standalone build injects a map of inlined
 * data URIs on `globalThis.__CLINICY_ASSETS__`, so the same components work
 * with no server.
 */
type AssetMap = Record<string, string>;

export function asset(path: string): string {
  const map = (globalThis as { __CLINICY_ASSETS__?: AssetMap }).__CLINICY_ASSETS__;
  return map?.[path] ?? BASE + path;
}
