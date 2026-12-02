"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaLink } from "react-icons/fa6";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useUI } from "@/store/ui";
import { idCard } from "@/content/idcard";

const FOCUSABLE = "a[href], button:not([disabled])";

export default function IdCardOverlay() {
  const open = useUI((s) => s.idCardOpen);
  const close = useUI((s) => s.closeIdCard);
  const reduce = useReducedMotion();
  const night = useTheme().resolvedTheme === "night";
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
            className="flex h-fit flex-col items-end gap-3 sm:flex-row sm:items-start"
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
              <div className="-mt-3 grid w-[min(calc(100vw-2rem),36rem)] grid-cols-[6.5rem_1fr] items-center gap-x-4 gap-y-4 rounded-md border-4 border-frame bg-canvas p-4 text-body shadow-xl sm:grid-cols-[10rem_1fr] sm:gap-x-6 sm:p-5">
                {idCard.headshot ? (
                  <Image
                    src={idCard.headshot}
                    alt="Portrait of Laavanya Negi"
                    width={480}
                    height={640}
                    sizes="160px"
                    className="aspect-[3/4] w-full rounded-sm object-cover sm:row-span-2"
                  />
                ) : (
                  <div
                    className="font-pixel grid aspect-[3/4] place-items-center rounded-sm bg-subtle text-3xl text-primary sm:row-span-2"
                    role="img"
                    aria-label="Headshot placeholder"
                  >
                    LN
                  </div>
                )}

                {/* name in the pixel font, her title under it and never wider than it */}
                <div className="w-fit min-w-0">
                  <h2 className="font-pixel text-xl leading-none text-primary sm:text-3xl">{idCard.name}</h2>
                  <p className="mt-2 w-0 min-w-full whitespace-nowrap text-[0.7rem] font-semibold text-primary sm:text-sm">
                    {idCard.title}
                  </p>
                </div>

                <div className="col-span-2 rounded-sm border border-strong p-3 text-sm sm:col-span-1 sm:p-4">
                  <dl className="space-y-2">
                    <div className="grid grid-cols-[5rem_1fr] gap-2">
                      <dt className="font-semibold text-primary">City:</dt>
                      <dd>{idCard.location}</dd>
                    </div>
                    <div className="grid grid-cols-[5rem_1fr] gap-2">
                      <dt className="font-semibold text-primary">Email:</dt>
                      <dd className="min-w-0 [overflow-wrap:anywhere]">
                        <a className="text-link underline" href={`mailto:${idCard.email}`}>
                          {idCard.email}
                        </a>
                      </dd>
                    </div>
                    <div className="grid grid-cols-[5rem_1fr] gap-2">
                      <dt className="font-semibold text-primary">Languages:</dt>
                      <dd>{idCard.languages.join(", ")}</dd>
                    </div>
                  </dl>
                  <hr className="my-3 border-strong" />
                  {idCard.connectUrl ? (
                    <a
                      className="inline-flex items-center gap-2 font-semibold text-link underline"
                      href={idCard.connectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Connect <FaLink aria-hidden="true" />
                      <span className="sr-only-text">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-muted">Connect link coming soon</span>
                  )}
                </div>
              </div>
            </motion.div>

            <div className="order-first flex gap-2 sm:order-none sm:mt-24 sm:flex-col">
              <button
                type="button"
                onClick={close}
                aria-label="Close ID card"
                className="grid h-11 w-11 place-items-center rounded-sm border-2 border-white bg-neutral-button text-lg font-bold text-white"
              >
                ✕
              </button>
              <a
                href={night ? idCard.pdfDark : idCard.pdfLight}
                download={night ? "laavanya-negi-id-card-dark.pdf" : "laavanya-negi-id-card-light.pdf"}
                aria-label={`Download ID card as PDF (${night ? "dark" : "light"} mode)`}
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
