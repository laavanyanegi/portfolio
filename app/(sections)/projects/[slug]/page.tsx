import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedProjects } from "@/content/projects";
import Image from "next/image";
import { BoxedTab, GithubTab,ProjectTitle, SectionHeading } from "@/components/sections/parts";
import ProjectBlocks from "@/components/sections/ProjectBlocks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  if (!p) return { title: "Projects" };
  return {
    title: p.title,
    description: p.outcome || p.problem,
    alternates: { canonical: `/projects/${p.slug}` },
    // a project without its own share picture falls back to the site-wide room picture
    ...(p.share ? { openGraph: { images: [{ url: p.share, width: 1200, height: 630, alt: p.title }] }, twitter: { images: [p.share] } } : {}),
  };
}

// the page reads its address inside a Suspense boundary, as Next asks (every case study is pre-built anyway)
export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: Props) {
  const { slug } = await params;
  const p = publishedProjects.find((x) => x.slug === slug);
  if (!p) notFound();

  const facts = [
    ["Company", p.company],
    ["Role", p.role],
    ["Timeline", p.timeline],
    ["Team", p.team],
    ["Tools", p.tools],
  ].filter(([, v]) => v);

  return (
    <article>
      <Link href="/projects" className="text-sm text-link underline">
        ← Back to projects
      </Link>
      <div className="mt-4">
        <ProjectTitle>{p.title}</ProjectTitle>
      </div>

      {p.cover && (
        <Image
          src={p.cover}
          alt={`${p.title} banner`}
          width={1280}
          height={640}
          preload
          sizes="(min-width: 1024px) 900px, 100vw"
          className="mb-6 h-auto w-full rounded-md border border-line"
        />
      )}

      <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="eyebrow">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      {p.metrics.length > 0 && (
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4" aria-label="Key metrics">
          {p.metrics.map((m) => (
            <li key={m.label} className="rounded-md border border-line bg-surface p-4">
              {/* plain font on purpose: in the pixel one "~" reads like a minus and "5" like "S" */}
              <p className="text-2xl font-semibold text-primary">{m.value}</p>
              <p className="text-sm text-muted">{m.label}</p>
            </li>
          ))}
        </ul>
      )}

      {p.sections
        .filter((s) => s.body || s.blocks?.length)
        .map((s) => {
          const content = (
            <>
              {s.body && <p className="max-w-prose whitespace-pre-line leading-relaxed">{s.body}</p>}
              {s.blocks && <ProjectBlocks blocks={s.blocks} />}
            </>
          );
          // the summary is boxed so a skimming reader finds it first
          return s.heading === "TL;DR" ? (
            <BoxedTab key={s.heading} heading={s.heading}>
              {content}
            </BoxedTab>
          ) : (
            <section key={s.heading}>
              <SectionHeading>{s.heading}</SectionHeading>
              {content}
            </section>
          );
        })}

      {p.github && <GithubTab href={p.github} />}
    </article>
  );
}
