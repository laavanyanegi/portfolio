"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { sections } from "@/content/nav";
import { useUI, VIEW_NAMES, type Spot } from "@/store/ui";
import HandleButton from "./HandleButton";
import ThemeToggle from "./ThemeToggle";
import LookOrb from "./LookOrb";
import { buzz, usePhone } from "@/lib/device";
import { useLook } from "@/store/look";
import { site } from "@/content/site";

/** `hidden` while the entrance plays: the controls stay in the page (for search and no-JS) but fade in afterwards. */
export default function HomeUI({ hidden = false }: { hidden?: boolean }) {
  const view = useUI((s) => s.view);
  const rotate = useUI((s) => s.rotateView);
  const setHover = useUI((s) => s.setHoverSpot);
  const nav = useRef<HTMLElement>(null);
  const phone = usePhone();

  // back from a section: put focus on that section's button, so keyboard users carry on from there
  // (runs before the room records the new page, so lastPath is still the section)
  useLayoutEffect(() => {
    const from = useUI.getState().lastPath?.split("/")[1];
    if (from) nav.current?.querySelector<HTMLElement>(`a[href="/${from}"]`)?.focus({ preventScroll: true });
  }, []);

  // left/right arrow keys turn the room too (phones: they turn the visitor's head, up/down tilt it)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (hidden || useUI.getState().idCardOpen || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      if (phone) {
        const look = useLook.getState().lookBy;
        if (e.key === "ArrowLeft") look(0.4, 0);
        else if (e.key === "ArrowRight") look(-0.4, 0);
        else if (e.key === "ArrowUp") look(0, 0.15);
        else if (e.key === "ArrowDown") look(0, -0.15);
        else return;
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowLeft") rotate(-1);
      if (e.key === "ArrowRight") rotate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rotate, hidden, phone]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-700"
      style={{ opacity: hidden ? 0 : 1 }}
      inert={hidden}
    >
      {/* bottom brown gradient so the nav stands out without hiding the room */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/5"
        style={{ background: "linear-gradient(to top, var(--chrome), transparent)", opacity: 0.85 }}
      />

      {/* her name and title (the page's real h1 is the hidden one in the home page) */}
      <div
        aria-hidden="true"
        className="absolute left-4 top-4 max-w-[calc(100vw-9rem)] rounded-sm border-2 border-on-chrome bg-chrome/90 px-3 py-2 text-on-chrome"
      >
        <p className="font-pixel text-base leading-tight md:text-xl">{site.name}</p>
        <p className="mt-0.5 text-xs md:text-sm">{site.tagline}</p>
      </div>
      {/* top right: the ID card button in the corner, the day/night switch to its left */}
      <div className="pointer-events-auto absolute right-4 top-4 flex items-center gap-2">
        <ThemeToggle />
        <HandleButton />
      </div>

      <nav
        ref={nav}
        aria-label="Sections"
        className="pointer-events-auto absolute inset-x-4 bottom-6 grid grid-cols-2 gap-3 md:inset-x-auto md:bottom-auto md:right-6 md:top-1/2 md:w-52 md:-translate-y-1/2 md:grid-cols-1"
      >
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            onPointerEnter={() => setHover(s.label as Spot)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(s.label as Spot)}
            onBlur={() => setHover(null)}
            onClick={buzz}
            className="font-pixel flex min-h-12 items-center justify-center rounded-sm border-2 border-on-chrome bg-chrome/90 px-4 py-3 text-center text-sm uppercase tracking-wider text-on-chrome transition-colors duration-300 hover:bg-chrome-hover md:py-4"
          >
            {s.label}
          </Link>
        ))}
      </nav>

      {/* phones: the 360° look-around orb, over the floor and clear of her face */}
      {phone && (
        <div className="pointer-events-auto absolute bottom-[9.5rem] left-1/2 -translate-x-1/2">
          <LookOrb />
        </div>
      )}

      <div className={`pointer-events-auto absolute bottom-6 right-6 hidden items-center gap-2 ${phone ? "" : "md:flex"}`}>
        <span className="sr-only-text" aria-live="polite">
          {`Showing ${VIEW_NAMES[view]}`}
        </span>
        <button
          type="button"
          onClick={() => rotate(-1)}
          aria-label="Turn the room left"
          className="font-pixel h-11 w-11 rounded-sm border-2 border-on-chrome bg-chrome/90 text-on-chrome hover:bg-chrome-hover"
        >
          ◀
        </button>
        <button
          type="button"
          onClick={() => rotate(1)}
          aria-label="Turn the room right"
          className="font-pixel h-11 w-11 rounded-sm border-2 border-on-chrome bg-chrome/90 text-on-chrome hover:bg-chrome-hover"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
