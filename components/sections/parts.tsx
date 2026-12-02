import type { ReactNode } from "react";
import { site } from "@/content/site";
import PlaceholderArt from "./PlaceholderArt";

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="font-pixel mb-8 text-2xl md:text-3xl">{children}</h1>;
}

/** A project's title: plain readable font (long titles are hard to read in the pixel font). */
export function ProjectTitle({ children }: { children: ReactNode }) {
  return <h1 className="mb-8 text-2xl font-semibold leading-tight md:text-3xl">{children}</h1>;
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-pixel mb-4 mt-10 border-b border-line pb-2 text-lg uppercase tracking-wide">
      {children}
    </h2>
  );
}

export function CardRow({ children, label }: { children: ReactNode; label: string }) {
  return (
    <ul aria-label={label} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </ul>
  );
}

/**
 * A category's cards in one row that scrolls sideways (swipe, trackpad, scroll bar, or arrow keys once focused).
 * Cards keep a fixed width and snap into place; the next card peeks in to show there is more.
 */
export function ScrollRow({ children, label }: { children: ReactNode; label: string }) {
  return (
    <ul
      aria-label={label}
      tabIndex={0}
      className="hscroll flex snap-x snap-proximity gap-4 overflow-x-auto pb-3 [&>li]:w-[17rem] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-80"
    >
      {children}
    </ul>
  );
}

/** A picture tile. `art` swaps the plain label for the desk animation (for "coming soon" tiles). */
export function Thumb({ label, art = false }: { label: string; art?: boolean }) {
  return (
    <div
      className="font-pixel grid aspect-video place-items-center content-center gap-2 rounded-sm bg-subtle text-xs uppercase text-primary"
      aria-hidden="true"
    >
      {art && <PlaceholderArt className="w-28" />}
      {label}
    </div>
  );
}

/**
 * THE PLACEHOLDER TEMPLATE (Laavanya's standing choice; use it whenever a placeholder is added):
 *   1. the pixel desk animation (PlaceholderArt)
 *   2. a line saying what is coming, written "<Thing> under construction."  e.g. "Artefacts under construction."
 *   3. the pixel caption from site.placeholderCaption ("Fresh pixels loading…")
 * Big dashed box: <ComingSoon>. Card on a row: <Thumb art /> + <UnderConstruction>.
 */
export function PlaceholderCaption() {
  return <p className="font-pixel mt-2 text-xs uppercase tracking-wide text-primary">{site.placeholderCaption}</p>;
}

/** The text part of the template, for use inside a card (below its <Thumb art />). */
export function UnderConstruction({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted">{children}</p>
      <PlaceholderCaption />
    </>
  );
}

export function ComingSoon({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-sm border border-dashed border-strong p-6 text-center text-muted">
      <PlaceholderArt className="mx-auto mb-3 w-40" />
      <p>{children}</p>
      <PlaceholderCaption />
    </div>
  );
}
