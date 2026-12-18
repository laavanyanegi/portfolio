# Laavanya Negi — Portfolio

Hiring-manager-first portfolio for Product Marketing & Growth roles, set inside a pixel-art 3D version of Laavanya's bedroom. Visitors knock, enter, and open sections (Projects, About, Contact) from the room.

**Positioning (rebrand, Dec 2026; details in `docs/REBRAND.md`):** marketing strategy, with three branches: product marketing, growth and brand. Tagline "Product Marketing & Growth". She is moving into marketing from digital media: write her as an enthusiast building these skills, not a seasoned professional. Product case studies stay to show analytical strength, but product is a light mention only ("an interest in how products grow"). Do not reposition the site as Product Manager again, and never mention her future MBA plans (past items such as the Masters' Union MBA case competition are fine), availability, relocation or work mode.

## Read at session start
- `docs/PROGRESS.md`: what's done, decisions, what's next. Always read.
- The phase spec the user names: `docs/phases/NN-*.md`. Stay inside its scope.
- `docs/VISION.md`: full product and UX spec. Read the sections relevant to the task.
- `docs/DESIGN.md`: the design system ("Laavanya Negi DS Lite"). Read it before any visual change; the site's exceptions are under Rules. Original: `portfolio-assets/design_and_definitions/DESIGN.md`; the same file is in the PORTFOLIO-DS artifact (claude.ai). Keep all three identical.
- `docs/reference/` holds images (gitignored, local only). Open one only when the phase spec says to; VISION.md already describes them in words.

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · React Three Fiber + drei · Zustand · next-themes. Hosted on Vercel; it auto-deploys on push to `main` of github.com/laavanyanegi/portfolio (public).

## Commands
Windows, PowerShell 5.1: chain commands with `;`, because `&&` does not work.
- `npm run dev`: local preview (use the browser pane)
- `npm run build`: must pass before any push
- `npm run lint`

## Structure
- `app/`: routes `/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`
- `components/canvas/`: 3D only (room, camera, character, effects)
- `components/ui/`: 2D chrome (nav, top bar, ID card, toggles)
- `components/sections/`: page bodies for each section
- `content/`: all site content as data files (projects, blogs, about, contact)
- `store/`: Zustand stores (intro stage, wall view, ID card open, day/night)
- `lib/`: helpers and types

## Rules
- The user is not a coder. Explain choices briefly and in plain language. Ask before building, and confirm scope at the start of a phase.
- Content lives in `content/`, never hardcoded in components. Projects have `status: published | in-progress | hidden`.
- Medium posts show under Blogs on their own (live feed plus `content/medium-archive.json`). A daily GitHub job (`.github/workflows/medium.yml`) commits new posts to `main`, so run `git pull` before changing or committing anything.
- Colours and fonts come only from tokens in `app/globals.css`. They follow the "Laavanya Negi DS Lite" design system by day and the dark theme of "Laavanya Negi DS" at night. Royal blue is only for links, focus and the current tab. Page headings and buttons use the pixel font; project titles and metric numbers use the plain body font (`ProjectTitle` in `components/sections/parts.tsx`).
- Design-system exceptions (Laavanya's decisions): pixel font instead of Fraunces for headings and buttons; a night theme (DS Lite has none); the room-based layout instead of DESIGN.md's page recipes (no sticky header, footer band or contact form); pixel-art icons on the room chrome (home, ID card, day/night) and the four document drawings on download cards. Everything else follows DESIGN.md.
- Icons: only the eight DS icons (`components/ui/Icon.tsx`), 1.5px stroke. No brand logos: social links are the platform name plus `arrow-up-right`.
- Route = section state. Zustand holds world/UI state only. Keep 3D state out of UI components and vice versa.
- One persistent `<Canvas>` in the root layout, loaded client-only. Page content must render and be readable without WebGL.
- Deep links (e.g. `/projects`) skip the entry sequence. The entry plays from `/` once per session.
- Every page has its own link picture (1200×630 JPG). A published project needs `share` (`public/case-studies/<folder>/share.jpg`, made from its banner); the build fails without it. Section pages use `site.sharePictures`, home uses `app/opengraph-image.jpg`. A new page gets its own through `sharePicture` (`lib/share.ts`).
- Placeholders ("coming soon" areas) always use one template: the pixel desk animation and one small tag, "Under construction" (`site.placeholderTag`). No sentence about what is coming (Laavanya's call, 2026-12-14). Components: `ComingSoon` for a box, `Thumb art` + `UnderConstruction` for a card (`components/sections/parts.tsx`). No "Problem / Decision / Outcome: Coming soon" filler.
- Whenever Laavanya starts working on a new project, add a placeholder card for it in the matching Projects category (`status: "in-progress"` in `content/projects.ts`, using the placeholder template). When it is ready, flip it to `published`. Case studies are sorted newest first: the highest `order` number shows first, so each new project gets the next number up.
- Respect `prefers-reduced-motion`. No sound anywhere. Haptics: one short vibration on mobile only.
- Accessibility: semantic HTML, keyboard reachable, alt text, AA contrast in day and night.
- Performance: lazy-load 3D, compress images, target 60fps on desktop and a lighter scene on low-end/mobile.
- Privacy: never publish DOB, gender, phone or home address.
- End of every phase: `npm run build` passes → update `docs/PROGRESS.md` → commit and push.
