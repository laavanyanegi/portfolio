import type { Metadata } from "next";
import { site } from "@/content/site";
import type { ReactNode } from "react";
import {
  FaBehance,
  FaEnvelope,
  FaFigma,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMedium,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";
import { contactLinks } from "@/content/contact";
import { PageTitle } from "@/components/sections/parts";

export const metadata: Metadata = {
  title: "Contact",
  description: site.pages.contact,
  alternates: { canonical: "/contact" },
};

const ICONS: Record<string, ReactNode> = {
  email: <FaEnvelope />,
  linkedin: <FaLinkedinIn />,
  github: <FaGithub />,
  x: <FaXTwitter />,
  instagram: <FaInstagram />,
  medium: <FaMedium />,
  substack: <SiSubstack />,
  figma: <FaFigma />,
  behance: <FaBehance />,
  youtube: <FaYoutube />,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <ul className="grid max-w-xl gap-3">
        {contactLinks.map((c) => {
          const row = (
            <span className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-sm bg-subtle text-xl text-primary" aria-hidden="true">
                {ICONS[c.id] ?? c.label.slice(0, 2)}
              </span>
              <span className="font-semibold text-primary">{c.label}</span>
              {!c.url && <span className="ml-auto text-sm text-muted">coming soon</span>}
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
