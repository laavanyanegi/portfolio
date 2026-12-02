import type { Metadata } from "next";
import { site } from "@/content/site";
import Link from "next/link";
import Image from "next/image";
import { visibleProjects } from "@/content/projects";
import { getBlogs } from "@/lib/medium";
import { ComingSoon, ScrollRow, PageTitle, SectionHeading, Thumb, UnderConstruction } from "@/components/sections/parts";

export const metadata: Metadata = {
  title: "Projects",
  description: site.pages.projects,
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const blogs = await getBlogs();
  return (
    <>
      <PageTitle>Projects</PageTitle>

      <SectionHeading>Case studies</SectionHeading>
      {visibleProjects.length === 0 ? (
        <ComingSoon>Case studies under construction.</ComingSoon>
      ) : (
        <ScrollRow label="Case studies">
          {visibleProjects.map((p, i) => {
            const body = (
              <>
                {p.thumbnail ? (
                  <Image
                    src={p.thumbnail}
                    alt=""
                    width={1280}
                    height={640}
                    sizes="(min-width: 1024px) 300px, 50vw"
                    // the first card is the biggest thing on screen: fetch it right away, not when the browser gets round to it
                    preload={i === 0}
                    className="aspect-video w-full rounded-sm object-cover"
                  />
                ) : (
                  <Thumb label={p.status === "published" ? "Case study" : "Coming soon"} art={p.status !== "published"} />
                )}
                <h3 className="mt-3 text-base font-semibold">{p.title}</h3>
                {p.status === "published" ? (
                  <dl className="mt-2 space-y-1 text-sm">
                    <div>
                      <dt className="inline font-semibold text-primary">Problem → </dt>
                      <dd className="inline">{p.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-primary">Decision → </dt>
                      <dd className="inline">{p.decision}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-primary">Outcome → </dt>
                      <dd className="inline">{p.outcome}</dd>
                    </div>
                  </dl>
                ) : (
                  <UnderConstruction>Case study under construction.</UnderConstruction>
                )}
              </>
            );
            return (
              <li key={p.slug} className="rounded-md border border-line bg-surface p-3 transition-shadow hover:shadow-raised has-[a:hover]:border-strong">
                {p.status === "published" ? (
                  <Link href={`/projects/${p.slug}`} className="block">
                    {body}
                  </Link>
                ) : (
                  <div>{body}</div>
                )}
              </li>
            );
          })}
        </ScrollRow>
      )}

      <SectionHeading>Artefacts</SectionHeading>
      <ComingSoon>Artefacts under construction.</ComingSoon>

      <SectionHeading>Blogs</SectionHeading>
      {blogs.length === 0 ? (
        <ComingSoon>Articles coming soon.</ComingSoon>
      ) : (
        <ScrollRow label="Blogs">
          {blogs.map((b) => (
            <li key={b.url + b.title} className="rounded-md border border-line bg-surface p-3 transition-shadow hover:shadow-raised has-[a:hover]:border-strong">
              <a href={b.url} target="_blank" rel="noopener noreferrer" className="block">
                {b.image ? (
                  <Image
                    src={b.image}
                    alt=""
                    width={1024}
                    height={576}
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="aspect-video w-full rounded-sm object-cover"
                  />
                ) : (
                  <Thumb label="Medium" />
                )}
                <h3 className="mt-3 text-base font-semibold">
                  {b.title} <span className="sr-only-text">(opens in a new tab)</span>
                  <span aria-hidden="true"> ↗</span>
                </h3>
                <p className="text-sm text-muted">{b.summary}</p>
              </a>
            </li>
          ))}
        </ScrollRow>
      )}
    </>
  );
}
