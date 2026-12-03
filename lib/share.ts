import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * The picture shown when a page's link is pasted somewhere (LinkedIn, WhatsApp, X).
 * Every page except home calls this, so all links carry the same details. Pictures are 1200×630 JPGs
 * (WebP previews are unreliable). Home uses app/opengraph-image.jpg on its own.
 * Setting these replaces the site-wide settings in app/layout.tsx, so those are repeated here.
 */
export function sharePicture(url: string, alt: string): Pick<Metadata, "openGraph" | "twitter"> {
  const image = { url, width: 1200, height: 630, alt, type: "image/jpeg" };
  return {
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", creator: site.twitter, images: [image] },
  };
}
