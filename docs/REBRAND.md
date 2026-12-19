# Portfolio rebrand: progress and to-dos

Last updated: Sun 13 Dec 2026 · Target: **rebrand done and vetted by Mon 14 Dec 2026**

## Order of work
1. Rebrand
2. Quality check of the existing projects
3. Finish off assets
4. Upload marketing case studies

## How to use this file (for Claude Code)
- Save it as `docs/REBRAND.md` in the portfolio repo and read it at the start of the session.
- Run `git pull` first. Ask before building. Explain choices in plain language.
- Tick items as they are done and add a line to the log at the bottom.
- Preview locally, run `npm run build` and `npm run lint`, and push only after Laavanya approves (a push to `main` goes live).
- Do not add new cards or entries to any section, including placeholders.
- Do not give resume feedback. Laavanya will ask for it after the first marketing case study is live.

## Positioning
- **Core identity:** Marketing Strategy (the overarching discipline), with three branches:
  - **Product Marketing:** customer insights, positioning, product value
  - **Growth:** acquisition, analytics, experimentation
  - **Brand:** identity, messaging, storytelling
- **Tagline (confirmed):** `Product Marketing & Growth`, to serve both PMM and the later PM move. ("| Creative" dropped 14 Dec; the ID card is one line again.)
- **Placeholders (14 Dec):** desk animation plus an "Under construction" tag only, no sentence.
- **Path:** Marketing → Growth → PMM + Brand roles, then MBA, then Product Management.
- **First roles:** Marketing Associate, or any role bridging content to marketing.
- **Industries:** B2B, Big Tech and tech startups first; D2C second; fintech welcome.
- **On the site:** light PM mention only ("interest in how products grow"). No MBA mention. No availability, relocation or work-mode details (LinkedIn only).
- Product case studies stay, to show technical and analytical strength.
- **Reference resume** (received 13 Dec, not for upload): keep site wording, titles and company names consistent with it.

## Do not change
- UI, design system, website architecture, entrance and room.
- Case study content and order, apart from the two Airtel edits in Stage 1.

## Stage 1: rebrand (by Monday)

### Positioning text
- [x] `content/site.ts`: title, jobTitle, tagline, description, share picture alt text, page descriptions
- [x] `app/page.tsx`: hidden heading and intro (hardcoded "Product Manager")
- [x] `app/opengraph-image.alt.txt`

### Images and ID card layout
- [x] Redraw `app/opengraph-image.jpg` and `public/share/{projects,about,contact}.jpg` (role is baked into the picture)
- [x] Check both case study `share.jpg` files for old role text
- [x] ID card: title over two lines (`components/ui/IdCardOverlay.tsx` keeps it on one line today)

### About page
- [x] Short intro built on Marketing Strategy and its three branches, product as a closing strength (text is in `app/(sections)/about/page.tsx`; move it to `content/`)
- [x] Keep all six roles, shorten each to 1–2 bullets
- [x] ~~Two headline numbers near the top~~ (dropped by Laavanya 15 Dec; the numbers stay in the bullets), reusing the existing metric tile style: **16M+ page views in 2 months**, **690K → 1M YouTube views in 60 days** (cleared to publish)
- [x] Jagran: 16M+ page views in two months (Apr–May 2025), own editorial strategy and content
- [x] Jagran: average scroll depth time from 4 to 12 seconds (monthly metric, raised over 6 months through content strategy)
- [x] HT Media / Fever FM: title stays **Content Intern**; handled the producer's work end to end; organic YouTube views up 45%, 690K → 1M in 60 days
- [x] Skills, in order: Product marketing, Growth, Brand, Analytics, Creative and design, AI and tools
- [x] Certificates: Google Digital Marketing first

### Projects page
- [x] Sections in order: **Case Studies**, **Campaigns & Artefacts**, **Blogs**
- [x] Rename the existing middle placeholder: "Campaigns & artefacts under construction."
- [x] Update the Projects page description to match

### Airtel (only these two edits for now)
- [x] `content/projects.ts`: add "prototype test" beside 49.81% wherever it appears, e.g. "Reduction in mean recharge time-on-task (prototype test, 8 users)"
- [x] `content/projects.ts`: role **Associate Product Manager (Simulated)**; team line starts "Solo simulated project"

### Project notes (so later sessions don't revert to PM)
- [x] `CLAUDE.md` and `docs/VISION.md`: audience and positioning
- [x] `docs/DESIGN.md` "purpose" line, and its other copies (assets folder, PORTFOLIO-DS artifact, claude.ai Project)

### Check before going live
- [x] Search the whole repo for "Product Manager"; keep only deliberate uses
- [x] No phone number, address, date of birth or gender published
- [x] Day and night, desktop and a real phone (Laavanya, 18 Dec)
- [x] After going live, refresh link previews with LinkedIn Post Inspector
- [x] LinkedIn headline and site say the same thing

## Stage 2: quality check of existing projects
**When Stage 1 is finished, remind Laavanya, starting with Airtel.**
- [x] **Airtel fixes, done together.** (15 Dec: wording approved by Laavanya; page and project.md updated)
  - The 49.81% compares a prototype with the live app, which had loading and freezing problems. Make that clear.
  - The learnings section still lists prototype testing as a next step. Correct it.
  - The galleries show one screen fewer after the redesign. Do not claim more than that.
- [x] Vet both product case studies. (15 Dec: page fixes applied; PDF fixes are Laavanya's, listed in the log)

## Stage 3: finish off assets
- [x] New ID card PDFs, day and night (**from Laavanya**, swapped in 15 Dec)
- [x] Update the Carrd page (**Laavanya**, done 18 Dec)
- [x] Upload the final resume (**from Laavanya**, no phone number; 19 Dec)
- [x] Streamline the About section. (18 Dec, live)

## Stage 4: marketing case studies
- [ ] B2B SaaS Growth & Performance Marketing Strategy
- [ ] Consumer Technology Brand Positioning & Integrated Marketing Strategy
- [ ] Add deliverables as they are built, including campaign work and product artefacts.
- [ ] After the first one is live, Laavanya reworks her resume and asks for feedback.
- Ongoing: marketing and product posts on Medium (they appear on the site automatically).

## Log
- 12 Dec 2026: Positioning discussed and this plan written. No site changes yet.
- 13 Dec 2026: Positioning, order of work and open questions settled. No site changes yet.
- 14 Dec 2026: Stage 1 simple swaps done locally (tagline, titles, descriptions, ID card two lines, home name box splits on phones, Projects section names, two Airtel edits). Build and lint pass. Not committed or pushed. Next: About drafts, then pictures.
- 15 Dec 2026: About done (Version C intro in `content/about.ts`, 1–2 marketing bullets per role, India Today = Cosmopolitan India, marketing-first Skills without Competitive Analysis, Google certificate first). Four link pictures redrawn. CLAUDE.md, VISION.md, templates and all DESIGN.md copies updated (claude.ai Project copy is Laavanya's). Only deliberate "Product Manager" left on the site: the Airtel role and the product case-study PDFs. The ID card PDFs still say "Product Manager | Creative" (Stage 3). Committed, not pushed.
- 15 Dec 2026 (later): Laavanya's new ID card PDFs ("Product Marketing & Growth", day and night) swapped in after a privacy check. Stage 1 pushed live. Next: Stage 2.
- 15 Dec 2026 (Stage 2): Airtel fixes applied. 49.81% labelled as prototype vs live app, with an Outcome paragraph (267s to 134s, live app's loading and freezing named as part of the gap). Learnings no longer list prototype testing as a next step. One caption toned down (redesign reaches processing in 5 screens vs 6; no larger claim). 267 s confirmed as the live app's mean (267 to 134 s = 49.81%); "median" corrected to "mean". Outcome line uses Laavanya's wording, with the loading and freezing caveat kept.
- 15 Dec 2026 (vetting): Airtel −35% target box replaced by "134 seconds: mean recharge time in the redesigned prototype"; last "median" in Outcome now "mean". UPI role "Product Analyst (Simulated)"; reversal-rate guardrail shows 1.23%. "PM Takeaway(s)" headings now "Key Takeaways & …" on both (and in both project.md). UPI timeline left as "2 weeks" until Laavanya gives a month. Laavanya's PDF fixes: Airtel case study p.13 says eight participants but lists 3+4+3=10; UPI recommendation PDF overclaims idempotency, divides by "eligible first-attempt failures" (should be all eligible retries), writes 2.30% for 2.30 pp, and has the phrase "seeking further probe thence improvement"; Airtel 1-Pager says "college scholar" and may lack ₹ before 50-100.
- 18 Dec 2026 (Stage 3, About): LinkedIn used only for accomplishments and credentials. Jagran gains a training line (12+ authors, feedback into CMS usability). Education: German Language & Linguistics: Diploma (St. Stephen's, to April 2027) and the BA; school entry removed. New "Awards & activities": McKinsey Forward Fellow 2026, The Social Room finalist, AdMad runner-up, Saptrang documentary (editor, film creatives), Girl Up Summit partnerships, Oghma staff writer. Volunteering (3) behind a closed toggle. "Certifications & badges": Google, IBM UI/UX (2026), Journalism (3 courses) grouped; Claude Code 101 badge. Issuing year only, no credential links. Skills add Ahrefs, SEMrush, Google Search Console, CoreAxis. CLAUDE.md: the MBA rule covers only her future MBA plans. Pushed live.
- 19 Dec 2026: Laavanya's corrected Airtel case study and UPI recommendation PDFs swapped in (site and GitHub). Airtel split settled: 3 students, 3 working mothers, 2 senior citizens. Airtel 1-Pager and the Medium title stay as they are (her call). Stage 4 on hold until she starts it.
- 19 Dec 2026 (later): Final resume live (checked: no phone or address). Second corrected UPI recommendation PDF live. Airtel card outcome leads with the 49.81% result. Notion PRD: "median" now "mean" (two places). Laavanya is updating the GitHub repos and the "median" in the PRD (p.2, p.4) and Teardown (p.4, p.7) PDFs.
- 19 Dec 2026 (evening): Corrected Airtel PRD, Teardown and UPI recommendation PDFs live; Notion PRD North Star now says "increase". Open: "reduced to 35%" should read "by 35%" in the PRD, Teardown and Notion.
