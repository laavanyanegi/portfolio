"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useUI } from "@/store/ui";

/**
 * The ~90% panel a section's page sits on. Whenever the camera has somewhere to go (from the room, or
 * from another section), the panel steps aside and fades in once the camera has closed in on the spot;
 * on a direct visit it is there from the first paint. Going home from the top bar's room icon, or on to
 * another section, it fades out first (see TopBar); with the browser's Back button to the room a
 * snapshot of it fades out.
 *
 * Next keeps a left page alive in the background and shows it again on return, so the fade-in is
 * restarted every time the panel is shown, not only when it is first built.
 */
export default function SectionPanel({ children }: { children: React.ReactNode }) {
  const leaving = useUI((s) => s.leaving);
  const switching = useUI((s) => s.switching);
  const section = usePathname().split("/")[1];
  const el = useRef<HTMLDivElement>(null);

  // runs when the panel is shown and when the section changes, before it is painted
  useLayoutEffect(() => {
    const d = el.current;
    const from = useUI.getState().lastPath; // still the page being left
    // nothing to wait for: a direct visit, or moving within the same section (list ↔ case study)
    if (!d || from === null || from.split("/")[1] === section) return;
    d.classList.remove("panel-arrive");
    void d.offsetWidth; // restart the animation
    d.classList.add("panel-arrive");
  }, [section]);

  // browser Back/Forward to the room swaps the page at once: fade out a snapshot of it and the top bar
  useEffect(() => {
    let done = false;
    const fadeSnapshot = (to: string) => {
      const d = el.current;
      if (done || !d || to !== "/" || useUI.getState().leaving) return;
      done = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (const node of [d, document.querySelector("header")]) {
        if (!node) continue;
        const r = node.getBoundingClientRect();
        const ghost = node.cloneNode(true) as HTMLElement;
        ghost.setAttribute("aria-hidden", "true");
        ghost.setAttribute("inert", "");
        ghost.classList.remove("panel-arrive");
        Object.assign(ghost.style, {
          position: "fixed",
          left: `${r.left}px`,
          top: `${r.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          right: "auto",
          bottom: "auto",
          margin: "0",
          zIndex: "25",
          pointerEvents: "none",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        });
        document.body.appendChild(ghost);
        ghost.scrollTop = node.scrollTop;
        requestAnimationFrame(() => {
          ghost.style.opacity = "0";
          if (node === d) ghost.style.transform = "translateY(0.75rem)";
        });
        window.setTimeout(() => ghost.remove(), 400);
      }
    };
    // The browser's navigation event fires as Back starts, before the router swaps the page away;
    // popstate is the fallback for browsers without it (it can arrive after the swap, then nothing fades).
    type NavEvent = Event & { navigationType?: string; destination?: { url: string } };
    const nav = (window as unknown as { navigation?: EventTarget }).navigation;
    const onNavigate = (e: Event) => {
      const n = e as NavEvent;
      if (n.navigationType === "traverse" && n.destination) fadeSnapshot(new URL(n.destination.url).pathname);
    };
    const onPop = () => fadeSnapshot(window.location.pathname);
    nav?.addEventListener("navigate", onNavigate);
    window.addEventListener("popstate", onPop, true);
    return () => {
      nav?.removeEventListener("navigate", onNavigate);
      window.removeEventListener("popstate", onPop, true);
    };
  }, []);

  return (
    <div
      ref={el}
      id="content"
      tabIndex={0}
      role="region"
      aria-label="Page content"
      className="fixed inset-x-2 bottom-2 top-[6.25rem] scroll-pt-24 overflow-y-auto rounded-md border border-line text-body md:inset-x-4 md:bottom-4 md:top-16"
      style={{
        background: "color-mix(in srgb, var(--bg-canvas) 90%, transparent)",
        opacity: leaving || switching ? 0 : undefined,
        transform: leaving ? "translateY(0.75rem)" : undefined,
        transition: "opacity 0.3s ease, transform 0.3s ease",
      }}
    >
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-10 md:py-12">{children}</div>
    </div>
  );
}
