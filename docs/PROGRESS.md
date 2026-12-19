# PROGRESS

## Roadmap (one chat session per phase)
| # | Phase | Suggested model | Status |
|---|---|---|---|
| 0 | Planning: CLAUDE.md, VISION.md, specs | Opus | ✅ done |
| 1 | Shell + live link: all 5 screens on Vercel | Sonnet | ✅ done — live at https://laavanyanegi.vercel.app/ |
| 2 | Look test: one room corner in pixel style, day/night prototype (approval gate) | Opus | ✅ approved 2026-11-23 (values locked in `store/lab.ts`; the `/lab` test page was removed 2026-12-02) |
| 3 | Content v1: first case study, About, Contact, ID card → **start applying** | Sonnet | ✅ done 2026-11-23 (placeholders remain, see below) |
| 4 | The room: full 3D room, both views, flip arrows, floating labels, spinning character, day/night lighting | Opus | ✅ done 2026-11-24 (`docs/phases/04-the-room.md`); four views, room keeps getting tweaks (the Creatives sign was later removed) |
| 5 | Entrance + motion: knock screen, first-person welcome, camera choreography, section zoom | Opus | ✅ done 2026-11-24 (`docs/phases/05-entrance-and-motion.md`) |
| 6 | Mobile world: bed point of view, 360° orb, ID icon, haptics, lighter scene | Opus | ✅ done 2026-11-25 (`docs/phases/06-mobile-world.md`) |
| 7 | Brand + polish: design system swap, accessibility, performance, SEO/OG | Sonnet | ✅ done 2026-12-02 (`docs/phases/07-brand-and-polish.md`) |
| 8 | Optimisation: measure, speed fixes, analytics, share images, entrance speed-up | Sonnet | ✅ done 2026-12-02 (see the last session-log entries, summary at the end) |
| 9 | Polish: first-visit freeze, link pictures, design system sync | Sonnet | ✅ done 2026-12-11 (session log, last entries) |
| 10 | Upkeep: Medium posts kept for good, knock button's spoken name | Sonnet | ✅ done 2026-12-12 (session log, last entries) |
| 11 | Rebrand to Product Marketing & Growth (`docs/REBRAND.md`) | Opus | Stages 1–2 live 2026-12-15; Stage 3 About live 2026-12-18 |
| ∞ | Ongoing content: projects, blogs | Haiku/Sonnet | — |

**Naming note:** the log below is history. Later changes renamed **Work → Projects** (`/projects`), removed the **Creatives** section and deleted the **`/lab`** test page. Read old "Work", "Creatives" and "/lab" mentions with that in mind. Current structure: Projects, About, Contact.

Specs for phases 2–7 are written at the start of each phase, after discussing it with Laavanya.

## Decisions log
- 2026-11-22: Stack locked (see CLAUDE.md). Git identity uses the GitHub noreply email. The repo is public.
- 2026-11-22: The handle is top-left on home and top-right on inner pages. Section↔room-spot mapping approved. Deep links skip the entry. No sound, mobile haptics only. DOB, gender and phone removed from the ID card.
- 2026-11-22: The room is built as low-poly 3D with a pixel/dither post-process (style: kitchen reference). Approval is required via the Phase 2 look test.
- 2026-11-22: Look test corner = desk + balcony (south-west). Tuned with live sliders on `/lab` (separate day/night values). `/lab` was live but unlinked and noindex (removed 2026-12-02). No character in the look test.

- 2026-11-23: Airtel case study is a solo, self-initiated project, June–Nov 2026. The resume PDF is NOT published because it contains a phone number; a redacted CV is needed. Review screenshots are not published (they show real users' names/handles); findings are paraphrased.
- 2026-11-23: Phase 4 decisions: View A first with a review checkpoint, then View B. Two views, 180° flip (~1s) (changed in review round 6: four views, 90° per turn). Labels = pixel sign with pointer. Character swivels continuously (~3s per turn). Day/night fades over ~1s. Details in the phase spec.

## Waiting on Laavanya
- Airtel: per-user test times and after-redesign average, Miro journey/empathy map, approve drafted "What I learned" limits
- About: years for the two awards, two certificates, and school dates
- GitHub: upload the current PRD and Teardown (Airtel repo) and Product Recommendation (UPI repo); Laavanya is doing this herself
- If DESIGN.md changes: update all three copies (assets folder, `docs/DESIGN.md`, PORTFOLIO-DS artifact) and re-check the site's exceptions with her
- Nothing else outstanding.

## Session log
_(each phase appends: date, what was done, anything left over)_

### 2026-11-22: Phase 1 (shell)
- Scaffolded Next.js 16 (App Router, Tailwind 4; Cache Components is on by default) with framer-motion, three, R3F, drei, zustand, next-themes.
- Tokens (day/night) and fonts (Pixelify Sans display, Inter body) live in `app/globals.css` / `app/layout.tsx`.
- Content as typed data in `content/` (projects, blogs, creatives, about, contact, idcard, nav); types in `lib/types.ts`.
- Routes: `/`, `/work`, `/work/[slug]`, `/creatives`, `/about`, `/contact`; section pages share a ~90% panel via the `app/(sections)` route group.
- Room is a CSS gradient placeholder in `components/canvas/RoomSlot.tsx` (Phase 4 swaps in the R3F canvas).
- Home UI, folder-tab top bar, ID card overlay (lanyard, Esc/outside-click/✕, focus trap, placeholder PDF), day/night switch (default from local time, remembered) all work. Mobile layout checked at 375px.
- Known: inactive tabs are 30% opacity per spec, which is below AA contrast; revisit in Phase 7.
- Pushed to GitHub and deployed on Vercel: https://laavanyanegi.vercel.app/ (all 5 screens + case-study page verified live).

### 2026-11-22: Phase 2 (look test), part 1
- Spec: `docs/phases/02-look-test.md`.
- `/lab`: low-poly south-west corner (desk, purple lamp, laptop, mesh chair, rug, side table + radio + amber lamp, pet bed, mandala, balcony glass door with curtains, railing, skyline, bookshelf, plant). Orthographic dollhouse view with limited drag-to-look.
- Lighting: day = low warm sun through the door only (an invisible ceiling/north wall block light from the open dollhouse top), blue-ish fill. Night = moonlight, purple lamp (with shadows), amber lamp, laptop glow, lit skyline.
- Pixel look is a custom post pass (no new packages) in `components/canvas/lab/PixelPass.tsx`: low-res render → nearest upscale, ACES tone map, grade (warmth, amber/blue split-tone), Bayer dither, grain, vignette. Grain is static with reduced motion.
- Tuning panel (`components/ui/LabPanel.tsx`, store `store/lab.ts`): per-mode sliders, Copy settings, Reset. Collapsed by default on phones. Site nav hidden on `/lab`.
- 3D colours live in `lib/roomPalette.ts` (room paint/lights, separate from UI tokens).
- **Next:** Laavanya tunes `/lab`, sends copied settings → lock them into `LOOK_DEFAULTS`, note approval here, then Phase 3.



### 2026-11-23: Phase 3 (content v1)
- Airtel case study live at `/work/airtel-payments-bank-ncmc-recharge-case-study`: video, before/after galleries, MoSCoW and metrics tables, placeholders for missing test data. Sources: Google Doc (teardown, 1-pager, PRD), Notion 1-pager, GitHub repo.
- Project data model extended with `blocks` (text, list, table, gallery, video, links, quote, placeholder) in `lib/types.ts`; rendered by `components/sections/ProjectBlocks.tsx`. Images are WebP in `public/work/airtel/`.
- About filled from the resume, Contact links filled, two Medium posts added to Work. Sample project removed.
- Known: dev console shows a pre-existing Next warning about `params` outside Suspense on `/work/[slug]` (build passes).
- 2026-11-23 (later): Creatives emptied and tagged "Work in progress"; ID card headshot tagged the same; About gained a Skills section (from the resume).
- 2026-11-23 (later 2): Headshot added (`public/headshot.webp`, cropped from Laavanya's photo) and shown on the ID card. Blogs now come from Medium's public RSS feed (`lib/medium.ts`, cached hourly, feature image + summary + title; fallback list in `content/blogs.ts`) so new posts appear automatically. Contact uses brand icons (react-icons); College projects link removed. About: award/cert/school dates filled; LinkedIn internships, certifications, Saptrang Short Fest and Agile/Scrum added.
- Open conflicts to confirm: St. Stephen's German course dates (resume: Present–Apr 2027; LinkedIn: Sep 2025–Apr 2026); BA start (resume Jun 2021; LinkedIn Nov 2021); Jagran end date (resume Sept 2026; LinkedIn "Present").
- 2026-11-23 (later 3): About intro rewritten (resume + LinkedIn + Airtel result, no LinkedIn summary copy). Certificate issuers/years filled. German shown as completed Certificate (Sept 2025–Apr 2026) plus in-progress Diploma (Sept 2026–Apr 2027, expected). BA start Nov 2021 (admissions ran Jun–Nov 2021). Jagran end stays Sept 2026 (LinkedIn still says Present; Laavanya will update later).
- 2026-11-23 (later 4): About intro made universal (PM skills + person beyond work), no project references.
- 2026-11-23 (later 5): About intro replaced with Laavanya's own wording.

### 2026-11-23: Phase 4 (the room), part 1: View A (review checkpoint)
- Spec: `docs/phases/04-the-room.md`. Laavanya's idea for opening a section (she walks to the spot, camera follows and zooms) is recorded there for Phase 5.
- One persistent room canvas behind every page (`components/canvas/RoomLoader.tsx` → `RoomCanvas.tsx`, client-only, lazy). Room parts live in `components/canvas/room/`. `PixelPass` and `textures` moved up to `components/canvas/` (the lab still uses them).
- Full room shell 6.2 × 5 m. Walls facing the camera are cut away automatically but still block sunlight. View A is furnished: study wall (mandala, pet bed, cabinet, desk + laptop + purple lamp, side table + radio + amber lamp, rug) and balcony wall (window over grey dresser, glass door with two-tone curtains, bookshelf, plant stand, bed in the north-west corner).
- Flip arrows and ←/→ keys turn the camera 180° (~1s; instant with reduced motion). Small drag-to-look on home.
- Work (desk) and About (bookshelf) pixel signs bob above their spots. They are real links that follow the room. Hovering a sign or nav button makes the spot glow lavender.
- Seated sprites cut out of the reference sheet → `public/character/seated-*.png` (grid background and watermark removed). She swivels about every 3s on home and faces front elsewhere.
- Day/night fades over ~1s: lights, lamp glow, sky, backdrop and pixel-filter values together.
- Fixed: `body` no longer paints a background, which had been hiding everything behind the page (including the old CSS room).
- Review round 1: home name/title block removed (sr-only h1 kept; DEL/BLR already on the ID card). Spin is now continuous and lazy (~4.5s per turn, push-and-coast speed): the sprite turns like a card between the 4 drawings, and she glides round to face front when stopping. Pet bed moved into the corner by the balcony door. Mandala moved to the east end of the study wall (art refinements to come from Laavanya).
- Review round 2: the sprite is replaced by a low-poly 3D Laavanya (`components/canvas/room/Laavanya.tsx`) built from the seated sheets (incl. new diagonal-angle sheet, saved to `reference/character/…-other-4-angles.webp`). Seat, back and arms swivel on a fixed five-star base with a lazy push-and-coast spin. She turns to face the visitor when a section or the ID card is open. Sprite PNGs removed.
- Mandala redrawn as a sharp, bold right half centred on the study wall's east corner (radius 1.3 m), hidden with its wall in View B. Side-table "radio" is now a Marshall speaker. The amber lamp moved to a new bedside table (the plant pot by the bed is gone). A soft centre fill light evens out the night lighting. Hover glow is softer and slower, signs keep a still hit area (no flicker), and hover colours ease in.
- Review round 3: **decision**: exact likeness wins over a free 3D model. She is drawn from her own 8-angle pixel sheets (`public/character/seated-NNN.png`, cut from both seated sheets, watermarks removed). Each pose pivots on the chair's wheelbase centre and tilts between poses during the lazy spin. The 3D figure was removed. More in-between angles (e.g. 16) can be added later for a smoother turn. The mandala is now the actual artwork lifted from `reference/room/table_wall.png` (`public/room/mandala-half.webp`, wall colour keyed out), 2.65 m tall from the east corner. ID card title: "Product Manager | Creative".
- Review round 4: **decision reversed**: back to a 3D model, built as close to the sheets as possible. Body measurements live in `components/canvas/room/characterRig.ts`, measured from the front and side drawings and checked by drawing them over the drawings (`node scripts/check-character.mjs`). The model (`Character.tsx`) is painted from her own drawings: front-facing surfaces use the front drawing, side-facing surfaces use the matching side drawing (`public/character/atlas.webp`, rebuilt with `node scripts/character-atlas.mjs`). The hair is one wavy curtain framing the face, over the shoulders and down the back, plus a braided crown. The ergonomic mesh chair (S-curved see-through mesh back, headrest, T-arms, brown seat) swivels on a fixed five-star base. New sheets saved to `reference/character/…-back-angles.webp` / `…-front-angles.webp`. Sprite PNGs removed.
- Review round 5 (realism): the atlas now holds 5 drawings (front, both sides, both front three-quarters). The three-quarter drawings are really at about 25°, not 45°, which was found and confirmed with the overlay check. Painting now follows the viewing angle (a custom shader in `Character.tsx`): from each angle she wears the drawing made for that angle, switching at the halfway angle with a short fade. Forearms, hands and lap never use the three-quarter drawings (one hand rests on her lap there). Shape: lathe-turned torso with sloping shoulders and halter neckline, tapered jaw and chin, one-piece pencil skirt over both thighs, fuller hair at the back and cheeks.
### 2026-11-23: Phase 4, part 2: View B (bed + closet walls)
- `components/canvas/room/ViewB.tsx`, from the bed-wall and closet-wall references. Bed wall: gallery of 12 framed pixel pictures + macramé + trailing plant (Creatives sign), floor lamp with drum shade, leaning full-length mirror ringed with bulbs, cream rug. Closet wall: three-column wardrobe, glass-front cabinet (jars/books, four drawers), two-door sideboard with plant + photo, landscape painting, light switch, panelled entry door with silver lever (Contact sign).
- Tall pieces and wall decor hide with their wall when it's cut away, and stop casting shadows while hidden (`CutWall dropShadows`). The bookshelf now hides in View B.
- Night adds the floor lamp and mirror bulbs. The light switch by the door is clickable in View B and toggles day/night, in sync with the top-bar switch.
- All four floating signs are live. Positions in `dims.ts` (`FLOOR_LAMP`, `MIRROR`, `ENTRY_DOOR`, `LIGHT_SWITCH`, `SPOTS`).
- Review round 6: **decision**: four views instead of two. Each arrow press turns the camera 90° to the next corner: study + balcony, study + closet, bed + closet, bed + balcony (`VIEW_WALLS` in `store/ui.ts`). A sign shows whenever its wall is in view. Everything hung on or standing against a cut-away wall hides with it (the dresser, sideboard and wall socket no longer show or float in the wrong view). Corner pieces hide only when both their walls are cut (bed + nightstand + plush: north/west; pet bed: south/west). The desk set stays in every view because she sits at it. The camera aims a little higher so signs over the far corner stay on screen.
- Bed wall: the gallery moved to the balcony wall above the bed (the Creatives sign moved with it). In its place is a wall shelf from the new reference (standing books, a flat stack, a potted cactus). The hanging pot over the bed is gone. The mirror lost its easel leg and the hook string above its corner plant.
- New: fairy lights along the top of all four walls, swagging between ceiling pins, glowing at night (`FairyLights.tsx`). A wall clock on the study wall west of the desk shows the visitor's real time. A pixel-style Kuromi plush sits beside the pillow (`Kuromi.tsx`). Desk now has the full list: purple lamp, aroma diffuser (LED ring at night), two books, pen stand, mini vase (two roses, one sunflower), black water bottle, laptop, notepad, and a hexagon grid board with polaroids, a letter, notes and earrings leaning on the wall.
- Laavanya will send her own artwork/photos for the gallery frames later.
- Review round 7: pots removed from the balcony-wall dresser and the closet-wall sideboard. Kuromi moved to the inner side of the bed (between the pillow and the bed wall). The closet-wall frame now holds Laavanya's own photo (`public/room/closet-photo.webp`, 5:4, from her birthday photo with her dog) in place of the generated landscape. Fairy lights switch off while the room turns and come back once it settles (`cameraMotion.turning` in `parts.tsx`, set by the camera). `CutWall` also re-checks every half second, so pieces that finish loading late (like the photo) still hide with their wall.
- Mirror: the little hanging pot on top removed.
- Phase 4 closed 2026-11-24: build passes, committed and pushed. Laavanya approved her birthday-dog photo being public. `/lab` stays (unlinked, noindex) for now.
- **Next:** Phase 5 (entrance + motion) in a new session. Room tweaks can continue alongside. Mobile layout overlap is left for Phase 6.

### 2026-11-24: Phase 5 (entrance + motion), part 1: the entrance
- Spec: `docs/phases/05-entrance-and-motion.md`. No hallway: the knock screen is the 3D entry door seen from outside (outside face of the closet wall, doormat, a warm light).
- Entrance state lives in `store/intro.ts` (knock → opening → greeting → walking → done), once per browser session from `/`. `/?knock` replays it for review. Deep links, repeat visits and no-WebGL skip it. Home UI and labels stay hidden (but in the page) until it ends, then fade in.
- 3D: `components/canvas/room/Entrance.tsx` (standing sprite, outside of the door, entry camera + walk-in), the entry door now has a real doorway, a hinged leaf and a lever on both faces (`ViewB.tsx`). 2D: `components/ui/EntryOverlay.tsx` ("knock knock" + pixel fist, speech bubble pinned above her head, full-screen click targets). Wording in `content/intro.ts`.
- Standing Laavanya is a flat sprite from Laavanya's full-body drawings and walk-frame sheet (sent 2026-11-24, saved in `docs/reference/character/standing-full-*.webp` and `character-walk-frame.webp`), built by `scripts/standing-sprite.mjs`. Black flats only; the walk frames play while she walks.
- Walk-in verified frame by frame (slowed 5× for capture): smooth, no wall flicker, no jump at the hand-off to the home camera.
- Known: another session's dev server on :3000 once served a stale stylesheet (bubble box missing) until it recompiled.
- Decisions for the section zoom: laptop close-up shows a generic browser window, nothing specific. Gallery frames stay ambiguous; Laavanya will send creatives one at a time to add.

### 2026-11-24: Phase 5, part 2: section zoom
- The home camera (still isometric) closes in on the open section's spot and turns to the nearest view that shows its wall; going home it pulls back out. Framing per section in `components/canvas/room/sections.ts` (`SECTION_SHOTS`). Deep links start already zoomed in.
- She moves with the route (`components/canvas/room/Walker.tsx`): Work = stays seated and swivels to the laptop; About / Creatives / Contact = stands up, walks a route through the open middle of the room (`ROUTES`) to a spot beside the bookshelf / under the gallery / inside the door, and turns to face the visitor. Spot to spot she walks straight across; home = walks back and sits.
- Laptop screen = a generic browser window texture (`browserScreenTexture`), nothing specific on it.
- Section panel (`components/ui/SectionPanel.tsx`) fades in ~0.85s after opening a section from home, once the camera has closed in; direct visits and section-to-section show it at once. The hover glow is cleared on every page change.
- Going home from the top bar's room icon: the panel and top bar fade out (0.3s), then the camera pulls back. (Browser back skips the fade.)
- Next keeps a left page alive in the background, so the panel's fade-in restarts each time it is shown (`useLayoutEffect` in SectionPanel), not only when first built.
- Checked: all four close-ups by day and night (standing Laavanya's own glow now dims at night, she was washing out orange), keyboard only (Tab order on home: ID card, day/night, Work, Creatives, About, Contact; Enter opens a section with the full zoom; Tab then reaches the room icon with a visible focus ring; Enter on it fades out and returns home).
- Known: after returning home by keyboard, focus goes back to the top of the page (Next's default). Mobile has no turn arrows by design (VISION 5.3: the 360° orb replaces them in Phase 6).
- Build passes.

### 2026-11-24: Phase 5, part 3: final fixes + checks
- **Decision (Laavanya):** every open or reload of the main link starts at the knock screen; direct section links always skip it; going home from inside never replays it. (Replaces "once per session".)
- Greeting shortened to 1.4s (entrance ≈4.9s after the knock).
- Keyboard: coming home, focus goes to the button of the section just left.
- Browser Back from a section fades out a snapshot of the page (listens to the browser's navigation event, which fires before Next swaps the page; popstate as fallback).
- Night Creatives close-up: the amber bedside lamp glides to ~55% while it's open.
- **Bug fixed:** without WebGL the 3D library crashed the whole page. Now the room isn't loaded without WebGL, and an error boundary drops only the room if it ever fails (pages keep working, entrance ends).
- Phones: the door view widens on portrait screens so the doorway, Laavanya and the bubble fit.
- Checked: reduced motion (door + greeting, then a cut; sections jump), no-WebGL (no knock, working home and sections), 375px (knock, greeting, case study readable, no sideways scroll), case-study page uses the Work close-up (by code; the preview was backgrounded for the picture).

### 2026-11-24: Phase 5, part 4: sitting down, her face, bug sweep
- **Sitting down / getting up** (Laavanya: "walks into the middle of the chair, then cuts to sitting"). She now walks to a spot in front of the chair, turns her back to it, and lowers into it: her drawing slides down and back and fades while her seated model fades in (~0.5s); the chair turns to meet her first, and her spin eases in over ~1.6s. Getting up for a section is the reverse (chair turns to the room, she rises and steps out). Shared state in `components/canvas/room/laavanya.ts` (`standing.seat` 0→1, `chairFace`); `Walker.tsx` runs seated → rising → walking → sitting/standing. She never sits or stands on the desk side.
- **Her face** (Laavanya: "hair and side profiles are messing the face"). Head, nose and hair now wear one drawing at a time, laid over the whole head from the current angle, instead of a drawing per surface direction (which put the side profile's eye on her cheek next to the front eyes, and hair strands across her face). The switch from the three-quarter drawing to the side profile moved from ~57° to ~68°. The grey cap on her crown came from leftover grid grey above her hair in the front drawings; the crown now samples her hair's top row.
- **Bug sweep:** "Taking a while? Come straight in" appears if the room hasn't loaded after 10s (nobody stuck at the door). Leaving `/` mid-entrance (Back/Forward) ends it. A failed trip home un-fades the page after 2s. The 3D-support check now releases its test context (browsers allow only a few). Shadow setting updated (three.js removed the old soft type; console warning gone). The case-study page reads its address inside a Suspense boundary (Next's dev error gone). Console is clean on `/` and a case study.
- The error boundary was proven when the preview's GPU refused a context: the room dropped out and the page kept working.
- Build and lint pass.
- Phase 5 closed 2026-11-24: approved by Laavanya, committed and pushed (Vercel deploys from `main`).
- **Next:** Phase 6 (mobile world: bed point of view, 360° orb, ID icon, haptics, lighter scene) in a new session. Waiting on Laavanya: creatives for the gallery frames (one at a time).

### 2026-11-24: Phase 5 follow-up: smoothness
- Laavanya saw the entrance stutter in Chrome. Measured frame by frame: stalls of 100–133 ms at each entrance step and 550 ms at the hand-off to the home view.
- Causes and fixes: (1) removing the door-outside light when the entrance ended changed the light count, so three.js rebuilt every material: the light now stays mounted, switched off. (2) The whole room re-rendered at every entrance step: the canvas now only re-renders when the entrance starts/ends, and Shell, ViewA and FairyLights are memoised. (3) Her seated model was first drawn mid-sit: it is now drawn see-through for its first frames. (4) The standing sprite switched into transparent mode mid-sit (a material rebuild): it is always transparent now.
- Production build: entrance 480 frames in 8 s, worst frame 18 ms (was 550 ms). Opening a section: one 50 ms frame at the click (the page itself loading).
- `.claude/launch.json` gained a `prod` config (`next start` on :3005) for measuring real performance.

### 2026-11-25: Phase 6 (mobile world), part 1
- Spec: `docs/phases/06-mobile-world.md`. Laavanya chose: phones only (under 768px wide, or a touch screen under 500px tall), the view stays where it is left, sections open by turning from the bed, orb in the lower middle.
- Phone check: `lib/device.ts` (`usePhone`, `isLowEnd`, `buzz`). The room picks its camera from it.
- Bed view: `components/canvas/room/BedCamera.tsx`, first person from the foot of the bed (`BED_EYE` in `dims.ts`), facing her chair. No wall is cut away on phones (`cameraMotion.inside`) and a ceiling with a soft glow closes the top. She sits facing the bed (`BED_FACE`).
- 360° orb: `components/ui/LookOrb.tsx` (styles in `globals.css`). Dragging it or the room turns the view all the way round (look direction in `store/look.ts`); a tap faces her again; the dot inside shows where she is. Arrow keys turn/tilt on phones.
- Sections from the bed (`BED_SHOTS`): the view turns to the spot and zooms; going home turns back to her. All four signs are live and show whenever their spot is in front.
- Entrance on phones: same knock and greeting, then the camera follows her through the doorway at eye level and settles on the bed (hand-off to the bed view without a jump).
- ID icon top-left on phones (also held sideways). Haptics: 15 ms on the knock, section buttons, signs and top-bar tabs (phones only).
- Lighter scene (phones and ≤4-core / ≤4 GB devices): 1024 sun shadow map (was 2048), no desk-lamp shadow, default GPU power mode.
- Checked at 375×812: entrance, orb drag round to the balcony and the gallery, tap to face her, Creatives/Work/Contact, home. Desktop unchanged. Console clean. Build and lint pass.
- Bug sweep: the room only takes over a finger once it really drags, so a tap still reaches the light switch (it was swallowed before); the bed view clears the "room turning" flag, so the fairy lights can never get stuck off after resizing from desktop to phone. Light switch tap and room drag re-checked on 375px.
- Open for review: on Creatives she walks to her spot by the bed, which is off-screen from the bed view (the gallery is behind the visitor). Haptics need a real Android phone to feel.

### 2026-11-25: Phase 6, part 2: smoothness (Laavanya: "a bit choppy on my phone")
- Measured with a temporary probe (removed), same room and view, production build:
  - Desktop: ~1,500 draw commands and 23.4 ms per frame before (over the 16.7 ms a smooth 60 fps allows) → 234 commands / 6.2 ms by day, 350 / ~11.8 ms at night with the lamp shadow.
  - Phone size, home view: ~780 → ~120 draw commands per frame.
- Cause 1: ~500 separate room blocks, each drawn on its own, and again for every shadow. Fix: `components/canvas/room/StaticBatch.tsx` merges the plain, still blocks into a few pieces once the room mounts (colours kept per block). It never merges across a wall (`CutWall`) or hover-glow (`Glow`) group (`userData.batchBoundary`), skips anything clickable, glowing-by-texture, see-through or `userData.dynamic` (clock hands, door leaf). Identical night glows (mirror bulbs) merge and keep their glow. The chair is merged too (base and swivelling seat separately). Originals are hidden, not removed.
- Cause 2: the six lamp lights cost every pixel even by day (dark), and the desk lamp's shadow (the room drawn six more times a frame) was redrawn all day. Fix: the lamps are hidden by day (`Lights.tsx`); both versions of every material are prepared up front (frames 2, 90, 300, for the pixel filter's image `sceneTarget`), so switching day/night doesn't stall.
- Checked: overhead view (walls cut correctly in every turn, same look as live), hover glow, night glows, phone bed view day and night, light switch. Build and lint pass.
- Floating signs (Laavanya's screen recording: signs lag and pop in when the room turns): they were placed from the camera's previous-frame position (its matrices only update when the room is drawn) and swapped by view index the instant an arrow was pressed. Now `LabelTracker` updates the camera first and runs after it (priority 1), and every sign shows exactly while its own wall is on screen (`isCut`, exported from `Shell.tsx`), so they swap mid-turn together with the walls. Checked frame by frame through a turn.
- Phase 6 closed 2026-11-25: approved by Laavanya, live. Open for later: Creatives close-up on phones (she walks out of view from the bed).
- **Next:** Phase 7 (brand + polish) in a new session, once the brand system from Claude Design arrives.

### 2026-12-01: Phase 7 (brand + polish)
- Spec: `docs/phases/07-brand-and-polish.md`. Laavanya chose: "Laavanya Negi DS Lite" by day with the full DS's dark colours at night; pixel headings and buttons stay (no Fraunces); inactive tabs readable instead of 30%; share image = room snapshot + name.
- **Design system:** new tokens in `app/globals.css` (ivory, coffee, royal blue, slate text; night browns). Royal only for links, focus and the current tab. Cards use hairline borders and the one soft shadow on hover. IBM Plex Mono for fact labels and dates. Site-only "chrome" tokens keep buttons and signs over the room coffee-coloured in both modes. Room paint and lights unchanged.
- **Accessibility:** readable tabs with 44px targets, "Skip to content" link, page panel scrollable by keyboard, 404 page no longer hidden behind the room, theme switch no longer announces a pressed state, home room marked as a region. Titles stay in view after switching tabs.
- **Checked:** automated accessibility check (axe) on all sections, the case study and the ID card, day and night, and the phone About page: no issues. Home had one minor "outside a landmark" note, fixed afterwards (confirmed in the page, check not re-run).
- **Speed:** mandala image 1077 → 470 KB, standing sprite 482 → 219 KB. No Lighthouse score or frame-rate measurement this phase.
- **SEO/sharing:** site wording and address in `content/site.ts`; per-page titles, descriptions and canonical links; `app/opengraph-image.jpg` (room + name, 1200×630, made from the live canvas); sitemap, robots, Person structured data; pixel-house site icon (replaces the Next.js default).
- Build and lint pass. Not yet checked: share preview on LinkedIn/WhatsApp (needs the live site).
- 2026-12-02, checks before push: phone-size entrance and case study fine. Accessibility check re-run found two minor points (home heading outside a landmark; "Skip to content" had no target on the 404 page), both fixed and re-checked: no issues. CLAUDE.md and VISION.md updated to the new design.
- 2026-12-02: case-study metric numbers switched to the plain body font (Laavanya's call: the pixel `~` and `5` were easy to misread).
- 2026-12-02: **rule:** every project title (case study page, via `ProjectTitle`) uses the plain body font too, since long titles are hard to read in pixel. Page headings (Work, About...), section headings and buttons stay pixel.
- 2026-12-02 (local, not yet pushed): Substack, Figma and YouTube removed from Contact (also from the contact template and VISION). About timeline line and dots now use the accent blue (#0018A8 by day, the lighter DS blue at night). Her name and "Product Manager & Creative" (`site.tagline`) are back at the top left of home, with the @handle button under them.
- 2026-12-02 (local, not yet pushed, round 2): Contact order is Email, LinkedIn, Instagram, X, GitHub, Medium, Behance. The two-colour thread was tried and rejected: the About thread is back to the single accent-blue line. In the entrance bubble only "Laavanya Negi" is pixel font (`intro.greetingName`); the rest is the standard font.
- 2026-12-02 (round 3): name box at the top left; the @handle ID card button is in the top-right corner with the day/night switch to its left.
- 2026-12-02 (local, not yet pushed): ID card reworked from Laavanya's sketch (`components/ui/IdCardOverlay.tsx`, content in `content/idcard.ts`): headshot left, name in pixel font with the title under it (never wider), boxed City / Email (mailto) / Languages, a line, then Connect (https://laavanyanegi.carrd.co). Her ID card PDF is now `public/id-card.pdf` behind the download button (checked: no phone, birth date or address in it). On phones the buttons sit above the card.
- 2026-12-02: the ID card download gives her light-mode PDF by day and her dark-mode PDF by night (`public/id-card-light.pdf`, `public/id-card-dark.pdf`; both checked: no phone, birth date or address). Their title still says "Product Manager | Creative" while the site says "Product Manager & Creative".
- 2026-12-02 (local, not yet pushed): **"Work" is now "Projects"** everywhere: nav, floating room sign, page title, address (`/projects`, `/projects/[slug]`; no `/work` redirects: nothing was published at those addresses), search listing, sitemap, and the room's internal spot name. The Projects page has three categories, each a sideways-scrolling row (`ScrollRow` in `components/sections/parts.tsx`, keyboard focusable): Case study, Product artefacts (coming-soon card, no data file yet) and Blogs. Earlier phase notes above still say "Work".
- 2026-12-02 (later): no `/work` anywhere now. The redirects are gone (old `/work` links 404 on purpose: never published) and the case-study images and video moved to `public/case-studies/airtel/`. Sideways scroll bars (project rows, case-study galleries and tables, class `.hscroll` in `app/globals.css`) are a thin line in the heading colour at about 40% (coffee by day, ivory at night), with a fainter track. Note: a browser that already saw the earlier redirect may still jump `/work` to `/projects` until its cache is cleared.
- 2026-12-02 (later 2): scroll line arrows removed (Chrome/Edge ignored the custom look whenever the standard `scrollbar-width` was also set; now that only applies in Firefox). Also fixed a hidden extra sideways bar on the whole page panel (hidden screen-reader text inside the rows leaked out; rows are now `position: relative`). If the dev preview shows old styles, restart it.
- 2026-12-02 (later 3, local): headings renamed: "Work experience" is now "Experience" (About) and "Case study" is now "Case studies" (Projects). Type sizes made uniform and smaller: body text 16px everywhere (About intro was 19px), page titles and project titles 24px (30px on desktop, were 30/36), section headings 18px (were 20), card titles 16px (were 18), small text 14px, figure captions 12px.
- 2026-12-02 (later 4, local, not yet pushed): **placeholder animation.** A tiny pixel desk scene (laptop typing three lines with a blinking cursor, purple lamp glowing, mug steaming) fills every "coming soon" placeholder: the dashed boxes (`ComingSoon`) and the picture tiles on empty cards (`Thumb art`). Code: `components/sections/PlaceholderArt.tsx` (SVG) and `.pxa` rules in `app/globals.css` (colours from `--art-*` tokens, so day and night both work). Objects only, no likeness of Laavanya (her choice). Under it, a pixel caption from `site.placeholderCaption` in `content/site.ts`, currently "Fresh pixels loading…" (awaiting her approval). With reduced motion it is a still picture. Dev note: after editing `globals.css`, if the preview shows old styles, stop it, delete `.next`, start again.
- 2026-12-02 (later 5, local): "Product artefacts" is now "Artefacts". **Placeholder template (standing rule, also in CLAUDE.md):** desk animation + "<Thing> under construction." + "Fresh pixels loading…". Applied to the Artefacts box and the "Next case study" card (its Problem/Decision/Outcome "Coming soon" filler is gone; the card shows "Case study under construction."). Components: `ComingSoon`, `UnderConstruction`, `PlaceholderCaption` in `components/sections/parts.tsx`.
- 2026-12-02 (later 6): **Creatives section removed** (Laavanya's call; once she is employed it may return as a WORK section, to be discussed then). Gone: the `/creatives` page (now a 404, like any unknown address), its tab and home button, the floating room sign, the camera close-up and her walk to the bed, the bedside lamp dimming for that close-up, `content/creatives.ts`, its types, its search description and the Creatives block in the content template. The framed gallery above the bed stays as plain room decor (no sign, no hover glow). Site description now says "case studies and writing". Earlier notes above still mention Creatives.
- 2026-12-02 (later 7): old `/creatives` links now redirect to home (`next.config.ts`). The redirect is temporary (307) on purpose, so no browser caches it and the address stays free for a future section.

### 2026-12-02: Optimisation session, part 1: measurements
- **Lighthouse 13.6** on the production build (`/`, `/projects`, the Airtel case study, `/about`; mobile and desktop): Accessibility 100, Best practices 100, SEO 100 on all eight runs. Performance 36–68. No layout shift (CLS 0–0.002). Total page weight ~1.4–1.5 MB.
- Performance caveat: the test Chrome draws the 3D room in software (no GPU) under a 4× slowed CPU, so "total blocking time" (1.5–17 s) is far worse than on real hardware. The real signals: (1) `/projects` on mobile has a 10.8 s largest-paint because the first card image is `loading="lazy"` and waits behind the 3D scripts; (2) the 3D library chunk (245 KB) is the main script cost; (3) `mandala-half.webp` (471 KB), `standing.webp` (219 KB) and `atlas.webp` (115 KB) are the biggest files.
- **Frame rate** (real GPU, Chrome on this laptop, production build, 5 s each): a steady 60 fps (worst frame 18 ms, none over 33 ms) on `/about`, `/projects` and home after the entrance, at desktop size and 375 px phone size. Not measured: a real phone, and how much spare headroom there is (vsync caps at 60).
- **Accessibility (axe, WCAG A/AA 2.0–2.2 + best practices):** no issues on About, Projects, the case study, Contact, the 404 page, home after the entrance, and the open ID card, in day and night, at desktop and phone size (28 checks).
- Scripts for these checks are in the session scratchpad, not in the repo.
- **Next:** make the first Projects card image load right away, then slow or pause the room behind an open section; re-measure.

### 2026-12-02: Optimisation session, part 2: two speed fixes
- **First Projects card image** now loads right away (`preload` on the first case-study thumbnail in `app/(sections)/projects/page.tsx`; it was lazy). Lighthouse mobile on `/projects`: largest paint 10.8 s → 3.6 s, performance 36 → 53 (same slowed-CPU, no-GPU test as before; desktop unchanged within noise).
- **Room draws at ~30 fps behind an open page** (`slowRef` in `components/canvas/PixelPass.tsx`, set from `RoomCanvas.tsx`): once a section has been open for 4 s it only redraws every other frame, halving GPU work and phone battery. Full speed returns at once for anything that moves: opening or leaving a section, the day/night fade, resizing to phone, the entrance. Home is untouched (60 fps: she spins, you can look around). Checked: final-pass count 60/s → 30/s behind a section, 60/s during the night fade, back to 30/s after; picture intact in day and night. Not checked on a real phone.
- Build and lint pass.
- 2026-12-02 (later 8): phone home buttons (Projects / About / Contact) are now one column, stacked, instead of two columns. The 360° orb moved up to sit just above them (`components/ui/HomeUI.tsx`). Checked at 375×812 and 375×667.
- 2026-12-02 (later 9): **360° orb removed** on phones (it covered her chair). Looking around still works by dragging the room or with the arrow keys; opening a section or going home still turns the view back. Deleted `components/ui/LookOrb.tsx`, its styles and the `--orb-dot` colour. Lost with it: the tap-to-face-her shortcut and the dot showing where she is. Checked at 375×667.
- 2026-12-02 (later 10): **one scroll bar style site-wide.** The thin line from the Projects rows now styles every scroll bar (the page panel that scrolls up and down, project rows, case-study galleries and tables, anything added later): rules in `app/globals.css` apply to all elements, not only `.hscroll`. Checked on the Airtel case study.
- 2026-12-02 (optimisation, re-check after the orb removal, stacked phone buttons and global scroll-bar commits): fresh production build. Accessibility (axe) still clean on all 28 page/theme/size checks; the room still draws 30/s behind a section and 60/s during the night fade; steady 60 fps at desktop and phone size. The two speed fixes are already live (pushed with those commits).
- 2026-12-02 (later 11): **standing rules.** (1) Whenever a new project is started, a placeholder card for it goes in its Projects category (`status: "in-progress"`, placeholder template); flip to `published` when ready. (2) Case studies are sorted newest first: highest `order` number shows first (`content/projects.ts`). Today's effect: the "Next case study" placeholder (order 2) now sits before the Airtel case study (order 1). Recorded in CLAUDE.md, VISION.md and the project template.

### 2026-12-02: Optimisation session, part 3: clean-up
- **`/lab` removed** (page, `components/canvas/lab/`, `LabPanel`, and the two `/lab` checks in `RoomLoader`/`Chrome`). `store/lab.ts` stays: the room's pixel filter reads its locked look values from it. `/lab` now returns 404; the sitemap never listed it.
- **Per-project share image:** `Project.share` (type in `lib/types.ts`), the Airtel one is `public/case-studies/airtel/share.jpg` (its banner as a 1200×630 JPG, since WebP previews are unreliable). Case-study pages use it for Open Graph and Twitter; a project without `share` falls back to the room picture. Checked in the page source. New projects: add a `share.jpg` the same way.
- **Analytics:** `@vercel/analytics` (`<Analytics />` in `app/layout.tsx`): page views only, no cookies, nothing sent from localhost. Speed Insights deliberately left off to stay inside the Hobby plan limits. Needs Analytics switched on in the Vercel dashboard.
- Notes tidied (roadmap, decisions, waiting list). Build and lint pass; accessibility (28 checks) still clean; room still 30 fps behind a section, 60 during the day/night fade, 60 fps overall.
- Decisions: ID card PDFs keep "Product Manager | Creative"; no Search Console needed.
- 2026-12-02 (live recheck): found the image fix had silently stopped working after the newest-first sort (the "Next case study" placeholder became card 1, so the flag landed on a card with no picture; live largest paint was 8.1 s). It now targets the first card that has a picture (`firstWithImage` in `app/(sections)/projects/page.tsx`). Local mobile test: 3.7 s. Live: `/lab` 404, share image and tags correct, Vercel Analytics script served. **Rule for later:** keep this lookup, do not hard-code the first card.
- 2026-12-02 (last items): **reduced motion checked** on `/projects`: with the setting on, 0 placeholder animations run (14 run normally), the desk picture shows still, no page errors; with it off the placeholder animations are plain CSS (cheap): 60 fps either way. **`/creatives` redirect removed** from `next.config.ts`: `/creatives` and `/creatives/...` now 404 like any unknown address.
- 2026-12-02 (entrance speed-up, Laavanya's request): **one tap, click or Enter after the knock plays the rest of the entrance 3x faster** (for impatient visitors). From the moment the door starts opening until she sits, a full-screen button ("Speed up the entrance", `components/ui/EntryOverlay.tsx`) calls `speedUp()` in `store/intro.ts`; it re-bases the clock so nothing jumps, and a tap during her greeting also ends the wait and sends her on in. Speed and elapsed time live in the store (`speed`, `introElapsed()`), used by the camera, the door swing and her walk steps (`Entrance.tsx`, `ViewB.tsx`). Measured (production build, desktop): normal entrance 5.05 s; tap during the door 1.97 s, during the greeting 2.1 s, while walking 3.2 s; two taps 1.7 s; phone touch tap 2.0 s; reduced motion + tap 1.1 s. Same one 50 ms frame at the knock click as before, no new stutter; Enter key works; axe clean on the knock and greeting screens (day and night); the other pages and the room's 30/60 fps behaviour unchanged. Home still plays the full 5 s if nobody taps.

### 2026-12-02: Optimisation session: wrap-up
- **Final live state (all checked on https://laavanyanegi.vercel.app/):** Lighthouse mobile: home 60, Projects 58 (largest paint 2.8 s, was 10.8 s); Accessibility, Best practices and SEO 100. Accessibility (axe, WCAG A/AA + best practices): 28 page/theme/size checks clean on 6 full runs plus 3 runs of the entrance screens; one earlier run printed non-clean lines that never recurred (almost certainly a test glitch, not captured). Entrance: 5.1 s normal, about 2 s after a tap. Room draws 30 fps behind an open page, 60 at home.
- **Done this session:** measurements, accessibility re-checks, first-picture preload (kept working through the newest-first sort), 30 fps behind sections, `/lab` removed, per-project share image, Vercel Analytics (page views only), `/creatives` redirect removed, reduced-motion check, notes tidied, entrance tap-to-speed-up.
- **Left on purpose:** ID card PDFs still say "Product Manager | Creative"; no Search Console; Speed Insights off (Hobby plan).
- **Rules to keep:** the Projects page finds the first picture itself (`firstWithImage`), do not hard-code card 1; a new project needs `share.jpg` for its link preview (falls back to the room picture); the production tests run on `npm run build` + `next start` (the `prod` launch config), not the dev server.
- **Possible later:** slim the biggest first-load files (mandala 471 KB, standing sprite 219 KB, 3D library 245 KB) only if first load feels slow on a real phone; a real-phone check of battery over time.
- **Next:** ongoing content (new projects and blogs), per the roadmap.

### 2026-12-02: Case study 2 (SchnellPe UPI analysis)
- Filled the "Next case study" placeholder in `content/projects.ts` (order 2, published): `schnellpe-upi-payment-analysis`. Sources: the PA-UPI project folder (project.md, brief, recommendation, SQL, Excel, Power BI). Banner in `public/case-studies/schnellpe-upi-payment-analysis/banner.webp`.
- Project files: `public/case-studies/schnellpe-upi-payment-analysis/downloads/` (brief, SQL, Excel, Power BI, recommendation, in that order). Shown by the new `downloads` block (`components/sections/ProjectBlocks.tsx`).
- New optional `github` field on a project: renders a GitHub tab with an up-right arrow at the very end of the case study (`GithubTab` in `components/sections/parts.tsx`).
- Not done: no share image (`share`), so link previews use the site picture. Not committed or pushed.

### 2026-12-02: Section zoom brought back into view
- Laavanya: the camera did not seem to zoom to each section's spot. The camera code was unchanged since Phase 5; the move was being hidden or frozen.
- **Causes:** (1) switching sections from the top bar moved the camera behind the page, which stayed up (against VISION 5.4); (2) on a first visit the browser froze mid-zoom while drawing the page for the first time; (3) on phones, About only turned and never zoomed; (4) after a direct visit, the first camera move froze about 1 s while the room prepared parts it had not seen.
- **Fixes:** a tab click fades the page out (0.2 s), the camera moves, the page returns (`TopBar`, `SectionPanel`, `switching` in `store/ui.ts`); the page stays `visibility: hidden` until 0.95 s so it is not drawn mid-move (`.panel-arrive`); the camera closes in a little quicker (3.2 → 4); phone close-ups zoom at least 1.35x (`MIN_ZOOM`, About re-aimed); `Lights.tsx` also prepares the current lighting version in its background passes.
- **Measured** (production build, headless Chrome on this PC's graphics, cold): freeze while the camera moves on a first Projects opening 534 → 72 ms desktop, 657 → 135 ms phone; Contact 303 → 22 ms; direct visit then tab click about 1 s → 0.1 s worst frame. Load-time blocking unchanged (within 3%). Entrance timings and 30 fps behind sections unchanged. 16 tab-switch cases passed (keyboard, Back, quick double clicks, reduced motion, ctrl-click).
- ~~Rule: the section page must not be drawn while the camera is moving.~~ Withdrawn on 12-03, see the next entry.
- **Left as is:** a first visit still pauses about 0.5 s after the camera arrives, before the page fades in; About and Contact: she is still walking when the page arrives; direct links still start already zoomed.
- **Possible later:** on a cold first load, building the room's graphics keeps the browser busy for several seconds in this test (true before this change too).

### 2026-12-03: Section page box put back as it was
- Laavanya: after the 12-02 zoom change the box arrived too late and vanished on every section switch, which broke the flow. It was changed without their OK; restored.
- **As before again:** from home the box fades in at 0.85 s; on section switches (tabs, Back/Forward) it stays in place; camera pace back to 3.2. Files restored: `globals.css`, `SectionPanel.tsx`, `TopBar.tsx`, `RoomLoader.tsx`, `store/ui.ts`, `CameraRig.tsx`, camera pace in `BedCamera.tsx`.
- **Kept from 12-02** (neither touches the box): phone About zooms (1.35x); `Lights.tsx` prepares the room in the background.
- **Known again:** on tab switches the camera moves behind the box (only faintly seen); a first visit freezes mid-zoom (Projects about 0.6 s, Contact 0.3 s) while the browser draws the page.
- **Rule:** do not change how or when the box appears without showing Laavanya first and getting a yes.

### 2026-12-03: Airtel case study update
- Slug changed to `airtel-thanks-app-redesigned-case-study`; the old address redirects (`next.config.ts`).
- Card, company, role, timeline, team and tools updated from `project.md`. Measured 49.81% and the −35% target kept.
- Journey-map placeholder and the GitHub link in Outcome removed. "Project artefacts" is now a row of tabs (`tabs` block), GitHub among them.
- "Project files": Case study first as a featured card, then 1-pager, PRD and teardown, each with its own icon (`downloads` block, `DocIcon`).
- Not done: not committed or pushed.
- 2026-12-03 (later): Airtel page text now follows `project.md` line by line (checked against the live page). Changes: tweet link, video, search-bar gallery and the outcome placeholder removed; gallery labels and captions kept by Laavanya's decision (12-03), though their wording is not in `project.md`; headings match `project.md` (The problem, Proposed Solutions, Solution, PM Takeaways & Learnings, Project Artefacts); artefact tabs use `project.md` labels. Metric tiles keep 49.81% and −35% by decision. Unused Airtel media deleted (video, search screens).
- 2026-12-03 (later 2): **TL;DR is a boxed folder tab** on case-study pages, so it stands out (`BoxedTab` in `components/sections/parts.tsx`). Applies to any section headed "TL;DR".
- 2026-12-03 (UPI): the SchnellPe page text follows `project.md` (checked against the live page), except four sections Laavanya asked to keep in their earlier, more polished wording: My approach, Key findings (with its two tables), Product recommendation and Metrics. Other sections (TL;DR, Context, Problem, Limitations, PM Takeaway & Next Steps) use `project.md` word for word. Self-written phrases removed; card and metric tiles already matched. Not committed or pushed. Decided: no banner captions on either case study.
- 2026-12-03 (later 3): **Resume added to About.** "Download resume" button under the intro (`about.resume` in `content/about.ts`; file `public/laavanya-negi-resume.pdf`). Checked before adding: no phone number, address, DOB or gender in the text or the PDF links. To update it, replace that file and re-check for private details.
- 2026-12-03 (later 4): **About Skills now match the resume** (added Product Analytics, MySQL 8, Power BI and a Languages card; removed User Stories, Prioritisation, Agile Methodologies, Scrum). Swapped in the updated resume PDF ("UPI PSPs"), re-checked for private details. Experience keeps all six roles; the resume lists only Jagran.
- 2026-12-03 (later 5): Agile Methodologies and Scrum are back in About Skills (she holds certificates for them), though the resume PDF does not list them. The site resume must stay the copy without a phone number: Downloads also holds a near-identically named version that has one.

### 2026-12-03: First-visit freeze, graphics warm-up (box unchanged)
- Laavanya approved going live after seeing the test results. The box's look, timing and behaviour are untouched.
- **Cause:** the first time a browser draws the top bar and page box it prepares its drawing programs, which froze the room mid-zoom.
- **Fix:** `components/ui/PaintWarmUp.tsx` (added in `app/layout.tsx`) draws an all but invisible sample of both once, while the room is loading. Only when the entrance plays: not on section links, not with reduced motion. It cannot be clicked, tabbed to or read out.
- **Keep in step:** the sample copies the box classes from `SectionPanel` (including `overflow-y-auto`, without which it helps much less). If the box's styling changes, change the sample too.
- **Measured** (production build, headless Chrome on this PC's graphics, cold, 3 runs): first Projects opening 0.59 → 0.25 s frozen during the camera move and 0.18 → 0 s after on desktop; 0.53 → 0.12 s and 0.16 → 0 s at phone size. Box checks 16/16 on desktop and phone size.
- **Cost:** "knock knock" appears about 0.6 s later on a first load (0.1–1.1 s across cases).
- **Why while loading:** drawing it after the prompt made a quick knock open the door with a stutter.
- **Left as is:** desktop Projects and Contact still pause about 0.25 s during the move. Not checked on a real phone.
- **Noticed, not changed:** the knock button's spoken name does not include its visible words "knock knock" (axe `label-content-name-mismatch`; fixed 2026-12-11, see the end of the log).

### 2026-12-03: Link pictures for every page, and the background-tab gap
- Laavanya approved going live after reviewing it on localhost.
- **Cause of the LinkedIn problem:** the UPI project had no `share` picture, so its link used the home one. Projects, About and Contact did too.
- **Fix:** every page now has its own 1200×630 JPG. UPI: its banner (`share.jpg`). Projects, About, Contact: `public/share/*.jpg`, the room at that section's spot beside the page name, in the home picture's layout (`site.sharePictures`). Airtel and home unchanged.
- **Uniform tags:** all pages except home go through `lib/share.ts`. This also restores site name, type, language and X handle on case studies, which the old code dropped.
- **Cannot be missed again:** a published project without `share` now fails the build (`lib/types.ts`). CLAUDE.md and the project template say so.
- **Background-tab gap (warm-up):** the sample was removed before a background tab ever drew it. Its countdown now starts at the first drawn frame. Background-tab visit, Projects: 599 → 304 ms frozen during the move, 534 → 101 ms after.
- **Checked** on a production build: all 6 pages' tags and pictures, box 16/16 desktop and phone, warm-up safety checks, type check fails when `share` is removed. Build and lint pass.
- **After going live:** LinkedIn keeps old previews; run each link through LinkedIn Post Inspector. Published posts keep their old picture.

### 2026-12-11: Design system synced (DESIGN.md, PORTFOLIO-DS artifact)
- Laavanya's DESIGN.md ("Laavanya Negi DS Lite" v1.0) and the PORTFOLIO-DS artifact were checked: identical. The original moved to `portfolio-assets/design_and_definitions/DESIGN.md`; a copy is `docs/DESIGN.md`.
- Site day colours already matched it. Added the missing tokens (`bg-inverse`, `text-inverse`, `success`, `error`, `radius-sm/md`) in `app/globals.css`; not used yet, and night values still to come from the full DS. The focus ring already matched.
- **Icons:** the DS's eight line icons are `components/ui/Icon.tsx` (1.5px stroke). Download and up-right arrows now use them; the download-card document drawings went from 1.8 to 1.5px stroke.
- **Contact and ID card:** brand logos removed (DS rule). Each contact row is the name plus a mail icon (email) or the up-right arrow; the ID card's Connect link uses the up-right arrow. `react-icons` uninstalled.
- **Decided (Laavanya):** pixel font stays for headings and buttons; page layouts stay as they are. Exceptions listed in CLAUDE.md.
- Live 2026-12-11 (commit b4e42f5). Checked on the live site: accessibility (axe) clean on Contact with the ID card open, About and the Airtel case study, day and night.

### 2026-12-11: Session wrap-up (freeze, link pictures, design system)
- **Live:** first-visit drawing warm-up (`PaintWarmUp`, also for background tabs); every page has its own link picture (LinkedIn confirmed by Laavanya for the UPI link); design system synced (DS icons, no brand logos, `docs/DESIGN.md`).
- **Unchanged on purpose:** the section page box (look, timing, behaviour); pixel headings; night mode; room layout.
- **Known, left as is:** desktop Projects and Contact still pause about 0.25 s during the first camera move; the knock button's spoken name does not contain its visible words "knock knock" (axe `label-content-name-mismatch`; fixed later the same day, below).
- **Not verified:** a real phone. All timings come from headless Chrome on this laptop's graphics.
- **Next:** ongoing content (projects, blogs), per the roadmap.
- 2026-12-11 (later): **knock button's spoken name fixed.** It now starts with its visible words: "knock knock: knock on the door to come in" (while loading: "knock knock: the room is loading"), so voice control ("click knock knock") reaches it. Wording in `content/intro.ts` (`knockLabel`, `knockLabelLoading`). Nothing visible changed. Accessibility check (axe) on the knock screen: clean, day and night, desktop and phone size (the old `label-content-name-mismatch` is gone); knocking still opens the door.
- 2026-12-12: **Medium posts are kept for good.** Medium's feed only carries the latest 10, so a daily GitHub job (`.github/workflows/medium.yml`, `scripts/sync-medium.mjs`) saves every post to `content/medium-archive.json`; the site shows the saved posts plus the live feed (new posts still appear within about an hour) and shows the saved ones if Medium is down (replaces the hand-written fallback). The job makes an empty commit after 50 quiet days so GitHub does not switch its schedule off. To remove a post: delete it on Medium and remove its entry from the archive. Tested locally: merging, a Medium outage, the commit step, build and lint. **Verified live:** the first GitHub run read the feed, added the Myntra post in its own commit, Vercel published that commit, and the Projects page shows all 3 posts.

### 2026-12-12: Session wrap-up (knock button, Medium archive)
- **Live:** the knock button's spoken name; all Medium posts kept for good through a daily GitHub job (details in the two entries above).
- **Working on this repo now:** the job commits to `main` by itself, so `git pull` first.
- **Not verified:** the job's daily timer has not fired yet (its first run was started by the push). If GitHub emails that "Save Medium posts" failed, check that run's log. Still no test on a real phone.
- **Next:** ongoing content (projects, blogs), per the roadmap. New Medium posts need no work.

### 2026-12-14/15: Rebrand, Stage 1 (Product Marketing & Growth)
- Plan and checklist: `docs/REBRAND.md` (Laavanya's file; read it first in rebrand sessions).
- **Tagline** is "Product Marketing & Growth" everywhere (site title, `jobTitle`, descriptions, share alt texts, hidden home heading, home name box, ID card). Laavanya dropped "| Creative" on 12-14.
- **Placeholders (rule changed):** desk animation plus one "Under construction" tag (`site.placeholderTag`), no sentence; "Fresh pixels loading…" removed. CLAUDE.md updated.
- **Projects:** sections are Case Studies, Campaigns & Artefacts, Blogs. Airtel: role "Associate Product Manager (Simulated)", team "Solo simulated project…", 49.81% labelled "prototype test, 8 users".
- **About:** intro moved to `content/about.ts` (`about.intro`), Version C chosen by Laavanya; each role cut to 1–2 marketing and growth bullets (India Today work was for Cosmopolitan India); Skills marketing first (Product Marketing, Growth, Brand, Analytics, Design, AI & Tools, then Product, Languages), skills confirmed by her; Google Digital Marketing certificate first. No headline number tiles (her call).
- **Link pictures** redrawn: home and the Projects/About/Contact pictures keep the same room shots, with the dark left panel rebuilt (headless Chrome, site fonts). Old copies only in that session's scratchpad. Case-study pictures unchanged (Airtel's banner says "Product Management | UX Case Study" on purpose).
- **Notes:** CLAUDE.md (positioning paragraph), VISION.md, content templates, DESIGN.md "purpose" line in the repo, the assets folder and the PORTFOLIO-DS artifact. The claude.ai Project copy is Laavanya's to update.
- **Checked:** build and lint pass; preview at desktop and phone size; no private details; built pages contain "Product Manager" only in the Airtel role. Not checked: a real phone.
- **ID card PDFs:** Laavanya supplied new day and night PDFs saying "Product Marketing & Growth" (same layout, same email and Carrd links; checked: no phone, birth date or address). They replace `public/id-card-light.pdf` and `public/id-card-dark.pdf`.
- **Still says Product Manager (on purpose):** the Airtel role and the product case-study PDFs.
- **Live** 2026-12-15. Laavanya to do: LinkedIn Post Inspector for each link, LinkedIn headline to match, real-phone check, claude.ai Project DESIGN.md copy. Next: Stage 2 (Airtel quality fixes).
- **Stage 2, Airtel fixes** (15 Dec, approved by Laavanya): metric label now "Reduction in mean recharge time, redesigned prototype vs the live app (8 users)"; Outcome gains the usability-test paragraph; Learnings next step is funnel tracking instead of prototype testing; payment caption "Payment step, with the progress bar." Same text added to `project.md` in portfolio-assets (Outcome, Learnings). 267 s is the live app's mean (checked: 267 to 134 s = 49.81%), so "median" became "mean" on the page and in project.md.
- **Stage 2 vetting** (15 Dec): Airtel target box swapped for "134 seconds" (prototype mean); UPI role "(Simulated)" and reversal guardrail 1.23%; "PM Takeaway(s)" headings renamed "Key Takeaways & …" in both pages and project.md files. PDF issues for Laavanya are listed in `docs/REBRAND.md` (log, 15 Dec vetting).

### 2026-12-18: Rebrand, Stage 3 (About streamlined)
- `content/about.ts`: Jagran training line; Education is the German diploma (St. Stephen's, expected April 2027) and the BA; new `activities` (Awards & activities: McKinsey Forward Fellow 2026, Social Room, AdMad, Saptrang, Girl Up Summit, Oghma), `volunteering` and `badges`. Certificates show the issuing year only; the three journalism courses are one entry.
- `lib/types.ts`: `About` gains `volunteering` and `badges`. About page: "Volunteering (n)" is a closed `<details>` toggle (keyboard reachable); "Certifications & badges" has two sub-lists.
- CLAUDE.md: never mention her *future* MBA plans; past items like the Masters' Union case competition are fine.
- Checked: build and lint pass; localhost About page and toggle. Live 2026-12-18.

### 2026-12-19: Corrected PDFs and participant split
- Airtel usability test: **8 users = 3 students, 3 working mothers, 2 senior citizens** (Laavanya's final numbers). Added to the Airtel page and project.md; the new case-study PDF and the Canva deck say the same.
- UPI Product Recommendation PDF replaced with Laavanya's corrected copy (retry recovery rate is divided by eligible retries).
- Both GitHub case-study repos updated: new PDFs, READMEs matched to the site, portfolio links added.
- Laavanya's calls: the Medium title and the Airtel 1-Pager stay as they are; Stage 4 is on hold until she starts it.
- Later the same day: final resume published (`public/laavanya-negi-resume.pdf`, no phone or address), newer UPI recommendation PDF, Airtel card outcome now gives the 49.81% result, Notion PRD says "mean".
- Evening: new Airtel PRD and Teardown PDFs (mean; North Star "increase" completions, not "curb") and the final UPI recommendation PDF. Notion PRD North Star corrected the same way. PRD, Teardown and Notion now say "reduced by 35%".
