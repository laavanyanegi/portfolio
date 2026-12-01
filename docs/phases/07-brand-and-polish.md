# Phase 7: Brand + polish

Goal: move the site onto Laavanya's design system, then tidy accessibility, speed and search/sharing.

## Decisions (2026-12-01)
- **Source:** "Laavanya Negi DS Lite" for day; the dark values of the full "Laavanya Negi DS" for night.
- **Fonts:** page headings and buttons stay pixel (Pixelify Sans); project titles and case-study metric numbers use the plain body font (added 2026-12-02). Body text stays Inter. Small facts (labels, dates) use IBM Plex Mono. Fraunces is not used.
- **Inactive tabs:** still lowercase and quieter, but readable (replaces the 30% opacity in VISION 5.5).
- **Share image:** a snapshot of the pixel room with name and "Product Manager".

## In scope
1. **Design system:** tokens in `app/globals.css`; royal blue only for links, focus and "you are here"; hairline borders on cards; DS text colours.
   - The room keeps its own paint and lights (`lib/roomPalette.ts`). Buttons and signs laid over the room are coffee with ivory text in both modes.
2. **Accessibility:** contrast (day and night), focus visibility, skip link, keyboard scrolling of the page panel, touch target sizes, automated check on every page.
3. **Performance:** compress the large room images without a visible change.
4. **SEO / sharing:** page titles and descriptions, share image, sitemap, robots, structured data, site icon.

## Out of scope
Analytics, new content, room art changes, a custom domain.

## Done when
`npm run build` and lint pass, both modes checked on desktop and phone size, PROGRESS updated, pushed.
