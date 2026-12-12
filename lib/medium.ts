import { cacheLife } from "next/cache";
import { MEDIUM_FEED_URL } from "@/content/blogs";
import savedPosts from "@/content/medium-archive.json";
import { mergePosts, parseFeed } from "@/lib/medium-feed";
import type { Blog } from "@/lib/types";

/**
 * All Medium posts: the latest from the public RSS feed (title, link, summary, feature image), plus the older ones
 * saved in content/medium-archive.json (the feed only carries the latest 10).
 * Cached for an hour; shows the saved posts alone if Medium is unreachable.
 */
export async function getBlogs(): Promise<Blog[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(MEDIUM_FEED_URL, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) return savedPosts;
    return mergePosts(savedPosts, parseFeed(await res.text()));
  } catch {
    return savedPosts;
  }
}
