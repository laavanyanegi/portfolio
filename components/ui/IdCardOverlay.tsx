"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUI } from "@/store/ui";
import { idCard } from "@/content/idcard";

const FOCUSABLE = "a[href], button:not([disabled])";

export default function IdCardOverlay() {
  const open = useUI((s) => s.idCardOpen);
  const close = useUI((s) => s.closeIdCard);
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-center overflow-hidden bg-[#1c1006]/70 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="ID card"
            className="flex h-fit items-start gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { y: "-110%" }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: "-110%" }}
              transition={{ type: "spring", damping: 16, stiffness: 120 }}
              className="flex flex-col items-center"
            >
              {/* lanyard */}
              <svg width="56" height="90" viewBox="0 0 14 22" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="4" y="0" width="6" height="14" fill="var(--lanyard)" />
                <rect x="5" y="14" width="4" height="3" fill="var(--hardware)" />
                <rect x="4" y="17" width="6" height="5" fill="none" stroke="var(--hardware)" strokeWidth="1" />
              </svg>
              <div className="-mt-3 grid w-[min(80vw,26rem)] grid-cols-[6rem_1fr] gap-4 rounded-md border-4 border-frame bg-canvas p-4 text-primary shadow-xl sm:grid-cols-[9rem_1fr]">
                {idCard.headshot ? (
                  <Image
                    src={idCard.headshot}
                    alt="Portrait of Laavanya Negi"
                    width={480}
                    height={640}
                    sizes="144px"
                    className="aspect-[3/4] w-full rounded-sm object-cover"
                  />
                ) : (
                  <div
                    className="font-pixel grid aspect-[3/4] place-items-center rounded-sm bg-subtle text-3xl text-primary"
                    role="img"
                    aria-label="Headshot placeholder"
                  >
                    <span className="flex flex-col items-center gap-2">
                      LN
                      <span className="font-pixel rounded-sm bg-chrome px-1.5 py-0.5 text-[10px] uppercase leading-tight text-on-chrome">
                        Work in progress
                      </span>
                    </span>
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="font-pixel text-lg leading-tight">{idCard.name}</h2>
                  <p className="font-semibold text-primary">{idCard.title}</p>
                  <p className="meta text-muted">{idCard.location}</p>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Languages:</span> {idCard.languages.join(", ")}
                  </p>
                  <p className="mt-3 text-sm">
                    {idCard.connectUrl ? (
                      <a
                        className="font-semibold text-link underline"
                        href={idCard.connectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Connect →
                      </a>
                    ) : (
                      <span className="text-muted">Connect link coming soon</span>
                    )}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="mt-24 flex flex-col gap-2">
              <button
                type="button"
                onClick={close}
                aria-label="Close ID card"
                className="grid h-11 w-11 place-items-center rounded-sm border-2 border-white bg-neutral-button text-lg font-bold text-white"
              >
                ✕
              </button>
              <a
                href={idCard.pdf}
                download="laavanya-negi-id-card.pdf"
                aria-label="Download ID card as PDF"
                className="grid h-11 w-11 place-items-center rounded-sm border-2 border-on-chrome bg-chrome text-on-chrome"
              >
                <svg viewBox="0 0 12 12" width="20" height="20" shapeRendering="crispEdges" aria-hidden="true">
                  <path d="M5 1h2v5h2L6 9 3 6h2z M2 10h8v1H2z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
