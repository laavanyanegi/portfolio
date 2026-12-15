# VISION: Laavanya Negi Portfolio

## 1. Goal and audience
- **Who:** Laavanya Negi, a career switcher from digital media (~21 months) into **marketing strategy**: product marketing, growth and brand. Tagline "Product Marketing & Growth". Product case studies stay to show analytical strength; product is a light mention only. Based in DEL/BLR. (Repositioned from Product Manager in Dec 2026; see `docs/REBRAND.md`.)
- **Audience:** hiring managers and recruiters for marketing roles first (B2B, Big Tech and tech startups, then D2C; fintech welcome). Projects are reachable in one click from home, and every page works as a direct link.
- **Personality:** the site *is* her room. Visitors knock, get welcomed in, and explore. The entrance gives the site its meaning, so it is not skippable from `/`. Deep links skip it.

## 2. Visual style
- **The look:** a 3D room rendered as **pixel art**. The style reference (`reference/style/kitchen-style-reference.webp`) is a realistic, warmly lit 3D interior shown through chunky pixels, ordered dithering/halftone dots, soft film grain, strong directional sunlight with deep shadows, and a warm amber and dusty blue grade.
- **How to achieve it:** walls and furniture are simple low-poly blocks with flat or pixel textures, with real lighting and shadows, put through a pixelation, dithering and colour-grade filter. Fine details may be simplified compared with the reference illustrations.
- **Character:** clean 2D pixel-art sprites (billboards) placed in the 3D scene.
- **Brand** (Phase 7): ivory base, dark coffee headings and buttons, royal blue for links, focus and the current tab only ("Laavanya Negi DS Lite"; night colours from the full "Laavanya Negi DS"). Page headings and buttons use the pixel font; project titles and case-study numbers use the plain body font; body text is Inter, small facts IBM Plex Mono. The full design system is `docs/DESIGN.md`; the site's exceptions to it are listed in CLAUDE.md (Rules). Icons are the DS line icons; social links show names, not brand logos. The room's own palette is warm wood, cream walls, dark brown furniture, and lavender touches (mandala art, desk lamp).

## 3. The room (references: `reference/room/`)
A rectangular bedroom with a wooden plank floor. Seen top-down:
- **Balcony wall (west):** two curtained windows/glass doors with balcony railing and a city skyline, a grey dresser below one window, a small bookshelf, potted plants.
- **Bed wall (north):** single bed (cream sheets, brown throw) against the north-west corner, a gallery of small framed photos above it with a hanging plant, a floor lamp, and a full-length mirror with bulb lights (north-east).
- **Closet wall (east):** tall dark-wood wardrobe, a glass-front cabinet with books/jars, a low sideboard with a plant and a landscape painting above, then the **entry door** (dark wood) at the south end, with a **light switch** beside it.
- **Study/Table wall (south):** large lavender **mandala wall art** (south-west), a wooden desk with laptop, **purple lamp**, books and bottle; a **black mesh gaming chair** on a patterned rug; a side table with a small radio; a round floor cushion/pet bed in the south-west corner.

**Home views (isometric, dollhouse style, near walls cut away):**
- **View A (default):** Study wall + Balcony wall.
- **View B:** Bed wall + Closet wall.
- Desktop flip arrows (bottom-right, below the nav) switch views with a smooth 180° rotation.

**Section ↔ room spot (approved):**
| Section | Spot |
|---|---|
| Projects (was Work, renamed 2026-12-02) | the desk / laptop |
| About | the bookshelf / glass cabinet |
| Contact | the entry door |

Floating labels for each section bob gently at their spots and are clickable. They appear when their wall is in view.

## 4. Character (references: `reference/character/`)
- **Standing sheet** (front/back/left/right): used for the door welcome. Wavy dark-brown hair with a braided crown, cream sleeveless top with lavender micro-flowers, dark brown skirt, watch on the left wrist, beaded bracelets on the right, nose ring, pearl earrings.
- **Seated sheet** (front/back/left/right in the gaming chair): used in the room. **Spin loop** = cycle front → right → back → left. She stops when a section or the handle is clicked.
- The images are AI-generated. The backgrounds (black, and a cream grid) must be removed and the faint watermark cleaned before use. If removal is poor, ask Laavanya for plain-background versions.

## 5. Flows

### 5.1 Entry (only from `/`, once per session)
1. **Knock screen:** full-screen closed door (the closet-wall door, from the hallway side) with a knocking-hand cue and the text "knock knock". This screen also covers 3D loading.
2. Click/tap the door → it opens → first-person view: standing Laavanya greets: **"Hi! I'm Laavanya Negi! Make yourself at home."**
3. **Desktop:** the camera follows her in and pulls up and out to isometric View A, where she sits and starts spinning. → Home.
4. **Mobile:** the camera follows her in, and the visitor "sits" on the bed facing her spinning in the chair (first person from the bed). → Home (mobile).

### 5.2 Home (desktop)
- Room fills the screen.
- **`@laavanyanegi` at the top-LEFT corner**, which opens the ID card.
- **PROJECTS / ABOUT / CONTACT** stacked on the right as boxed buttons: UPPERCASE, all equal, no dimming.
- A brown gradient rising from the bottom helps the nav stand out without hiding the room.
- Flip arrows at the bottom-right. Floating labels in the room.

### 5.3 Home (mobile)
- View from the bed facing Laavanya.
- **ID icon at the top-left** replaces the text handle.
- WCAC nav stacked in an accessible, thumb-friendly way.
- No flip arrows. Dragging the room itself gives a 360° look around from the bed (the orb was removed 2026-12-02 so nothing covers her chair).
- One short vibration on key taps (knock, section open). Note: iOS Safari does not support vibration, so it silently does nothing there.

### 5.4 Opening a section
- Triggered from the WCAC nav, a floating label, or the top bar.
- The camera pans/zooms to the section's room spot, and the room darkens.
- The page appears as a **full page panel at ~90% opacity**, so the room is faintly visible behind it.
- Panel colour follows day/night (cream by day, dark brown by night).

### 5.5 Inner page top bar (folder-tab style)
- **Far left:** room icon (pixel house). Clicking it returns to home.
- Then `projects  about  contact`. The **active** tab is UPPERCASE at 100% opacity, styled as a raised folder tab with a subtle wave/underline. **Inactive** tabs are lowercase and quieter, in muted but readable text (changed in Phase 7 for accessibility).
- **`@laavanyanegi` at the top-RIGHT, outside the folder tab**, which opens the ID card.

## 6. Pages (from sketches)
- **Projects** (was "Work"; real work pieces will be added once Laavanya is employed). Each category is a row of cards that scrolls sideways:
  - **CASE STUDIES:** project cards. Each shows a thumbnail and a short **Problem → Decision → Outcome** preview, and opens `/projects/[slug]`.
  - **ARTEFACTS:** (was "Product artefacts") shows the placeholder template until the first artefact exists.
  - **BLOGS:** cards linking to published **Medium** articles, using each article's preview image as the feature image. They open on Medium in a new tab.
- **Project detail `/projects/[slug]`:** a full case study. Content structure is in `docs/content-templates/project.md`.
- **Creatives:** removed 2026-12-02. The gallery above the bed stays as room decor with no sign. Once Laavanya is employed it may come back as a WORK section (to be discussed).
- **About:**
  - **EXPERIENCE** as a vertical timeline with dots
  - **EDUCATION**
  - **ACTIVITIES & AWARDS**
  - **CERTIFICATES & BADGES**
- **Contact:** a list of icon + label links: Email, LinkedIn, Instagram, X, GitHub, Medium, Behance (Substack, Figma and YouTube removed 2026-12-02). URLs come later.
- **Empty states:** until real content exists, sections show tasteful "coming soon" placeholders that match the sketch layout.

## 7. ID card overlay
- Opened from `@laavanyanegi` (desktop) or the ID icon (mobile). It drops down from the top on a **lanyard clip** and dims the background.
- **Left:** headshot. **Right:** **LAAVANYA NEGI** (pixel font, the only pixel text on the card) with **Product Marketing & Growth** under it (never wider than the name), then a boxed list: **City:** DEL/BLR, **Email:** (mailto link), **Languages:** Hindi, English, German (A2), Garhwali (Native), a dividing line, and **Connect** with a link icon. Everything except the name is in the standard font. Redone 2026-12-02 from Laavanya's sketch.
- **Connect:** a hyperlink to https://laavanyanegi.carrd.co.
- **Download icon** next to the card, which downloads a PDF of the ID card (Laavanya's own PDFs: `public/id-card-light.pdf` in day mode, `public/id-card-dark.pdf` in night mode).
- **Grey ✕ button outside the card.** It closes the overlay and returns to the current page. A click outside the card and the Esc key also close it.
- **Never shown:** DOB, gender, phone number.

## 8. Day / night mode
- **Default:** set from the visitor's local time (night roughly 7pm–6am). The visitor can toggle at any time, and the choice is remembered.
- **Day:** sunlight through the balcony windows, a daytime skyline, a cream page panel.
- **Night:** dark sky with a lit city, and the room lights on: purple desk lamp, floor lamp, mirror bulbs, laptop glow. Dark brown page panel.
- **Toggles:** the **light switch by the door** is clickable in the room, and a matching **pixel light-switch icon** sits in the UI.
- Designed and iterated live in the preview together with Laavanya.

## 9. Content model
- Everything lives in `content/` as data files. A project has a `status` of `published`, `in-progress` ("case study coming soon") or `hidden`. Whenever a new project is started, an `in-progress` placeholder card is added for it (placeholder template); case studies are shown newest first (highest `order` number first).
- Adding a project or blog means adding one file.
- Templates for Laavanya to fill are in `docs/content-templates/`.

## 10. Still open (decide in the relevant phase)
- Carrd URL, social URLs, email display, CV and ID-card PDFs
- Loading-screen details, analytics
