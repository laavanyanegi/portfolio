import type { Metadata } from "next";
import { site } from "@/content/site";
import { sharePicture } from "@/lib/share";
import { contactLinks } from "@/content/contact";
import { PageTitle } from "@/components/sections/parts";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Contact",
  description: site.pages.contact,
  alternates: { canonical: "/contact" },
  ...sharePicture(site.sharePictures.contact.src, site.sharePictures.contact.alt),
};

// design system: no brand logos. Each row is the platform name, then a mail icon (email) or the
// up-right arrow (a link that leaves the site).
export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <ul className="grid max-w-xl gap-3">
        {contactLinks.map((c) => {
          const row = (
            <span className="flex min-h-10 items-center gap-2">
              <span className="font-semibold text-primary">{c.label}</span>
              {c.url ? (
                <span className="ml-auto text-primary">
                  <Icon name={c.id === "email" ? "mail" : "arrow-up-right"} />
                </span>
              ) : (
                <span className="ml-auto text-sm text-muted">coming soon</span>
              )}
              {c.url && c.id !== "email" && <span className="sr-only-text">(opens in a new tab)</span>}
            </span>
          );
          return (
            <li key={c.id} className="rounded-md border border-line bg-surface p-3 transition-shadow hover:shadow-raised has-[a:hover]:border-strong">
              {c.url ? (
                <a
                  href={c.url}
                  target={c.id === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="block"
                >
                  {row}
                </a>
              ) : (
                row
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
