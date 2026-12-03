"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useIntro } from "@/store/intro";
import { ComingSoon, PageTitle, ScrollRow, SectionHeading, Thumb, UnderConstruction } from "@/components/sections/parts";
import TopBar from "./TopBar";

/** how long the sample stays once its picture has arrived */
const HOLD_MS = 700;
/** and the longest it stays if the picture is slow or missing */
const MAX_MS = 3000;

/**
 * A graphics warm-up the visitor never sees. The first time a browser draws the top bar and the page box,
 * it has to prepare its drawing programs, which freezes the room for a moment, right while the camera is
 * closing in on a section. So a small sample of both is drawn once, all but fully see-through, while the
 * room is still loading and nothing on screen is moving. The next time is the real one, already prepared.
 * Starting it later (once the door can be knocked) made a quick knock open the door with a stutter.
 *
 * Runs once per visit, only when the entrance plays (not on section links, not with reduced motion).
 * The sample borrows the real pieces; the box classes are copied from SectionPanel, so keep them alike.
 */
export default function PaintWarmUp({ picture }: { picture?: string }) {
  const atDoor = useIntro((s) => s.stage === "knock");
  const [phase, setPhase] = useState<"waiting" | "drawing" | "done">("waiting");
  const [pictureIn, setPictureIn] = useState(false);

  useEffect(() => {
    if (phase !== "waiting" || !atDoor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setPhase("drawing"), 0);
    return () => window.clearTimeout(t);
  }, [atDoor, phase]);

  useEffect(() => {
    if (phase !== "drawing") return;
    let t = 0;
    // animation frames only run while the page is on screen, so the countdown to removal waits for one:
    // opened in a background tab, the sample stays until the browser can really draw it
    const frame = window.requestAnimationFrame(() => {
      t = window.setTimeout(() => setPhase("done"), pictureIn ? HOLD_MS : MAX_MS);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(t);
    };
  }, [phase, pictureIn]);

  if (phase !== "drawing") return null;

  const card = "rounded-md border border-line bg-surface p-3";
  return (
    // inert + aria-hidden keep it from clicks, the keyboard and screen readers; data-nosnippet keeps search engines from quoting it
    <div data-paint-warmup data-nosnippet inert aria-hidden="true" className="pointer-events-none fixed inset-0 z-[41]" style={{ opacity: 0.002 }}>
      <TopBar pathname="/projects" />
      <div
        className="fixed inset-x-2 bottom-2 top-[6.25rem] scroll-pt-24 overflow-y-auto rounded-md border border-line text-body md:inset-x-4 md:bottom-4 md:top-16"
        style={{
          background: "color-mix(in srgb, var(--bg-canvas) 90%, transparent)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
          animation: "fade-in-up 0.45s ease 0.1s both",
        }}
      >
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-10 md:py-12">
          <PageTitle>Projects</PageTitle>
          <SectionHeading>Case studies</SectionHeading>
          <ScrollRow label="Sample">
            {picture && (
              <li className={card}>
                <Image
                  src={picture}
                  alt=""
                  width={1280}
                  height={640}
                  sizes="(min-width: 1024px) 300px, 50vw"
                  loading="eager"
                  onLoad={() => setPictureIn(true)}
                  className="aspect-video w-full rounded-sm object-cover"
                />
                <h3 className="mt-3 text-base font-semibold">Sample card</h3>
              </li>
            )}
            <li className={card}>
              <Thumb label="Coming soon" art />
              <UnderConstruction>Sample under construction.</UnderConstruction>
            </li>
          </ScrollRow>
          <SectionHeading>Artefacts</SectionHeading>
          <ComingSoon>Sample under construction.</ComingSoon>
        </div>
      </div>
    </div>
  );
}
