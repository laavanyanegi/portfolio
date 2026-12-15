---
name: Laavanya Negi DS Lite
version: 1.0
updated: 2026-12-11
theme: light
owner: Laavanya Negi
purpose: Design reference for Laavanya Negi's product marketing and growth portfolio website
source: Laavanya Negi DS Lite design system board
tokens:
  color:
    # primitives
    coffee-100: "#F6EEE4"
    coffee-300: "#D6BC9C"
    coffee-500: "#8F6A43"
    coffee-700: "#523718"
    coffee-900: "#301800"   # brand: Dark coffee
    ivory-100: "#FFFAEC"    # brand: Ivory mist
    ivory-200: "#FAF2DC"
    ivory-300: "#F2E6C8"
    royal-100: "#E8EBFC"
    royal-300: "#9AA6F0"
    royal-700: "#0018A8"    # brand: Vivid royal
    slate-200: "#E2E8F0"
    slate-500: "#64748B"
    slate-600: "#475569"
    slate-700: "#334155"
    green-700: "#17602F"
    red-700: "#A3170C"
    # semantic roles (use these in designs and code)
    bg-canvas: "#FFFAEC"
    bg-surface: "#FFFFFF"
    bg-subtle: "#FAF2DC"
    bg-inverse: "#301800"
    text-primary: "#301800"
    text-body: "#334155"
    text-muted: "#475569"
    text-inverse: "#FFFAEC"
    text-link: "#0018A8"
    border-subtle: "#E2E8F0"
    border-strong: "#64748B"
    action-primary: "#301800"
    action-primary-hover: "#523718"
    on-action-primary: "#FFFAEC"
    focus: "#0018A8"
    success: "#17602F"
    error: "#A3170C"
  font-family:
    serif: '"Fraunces", "Iowan Old Style", Georgia, serif'
    sans: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    mono: '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace'
  typography:
    h1:       { family: serif, size: 56px, line: 60px, weight: 400, tracking: -0.02em, mobile-size: 40px, mobile-line: 44px }
    h2:       { family: serif, size: 40px, line: 48px, weight: 400, tracking: -0.015em, mobile-size: 30px, mobile-line: 38px }
    h3:       { family: serif, size: 30px, line: 38px, weight: 500, tracking: -0.01em, mobile-size: 24px, mobile-line: 32px }
    body-lg:  { family: sans, size: 19px, line: 32px, weight: 400 }
    body:     { family: sans, size: 16px, line: 26px, weight: 400 }
    label:    { family: sans, size: 14px, line: 20px, weight: 500 }
    caption:  { family: sans, size: 12px, line: 16px, weight: 500, tracking: 0.01em }
    overline: { family: mono, size: 12px, line: 16px, weight: 500, tracking: 0.12em, transform: uppercase }
    meta:     { family: mono, size: 13px, line: 20px, weight: 400, tracking: 0.02em }
  spacing:
    space-1: 4px
    space-2: 8px
    space-4: 16px
    space-5: 24px
    space-6: 32px
    space-8: 64px
    space-9: 96px
  radius:
    radius-none: 0px
    radius-sm: 4px
    radius-md: 6px
    radius-full: 9999px
  shadow:
    elevation-1: "0 1px 2px #3018000F, 0 1px 1px #3018000A"
    focus-ring: "0 0 0 2px #FFFAEC, 0 0 0 4px #0018A8"
  border-width:
    hairline: 1px
    thick: 2px
  layout:
    columns: 12
    max-width: 1200px
    reading-width: 680px
    breakpoints: { sm: 0, md: 768px, lg: 1024px, xl: 1280px }
---

# DESIGN.md — Laavanya Negi DS Lite

This is the design reference for Laavanya Negi's product marketing and growth portfolio. Follow it exactly when you design or build any page, component or asset for the site. If a request needs something this file doesn't define, use the closest existing token and say so. Don't invent new colours, fonts, sizes or shadows.

---

## 1. Brand and feel

The feel is **warm, editorial and precise**, like a well-set design publication. The ivory canvas feels calm, coffee carries authority, one vivid royal accent signals "you can act here", and a quiet monospace layer labels the details of the work.

**Principles**

1. **The work is the hero.** Case studies, images and outcomes lead. The interface stays neutral: `bg-canvas`, `text-body`, hairline `border-subtle`.
2. **One accent, one meaning.** Royal (`text-link`, `focus`) means *clickable* or *focused*, and nothing else. Never use it for decoration, headings or large fills.
3. **Hairlines before shadows.** Separate things with spacing and 1px borders. `elevation-1` is the only shadow on the site.
4. **Accessible by default.** Text meets WCAG AA (4.5:1) on every background it's allowed on. Focus is always visible. Status is never shown by colour alone.
5. **Show the thinking.** The mono layer (`overline`, `meta`) makes process scannable: role, timeline, method, figure numbers.

**Never:** gradients, glassmorphism, emoji, illustrations of people, pill-shaped buttons, drop shadows on resting cards, a royal background behind body text, or any colour outside this file.

---

## 2. Colour

### Brand anchors

| Name | Token | Hex | Role |
| --- | --- | --- | --- |
| Dark coffee | `coffee-900` | #301800 | Headings, primary button, footer band |
| Ivory mist | `ivory-100` | #FFFAEC | Page canvas; text on dark bands |
| Vivid royal | `royal-700` | #0018A8 | Links and focus only |

### Primitive palette

| Family | Steps |
| --- | --- |
| Coffee | 100 #F6EEE4 · 300 #D6BC9C · 500 #8F6A43 · 700 #523718 · **900 #301800** |
| Ivory | **100 #FFFAEC** · 200 #FAF2DC · 300 #F2E6C8 |
| Royal | 100 #E8EBFC · 300 #9AA6F0 · **700 #0018A8** |
| Slate | 200 #E2E8F0 · 500 #64748B · 600 #475569 · 700 #334155 |
| Status | green-700 #17602F · red-700 #A3170C |

Primitives are for illustration, charts and image backdrops. Interfaces use the **semantic roles** below.

### Semantic roles

| Job | Token | Value | Allowed on |
| --- | --- | --- | --- |
| Page background | `bg-canvas` | #FFFAEC | — |
| Cards, inputs | `bg-surface` | #FFFFFF | canvas |
| Quiet blocks, code, hover fills | `bg-subtle` | #FAF2DC | canvas |
| Footer, hero band, tooltip | `bg-inverse` | #301800 | — |
| Headings, labels | `text-primary` | #301800 | canvas, surface, subtle (≥ 15:1) |
| Body copy | `text-body` | #334155 | canvas, surface, subtle (≥ 9.2:1) |
| Captions, hints, metadata | `text-muted` | #475569 | canvas, surface, subtle (≥ 6.7:1) |
| Text on dark bands | `text-inverse` | #FFFAEC | bg-inverse (16:1) |
| Links | `text-link` | #0018A8 | canvas, surface, subtle (≥ 11:1) |
| Dividers (decorative) | `border-subtle` | #E2E8F0 | — |
| Input and outline borders | `border-strong` | #64748B | ≥ 3:1 on canvas and surface |
| Primary button fill | `action-primary` | #301800 | — |
| Primary button hover | `action-primary-hover` | #523718 | — |
| Label on primary fill | `on-action-primary` | #FFFAEC | both fills (≥ 10:1) |
| Focus ring | `focus` | #0018A8 | ≥ 3:1 on every surface |
| Success | `success` | #17602F | canvas, surface (≥ 7.3:1) |
| Error | `error` | #A3170C | canvas, surface (≥ 7.5:1) |

**Colour rules**

- Use one `action-primary` button per view. Every other action is an outline button or a link.
- Success and error have similar lightness, so always pair them with a word and a glyph (✓ / ×).
- Text on a coffee band is `text-inverse`, never pure white.
- Charts reuse coffee → royal → slate primitives, in that order.

---

## 3. Typography

Three families, each with one job. Load them from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

| Family | Role |
| --- | --- |
| **Fraunces** (serif, variable optical size) | Display: `h1`–`h3` only. The editorial voice. |
| **Inter** (sans) | Everything readable: lead, body, labels, captions, buttons, nav |
| **IBM Plex Mono** | The technical layer: eyebrows, metadata. Never paragraphs. |

### Type scale

| Style | Family | Size / line (desktop) | Mobile (< 768px) | Weight | Tracking | Colour | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `h1` | Fraunces | 56 / 60 | 40 / 44 | 400 | −0.02em | text-primary | Page or case-study title, one per page |
| `h2` | Fraunces | 40 / 48 | 30 / 38 | 400 | −0.015em | text-primary | Case-study chapters |
| `h3` | Fraunces | 30 / 38 | 24 / 32 | 500 | −0.01em | text-primary | Sub-sections, project-card titles |
| `body-lg` | Inter | 19 / 32 | 17 / 28 | 400 | 0 | text-body | Lead paragraph under h1/h2 |
| `body` | Inter | 16 / 26 | same | 400 | 0 | text-body | Reading text, max 680px wide |
| `label` | Inter | 14 / 20 | same | 500 | 0 | text-primary | Buttons, nav, form labels |
| `caption` | Inter | 12 / 16 | same | 500 | +0.01em | text-muted | Image captions, helper text |
| `overline` | Plex Mono | 12 / 16, UPPERCASE | same | 500 | +0.12em | text-muted | Eyebrows: `CASE STUDY · 2026` |
| `meta` | Plex Mono | 13 / 20 | same | 400 | +0.02em | text-muted | `Role: Lead designer · 2025–26 · 14 weeks` |

**Type rules:** one `h1` per page, no skipped heading levels. Fraunces is never used for UI. Mono strings stay under 40 characters. Use sentence case everywhere except `overline`.

### Specimen: case-study header

```
CASE STUDY · 2026                                     overline · text-muted
Designing calm tools for busy clinicians              h1 · text-primary
I led design for a scheduling tool used by 4,000      body-lg · text-body
nurses across 12 hospitals.
Role: Lead designer · 2025–26 · 14 weeks              meta · text-muted
```

---

## 4. Writing and voice

- **First person, active voice:** "I led research with 18 nurses". Say "we" only for team work, and credit collaborators by role.
- **Lead with the outcome:** "Cut booking time by 32%" beats "Booking flow redesign".
- **Headings** are in sentence case, 8 words or fewer, with no full stop.
- **Paragraphs** are 3 sentences or fewer, one idea each. Use numerals for numbers ("4 rounds", "32%").
- **Buttons** are a verb plus a noun: "View case study", "Download résumé", "Send message". Never "Click here" or "Submit".
- **Links** describe their destination: "Read the full research report".
- **Errors** say what happened and how to fix it: "Enter an email like name@example.com".
- **Mono metadata** uses ` · ` separators.
- **Case-study structure:** Context → Problem → Process → Outcome → Reflection.
- **Never:** emoji, exclamation marks, "passionate", "pixel-perfect", "rockstar", "ninja".

---

## 5. Foundations

### Spacing (4px base)

| Token | Value | Use |
| --- | --- | --- |
| `space-1` | 4px | Icon-to-label gap (tight), badge vertical padding |
| `space-2` | 8px | Label to input, icon to text, between stacked meta lines |
| `space-4` | 16px | Between form fields, small-button padding, card inner gaps |
| `space-5` | 24px | Button padding, card padding, mobile gutter and margin |
| `space-6` | 32px | Desktop gutter, heading to body, between buttons and blocks |
| `space-8` | 64px | Between page sections (mobile) |
| `space-9` | 96px | Between page sections (desktop), hero padding |

Only use these values. Round to the nearest step: 20px becomes 24px, 12px becomes 16px. **Proximity:** related items sit closer than unrelated ones (label → input `space-2`, field → field `space-4`, group → group `space-6`).

### Corners

| Token | Value | Use |
| --- | --- | --- |
| `radius-none` | 0 | Images, full-bleed bands, tables |
| `radius-sm` | 4px | Buttons, inputs, badges |
| `radius-md` | 6px | Cards, menus, project thumbnails |
| `radius-full` | 9999px | Avatar and status dots only |

Corners are crisp and editorial, and controls are never pill-shaped. An image inside a card's padding uses `radius-none`.

### Elevation and focus

| Token | Value | Use |
| --- | --- | --- |
| `elevation-1` | `0 1px 2px #3018000F, 0 1px 1px #3018000A` | Hovered project card; sticky header after scroll. The only shadow. |
| `focus-ring` | `0 0 0 2px #FFFAEC, 0 0 0 4px #0018A8` | Every link, button, input and card link on `:focus-visible` |

Resting cards are flat with a 1px `border-subtle`. If it doesn't float, it has no shadow.

### Borders

Use a 1px hairline by default (dividers `border-subtle`, inputs `border-strong`). Use 2px only for the active nav underline.

### Layout grid

| Breakpoint | Min width | Columns | Gutter | Side margin |
| --- | --- | --- | --- | --- |
| sm | 0 | 4 | 24px | 24px |
| md | 768px | 8 | 24px | 32px |
| lg | 1024px | 12 | 32px | 48px |
| xl | 1280px | 12 | 32px | auto (1200px max content) |

Reading columns (case-study body) are capped at 680px. Images may break out to the full 1200px.

### Motion

Use 150ms ease-out for colour and border changes, and 200ms for the card hover lift. Never animate layout. Under `prefers-reduced-motion`, remove the lift.

---

## 6. Iconography

There are eight original line icons, drawn for this system: a 24px grid, 1.5px stroke, round caps and joins, no fills, drawn in `coffee-900`. Recolour by using `stroke="currentColor"` when inlined, for example ivory on `bg-inverse`.

| Icon | Use |
| --- | --- |
| `arrow-right` | "View case study", next project |
| `arrow-left` | Back to work, previous project |
| `arrow-up-right` | Any link that leaves the site (LinkedIn, live product) |
| `menu` / `close` | Mobile navigation toggle |
| `mail` | Contact link, email address |
| `download` | Download résumé |
| `file-text` | Case-study PDF, résumé preview |

**SVG source** (`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`):

| Icon | Paths |
| --- | --- |
| arrow-right | `<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>` |
| arrow-left | `<path d="M20 12H4"/><path d="M10 6l-6 6 6 6"/>` |
| arrow-up-right | `<path d="M7 17L17 7"/><path d="M8 7h9v9"/>` |
| menu | `<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>` |
| close | `<path d="M6 6l12 12"/><path d="M18 6L6 18"/>` |
| mail | `<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>` |
| download | `<path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/><path d="M5 19.5h14"/>` |
| file-text | `<path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5z"/><path d="M14 3v4.5h4.5"/><path d="M9 12.5h6"/><path d="M9 16h6"/>` |

**Rules:** 20px next to text (gap `space-2`), 24px standalone. Every icon sits beside a word or has an `aria-label`. No brand logos: social links use the platform name in text plus `arrow-up-right`.

---

## 7. Core components

Every interactive element follows one state model:

| State | Signal |
| --- | --- |
| Default | Base fill and border |
| Hover | Fill or border steps one shade; pointer cursor |
| Focus (keyboard) | `focus-ring` |
| Pressed | One shade deeper than hover |
| Disabled | Fill `slate-200`, label `slate-500`, `not-allowed` cursor, no hover. Use rarely. |
| Error (inputs) | Border and message turn `error`, message starts with × |

**Button**

| Variant | Spec |
| --- | --- |
| Primary | Height 40px (sm 32 · lg 48), padding 0 `space-5`, `radius-sm`, fill `action-primary`, label `on-action-primary` in `label` style (15px), hover `action-primary-hover` |
| Secondary (outline) | Same size, transparent fill, 1px `text-primary` border, label `text-primary`, hover fill `ivory-300` |
| With icon | 16px icon, `space-2` from label; `arrow-right` trailing for "View case study" |

One primary per view, first in its group, with `space-4` between buttons. Buttons that navigate are `<a>`; actions are `<button>`.

**Text field**

The label sits above in `label` style with a `space-2` gap. The input is 40px tall, `bg-surface`, 1px `border-strong`, `radius-sm`, padding 0 12px, with text in `body` `text-primary` and placeholder in `text-muted`. Hover border: `text-body`. Focus border: `focus` + `focus-ring`. The hint or error sits below in `caption` (error in `error`, with ×). The default width is 320px. Never use a placeholder as the label.

**Badge (static)**

22px tall, padding 0 `space-2`, `radius-sm`, Plex Mono 11px / 500 / +0.06em / uppercase, 1px border. Neutral: `bg-subtle` + `text-primary` + `border-subtle`. Success: `bg-surface` + `success` text, border and ✓. Error: same pattern with `error` and ×. Info or "New": `royal-100` fill + `text-link` text and border. Badges have no hover or focus state and are not clickable. Use 3 or fewer per card.

**Nav item**

An `<a>` link with an optional mono index ("01") in `text-muted`, a label in `label` style, `text-body`, and a minimum height of 44px. Hover: `text-primary` with a 1px `border-strong` underline. Active (`aria-current="page"`): `text-primary` with a 2px `text-link` underline, and the index turns royal. Items are `space-6` apart, 5 or fewer, labelled with single nouns (Work · About · Writing · Contact). Below 768px, collapse into a `menu` button.

**Project card**

`bg-surface`, 1px `border-subtle`, `radius-md`, `space-5` padding. The image sits at the top with `radius-none` and a 4:3 or 16:10 ratio. Below it, in order: `meta` (role · year), `h3` title, one line of `body`, up to 3 badges, then a trailing "View case study" link with `arrow-right`. Hover: `elevation-1` and the title underlines. The whole card is one link with `focus-ring`.

---

## 8. Page recipes

**Header:** sticky, `bg-canvas`, 1px `border-subtle` bottom. Name in Fraunces 20px on the left, nav on the right. Adds `elevation-1` once scrolled.

**Hero:** `overline` → `h1` (an outcome-led statement) → `body-lg` (max 680px) → a primary button ("View my work") plus a text link ("Download résumé" with `download`). Padding is `space-9` top and bottom on desktop and `space-8` on mobile.

**Work grid:** 2 columns on desktop and 1 on mobile, with a `space-6` gap, made of project cards. The section opens with an `overline` and an `h2`.

**Case-study page:** `overline` + `h1` + `body-lg` + `meta` row → a full-width hero image with a `caption` → chapters as `h2` (Context, Problem, Process, Outcome, Reflection). Body text sits in a 680px column. Images can break out to 1200px, and each has a `caption` ("Fig. 3 — …"). Finish with a next or previous project link (`arrow-right` / `arrow-left`).

**About:** an avatar (`radius-full`) beside a `body-lg` intro, then experience as `h3` + `meta` + `body`.

**Contact:** an `h2`, one line of `body`, then a form of text fields (Name, Email address, Message) with one primary "Send message" button. A success state shows `success` text with ✓ "Message sent — I'll reply within 2 days."

**Footer:** a `bg-inverse` band with `text-inverse`. Social links are text plus `arrow-up-right`, with a `caption` copyright line. Padding is `space-8`.

---

## 9. Accessibility

- Text contrast is ≥ 4.5:1 on its allowed backgrounds (see §2). UI borders, icons and focus are ≥ 3:1.
- `focus-ring` shows on every interactive element via `:focus-visible`. Never use `outline: none` without it.
- Controls are at least 40px tall, with a 44px touch target on mobile.
- Status always carries a word and a glyph, never colour alone.
- Images have meaningful alt text, and decorative ones use `alt=""`.
- Respect `prefers-reduced-motion`.

---

## 10. CSS variables (drop-in)

```css
:root {
  --coffee-100:#f6eee4; --coffee-300:#d6bc9c; --coffee-500:#8f6a43; --coffee-700:#523718; --coffee-900:#301800;
  --ivory-100:#fffaec; --ivory-200:#faf2dc; --ivory-300:#f2e6c8;
  --royal-100:#e8ebfc; --royal-300:#9aa6f0; --royal-700:#0018a8;
  --slate-200:#e2e8f0; --slate-500:#64748b; --slate-600:#475569; --slate-700:#334155;
  --green-700:#17602f; --red-700:#a3170c;

  --bg-canvas:var(--ivory-100); --bg-surface:#ffffff; --bg-subtle:var(--ivory-200); --bg-inverse:var(--coffee-900);
  --text-primary:var(--coffee-900); --text-body:var(--slate-700); --text-muted:var(--slate-600);
  --text-inverse:var(--ivory-100); --text-link:var(--royal-700);
  --border-subtle:var(--slate-200); --border-strong:var(--slate-500);
  --action-primary:var(--coffee-900); --action-primary-hover:var(--coffee-700); --on-action-primary:var(--ivory-100);
  --focus:var(--royal-700); --success:var(--green-700); --error:var(--red-700);

  --font-serif:"Fraunces","Iowan Old Style",Georgia,serif;
  --font-sans:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;
  --font-mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;

  --space-1:4px; --space-2:8px; --space-4:16px; --space-5:24px; --space-6:32px; --space-8:64px; --space-9:96px;
  --radius-none:0; --radius-sm:4px; --radius-md:6px; --radius-full:9999px;
  --elevation-1:0 1px 2px #3018000f, 0 1px 1px #3018000a;
  --focus-ring:0 0 0 2px #fffaec, 0 0 0 4px #0018a8;
}
```

---

## 11. Checklist before shipping a page

- [ ] Only tokens from this file are used: no new colours, sizes, radii or shadows
- [ ] One `h1`, no skipped heading levels, sentence case
- [ ] One primary button in view
- [ ] Royal used only for links and focus
- [ ] Spacing on the scale; reading text ≤ 680px wide
- [ ] Every image has a caption or alt text, and every icon has a word or `aria-label`
- [ ] Focus ring visible when tabbing through the page
- [ ] Copy is first person and outcome-first, with no emoji or exclamation marks
