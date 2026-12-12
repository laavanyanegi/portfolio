// Saves every Medium post into content/medium-archive.json, so older posts stay on the site after they drop out of
// Medium's feed (it only carries the latest 10). Run daily by .github/workflows/medium.yml.
// By hand: node scripts/sync-medium.mjs
import { readFile, writeFile } from "node:fs/promises";
import { MEDIUM_FEED_URL } from "../content/blogs.ts";
import { mergePosts, parseFeed } from "../lib/medium-feed.ts";

const file = new URL("../content/medium-archive.json", import.meta.url);

/** Three tries, then fail loudly: GitHub emails about a failed run, so a broken feed does not go unnoticed. */
async function readFeed() {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(MEDIUM_FEED_URL, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(`Medium answered ${res.status}`);
      const posts = parseFeed(await res.text());
      if (!posts.length) throw new Error("no posts found in the feed");
      return posts;
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 30_000));
    }
  }
}

const saved = JSON.parse(await readFile(file, "utf8"));
const merged = mergePosts(saved, await readFeed());

if (JSON.stringify(merged) === JSON.stringify(saved)) {
  console.log(`Nothing new. ${saved.length} posts saved.`);
} else {
  await writeFile(file, JSON.stringify(merged, null, 2) + "\n");
  console.log(`Saved. ${saved.length} posts before, ${merged.length} now.`);
}
