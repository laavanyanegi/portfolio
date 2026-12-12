// Reading and merging Medium posts. Used by the site (lib/medium.ts) and by the daily GitHub job
// (scripts/sync-medium.mjs), which runs this file directly with Node: import only types here.
import type { Blog } from "./types";

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));

function summarise(html: string): string {
  const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, "")).trim());
  const text = paras.find((p) => p.length > 60) ?? paras[0] ?? "";
  return text.length > 170 ? text.slice(0, 167).trimEnd() + "…" : text;
}

export function parseFeed(xml: string): Blog[] {
  return xml
    .split("<item>")
    .slice(1)
    .flatMap((item) => {
      const title = item.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/)?.[1];
      const link = item.match(/<link>(.*?)<\/link>/)?.[1];
      if (!title || !link) return [];
      const content = item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]>/)?.[1] ?? "";
      const image = content.match(/<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com[^"]+)"/)?.[1];
      const date = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1];
      return [
        {
          title: decode(title),
          url: link.split("?")[0],
          summary: summarise(content),
          image,
          published: date ? new Date(date).toISOString() : undefined,
        },
      ];
    });
}

// Medium ends every post address with an id that stays the same when the title (and so the address) changes
const postId = (url: string) => url.match(/-([0-9a-f]{8,})$/)?.[1] ?? url;

/** The saved posts plus what the feed has now (the feed wins for posts in both), newest first. */
export function mergePosts(saved: Blog[], fresh: Blog[]): Blog[] {
  const byId = new Map(saved.map((p) => [postId(p.url), p]));
  for (const p of fresh) byId.set(postId(p.url), p);
  return [...byId.values()].sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));
}
