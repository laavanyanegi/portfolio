/**
 * A tiny pixel version of Laavanya's desk, shown wherever something is "coming soon":
 * a laptop that types, a purple lamp that glows, a mug that steams.
 * Pure SVG + CSS (see `.pxa` in app/globals.css); colours come from tokens, so it works in day and night.
 * It is decoration only (hidden from screen readers) and holds still for visitors who turn motion off.
 */
export default function PlaceholderArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={`pxa ${className}`}
    >
      {/* the desk */}
      <rect x="3" y="17" width="34" height="2" fill="var(--art-wood)" />
      <rect x="5" y="19" width="2" height="4" fill="var(--art-wood)" />
      <rect x="33" y="19" width="2" height="4" fill="var(--art-wood)" />

      {/* lamp: its light pulses */}
      <g className="pxa-glow" fill="var(--art-lamp)">
        <rect x="29" y="9" width="5" height="2" />
        <rect x="28" y="11" width="7" height="2" />
        <rect x="27" y="13" width="9" height="3" />
      </g>
      <rect x="29" y="16" width="5" height="1" fill="var(--art-ink)" />
      <rect x="31" y="9" width="1" height="7" fill="var(--art-ink)" />
      <rect x="29" y="6" width="5" height="1" fill="var(--art-lamp)" />
      <rect x="28" y="7" width="7" height="2" fill="var(--art-lamp)" />

      {/* laptop: three lines type themselves out, then a cursor blinks */}
      <rect x="11" y="16" width="14" height="1" fill="var(--art-ink)" />
      <rect x="12" y="6" width="12" height="10" fill="var(--art-ink)" />
      <rect x="13" y="7" width="10" height="8" fill="var(--bg-canvas)" />
      <rect className="pxa-line" style={{ animationDelay: "0.4s" }} x="14" y="8" width="6" height="1" fill="var(--accent)" />
      <rect className="pxa-line" style={{ animationDelay: "1.4s" }} x="14" y="10" width="8" height="1" fill="var(--art-ink)" opacity="0.55" />
      <rect className="pxa-line" style={{ animationDelay: "2.4s" }} x="14" y="12" width="5" height="1" fill="var(--accent)" />
      <rect className="pxa-cursor" x="20" y="12" width="1" height="2" fill="var(--art-ink)" />

      {/* mug with steam */}
      <rect x="5" y="13" width="4" height="4" fill="var(--art-ink)" />
      <rect x="5" y="13" width="4" height="1" fill="var(--art-wood)" />
      <rect x="9" y="14" width="1" height="2" fill="var(--art-ink)" />
      <rect className="pxa-steam" x="6" y="11" width="1" height="1" fill="var(--art-ink)" />
      <rect className="pxa-steam" style={{ animationDelay: "1.2s" }} x="8" y="11" width="1" height="1" fill="var(--art-ink)" />
    </svg>
  );
}
