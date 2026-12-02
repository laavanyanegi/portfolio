import type { MetadataRoute } from "next";
import { sections } from "@/content/nav";
import { publishedProjects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...sections.map((s) => s.href), ...publishedProjects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
