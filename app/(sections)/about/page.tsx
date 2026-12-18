import type { Metadata } from "next";
import { site } from "@/content/site";
import { sharePicture } from "@/lib/share";
import { about } from "@/content/about";
import { ComingSoon, DownloadIcon, PageTitle, SectionHeading } from "@/components/sections/parts";
import type { TimelineEntry } from "@/lib/types";

export const metadata: Metadata = {
  title: "About",
  description: site.pages.about,
  alternates: { canonical: "/about" },
  ...sharePicture(site.sharePictures.about.src, site.sharePictures.about.alt),
};

function Timeline({ items, label }: { items: TimelineEntry[]; label: string }) {
  if (items.length === 0) return <ComingSoon />;
  return (
    <ol aria-label={label} className="relative ml-2 border-l-2 border-accent pl-6">
      {items.map((e) => (
        <li key={e.title + e.period} className="relative pb-6 last:pb-0">
          <span className="absolute -left-[1.95rem] top-1.5 h-3 w-3 bg-accent" aria-hidden="true" />
          <h3 className="font-semibold">{e.title}</h3>
          <p className="text-sm text-muted">
            {[e.org, e.location].filter(Boolean).join(" · ")}
          </p>
          {e.period && <p className="meta text-muted">{e.period}</p>}
          {e.summary && <p className="mt-1">{e.summary}</p>}
          {e.highlights && (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageTitle>About</PageTitle>
      <div className="max-w-prose space-y-4 leading-relaxed">
        {about.intro.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
      <a
        href={about.resume.href}
        download={about.resume.fileName}
        className="font-pixel mt-6 inline-flex min-h-11 items-center gap-3 rounded-sm border-2 border-(--text-primary) bg-surface px-5 py-2 text-sm uppercase tracking-wide text-primary transition-colors hover:bg-subtle hover:text-link"
      >
        {about.resume.label}
        <span className="sr-only-text">(PDF)</span>
        <DownloadIcon />
      </a>
      <SectionHeading>Experience</SectionHeading>
      <Timeline items={about.experience} label="Experience" />
      <SectionHeading>Skills</SectionHeading>
      <dl className="grid gap-4 sm:grid-cols-2">
        {about.skills.map((s) => (
          <div key={s.category} className="rounded-md border border-line bg-surface p-4">
            <dt className="font-pixel text-sm uppercase text-primary">{s.category}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-sm bg-subtle px-2 py-1 text-sm text-primary">
                    {i}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <SectionHeading>Education</SectionHeading>
      <Timeline items={about.education} label="Education" />
      <SectionHeading>Awards &amp; activities</SectionHeading>
      <Timeline items={about.activities} label="Awards and activities" />
      {about.volunteering.length > 0 && (
        // Closed by default: optional reading for visitors (Laavanya, 2026-12-18).
        <details className="group">
          <summary className="font-pixel mb-4 mt-10 flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 border-b border-line pb-2 text-lg uppercase tracking-wide hover:text-link [&::-webkit-details-marker]:hidden">
            <h2>Volunteering ({about.volunteering.length})</h2>
            <span aria-hidden="true" className="text-xl leading-none">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <Timeline items={about.volunteering} label="Volunteering" />
        </details>
      )}
      <SectionHeading>Certifications &amp; badges</SectionHeading>
      <h3 className="font-pixel mb-3 text-sm uppercase text-primary">Certifications</h3>
      <Timeline items={about.certificates} label="Certifications" />
      <h3 className="font-pixel mb-3 mt-6 text-sm uppercase text-primary">Badges</h3>
      <Timeline items={about.badges} label="Badges" />
    </>
  );
}
