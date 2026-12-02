import type { Metadata } from "next";
import { site } from "@/content/site";
import { creatives } from "@/content/creatives";
import { CardRow, ComingSoon, PageTitle, SectionHeading, Thumb } from "@/components/sections/parts";
import type { CreativeGroup } from "@/lib/types";

export const metadata: Metadata = {
  title: "Creatives",
  description: site.pages.creatives,
  alternates: { canonical: "/creatives" },
};

const groups: { id: CreativeGroup; heading: string }[] = [
  { id: "side-projects", heading: "Side projects" },
  { id: "art", heading: "Art & more" },
];

export default function CreativesPage() {
  return (
    <>
      <PageTitle>Creatives</PageTitle>
      {groups.map((g) => {
        const items = creatives.filter((c) => c.group === g.id);
        return (
          <section key={g.id}>
            <SectionHeading>{g.heading}</SectionHeading>
            {items.length === 0 ? (
              <ComingSoon>
                <span className="font-pixel mb-2 inline-block rounded-sm bg-subtle px-2 py-1 text-xs uppercase text-primary">
                  Work in progress
                </span>
                <br />
                Coming soon.
              </ComingSoon>
            ) : (
              <CardRow label={g.heading}>
                {items.map((c) => {
                  const inner = (
                    <>
                      <Thumb label="Coming soon" art />
                      <h3 className="mt-3 text-base font-semibold">{c.title}</h3>
                      <p className="text-sm text-muted">{c.description}</p>
                    </>
                  );
                  return (
                    <li key={c.title} className="rounded-md border border-line bg-surface p-3 transition-shadow hover:shadow-raised has-[a:hover]:border-strong">
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="block">
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  );
                })}
              </CardRow>
            )}
          </section>
        );
      })}
    </>
  );
}
