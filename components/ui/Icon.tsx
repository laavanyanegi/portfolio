import type { ReactNode } from "react";

/**
 * The eight line icons of the design system (docs/DESIGN.md, section 6): 24px grid, 1.5px stroke,
 * round caps and joins, no fill, in the current text colour. 20px beside text, 24px alone, 16px in a button.
 * Always next to a word, or give the parent an aria-label. No brand logos: social links use the name plus "arrow-up-right".
 */
const PATHS: Record<IconName, ReactNode> = {
  "arrow-right": (
    <>
      <path d="M4 12h16" />
      <path d="M14 6l6 6-6 6" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M20 12H4" />
      <path d="M10 6l-6 6 6 6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11" />
      <path d="M7 10.5l5 5 5-5" />
      <path d="M5 19.5h14" />
    </>
  ),
  "file-text": (
    <>
      <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5z" />
      <path d="M14 3v4.5h4.5" />
      <path d="M9 12.5h6" />
      <path d="M9 16h6" />
    </>
  ),
};

export type IconName = "arrow-right" | "arrow-left" | "arrow-up-right" | "menu" | "close" | "mail" | "download" | "file-text";

export default function Icon({ name, size = 20, className = "" }: { name: IconName; size?: 16 | 20 | 24; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
