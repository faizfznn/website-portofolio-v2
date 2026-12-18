# Design System Specification — Muhammad Faiz Fauzan (`faizfauzan.space`)

> Grounded in Faiz Fauzan's existing editorial identity (`#FAFAFA` tactile paper canvas, handwritten `Gloria Hallelujah` margin notes, 3D flip profile card, interactive Polaroid collage, and expandable Color Palette ribbon) combined with anti-slop engineering & visual principles distilled from `vikass.me`, `nexvyn.dev`, `benjaminuribe.com`, `portfolios.here`, `rakshity.me`, and `akoder.xyz`.

---

## 1. Design Philosophy & Anti-Slop Rules

1. **1-Ground, 1-Ink, 1-Accent Discipline**: Every view uses one paper ground (`#FAFAFA`), one primary ink (`#0A0A0B`), hairline neutral borders (`rgba(10, 10, 11, 0.08)`), and one deliberate accent (`#0066FF`). No purple/cyan radial glows, no rainbow gradients, no decorative neon.
2. **Hairline Structure Over Heavy Shadows**: Surfaces sit flat on the page with `1px` hairline borders. Elevation shadows are reserved strictly for interactive overlays (hover tooltips, modals, lightbox, floating nav).
3. **Image-First Project Framing**: Screenshots and product visuals lead the card. Titles, years, and concise 1–2 line summaries sit cleanly *below* the frame — never stacked inside noisy pill badges or bouncy cards.
4. **No AI-Slop Copy or Layout Clichés**:
   - No generic "Problem & Solution" card-in-card boxes with `Challenge 01` / `Solution 01` pills. Use paired hairline-divided editorial rows instead.
   - No `uppercase` all-caps headings, badges, or labels. Use **Title Case** (capitalizing the first letter of each word) or **Sentence Case** consistently.
   - No emoji clutter (`📍`, `🚀`, `✅`) inside UI chrome and no spinning/pulsing decorative overlays (`stars.png`, `animate-ping`, `animate-slide-slow`).

---

## 2. Color & Surface Tokens

| Role | Token / Value | Usage |
| :--- | :--- | :--- |
| **Page Ground** | `#FAFAFA` | Primary warm off-white canvas with subtle `12px` dot texture (`rgba(0,0,0,0.065)`). |
| **Surface (Card / Frame)** | `#FFFFFF` | Elevated content containers, media frames, interactive popovers, specimen panels. |
| **Surface Inset** | `#F4F4F5` (`zinc-100`) | Media backing inside project frames, subtle hover states. |
| **Dark Contrast Surface** | `#0A0A0B` (`zinc-950`) | Primary CTAs, dark logo frame, collaboration block (matte ink — no purple blur). |
| **Primary Ink** | `#0A0A0B` (`zinc-950`) | Headings, project titles, primary body emphasis. |
| **Secondary Ink** | `#52525B` (`zinc-600`) | Body copy, descriptions, navigation links. |
| **Muted Ink** | `#71717A` (`zinc-500`) | Years, roles, metadata captions, tabular timestamps. |
| **Hairline Border** | `rgba(10, 10, 11, 0.08)` (`border-zinc-200/80`) | Default card, divider, and section boundaries. |
| **Hairline Hover** | `rgba(10, 10, 11, 0.18)` (`border-zinc-300`) | Interactive hover boundary shift. |
| **Primary Accent** | `#0066FF` | Hover title cue, active sidebar indicator, active focus rings, Solution indices. |

---

## 3. Typography & Casing System

- **Primary Sans**: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (Body, UI, Headings, tight tracking `-0.025em` on display).
- **Editorial Serif**: `"PP Editorial New Italic", serif` (Selective expressive emphasis).
- **Handwritten Margin Note**: `"Gloria Hallelujah", cursive` (Tactile annotations and personal side notes, inspired by `vikass.me` & `akoder.xyz`).
- **Tabular Numerals**: `font-variant-numeric: tabular-nums` on all years, clocks, ratings, and item counters.
- **Casing Standard**:
  - **Title Case** for section headings, card titles, buttons, and metadata labels (`Selected Work`, `Problem & Solution`, `Case Study Coming Soon`, `Get In Touch`, `See Portfolio`, `View All Portfolio`, `Up Next`).
  - **Sentence Case** for body copy and descriptions.
  - **Strictly Forbidden**: `uppercase` / ALL-CAPS transformations on public headings, tags, or labels.

---

## 4. Component Blueprints

### 4.1 Home Hero (`Hero.jsx`)
- **Left Column**: Clear, immediately readable `<h1>` (*"Crafting digital experiences, from pixel to code."*), followed directly by a 1-sentence positioning statement naming Muhammad Faiz Fauzan, his discipline, and focus. No 1.5s character-stagger lockouts.
- **Actions**: Primary matte `#0A0A0B` button (`Get In Touch`) + secondary hairline `#FFFFFF` button (`See Portfolio`). No spinning star overlay or glowing inset borders.
- **Right Column (3D Flip Profile Card)**: Preserves the interactive click-to-flip card in a crisp hairline white frame (`bg-white border border-zinc-200/80`), static emerald status dot (`Available For Opportunity` — no endless `animate-ping`), location badge, and a subtle handwritten margin hint (`"click card to flip"`).

### 4.2 Tech Stack Strip (`TechStack.jsx`)
- **Framing**: Clean top and bottom hairline dividers (`border-y border-zinc-200/80`), Title Case header (`Tech Stack` left, `Tools I Use Day-To-Day` right) with zero wide-tracked uppercase styling.
- **Tiles**: Flat white hairline tiles (`bg-white border-zinc-200/80 hover:border-zinc-300`) with calm ink transition on hover — no vertical bounce or drop-shadow pop.

### 4.3 Project Card (`ProjectCard.jsx` & `PortfolioPage.jsx`)
- **Frame**: `rounded-2xl` container (`bg-[#F4F4F5]`) with `1px` hairline border (`border-zinc-200/80`), `overflow-hidden`, `group-hover:border-zinc-300`. Zero resting shadows and zero `-translate-y-2` bounce.
- **Media Slot**: `aspect-[16/9]` (full-width lead/tail) or `aspect-[16/10]` (2-column grid) with `object-cover`, smooth `group-hover:scale-[1.02]`, and crisp corner `FiArrowUpRight` badge on hover.
- **Metadata Below Frame**:
  - Row 1: Project Title (`text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-[#0066FF]`) on left; Role `/` Year (`font-mono text-xs text-zinc-500 tabular-nums`) on right.
  - Row 2: 1–2 line summary (`text-sm text-zinc-600 leading-relaxed line-clamp-2`).
  - Row 3: Up to 3 quiet hairline tags (`text-xs text-zinc-600 bg-zinc-100/80 border border-zinc-200/70 rounded-md px-2 py-0.5`).

### 4.4 About & Collaboration (`HomePage.jsx`)
- **Left Column**: Draggable Polaroid photo collage with handwritten margin cue (`"drag the photos"`), hairline white bio panel (`bg-white border-zinc-200/80`), live `Malang, Indonesia` clock (`FiMapPin`), and 4 flat hairline skill chips. No floating clip-art PNGs overlapping copy.
- **Right Column**: Solid matte `#0A0A0B` card (`rounded-3xl border border-zinc-800`) with Title Case heading (`Let's Collaborate`), concise response note, crisp email copy bar (`faiz150605@gmail.com` + `Copy Email`), and handwritten footer note.

### 4.5 Case Study Detail (`ProjectDetailPage.jsx` & `Sidebar.jsx`)
- **Sticky Hairline Sidebar (`Sidebar.jsx`)**: Left `1px` vertical rail (`border-l border-zinc-200/80`) with a sliding `#0066FF` active vertical bar and Title Case section anchors (`Overview`, `Problem & Solution`, `Design System`, `Design Result`, `Prototype`).
- **Breadcrumb & Hero**: Visible `Back To Portfolio` / `Back To Home` link on both mobile and desktop; plain metadata line (`{section} · {year}`); `<h1>` display title + subtitle; compact inline `Visit Website` (matte `#0A0A0B`) & `Visit GitHub` (hairline `#FFFFFF`) buttons; `aspect-[16/10]` hairline cover frame.
- **Overview & 4-Cell Specification Strip**: Lead overview paragraph above a hairline-divided specification strip (`My Role`, `Timeline`, `Team`, `Tools Used`) with readable tool chips.
- **Paired Problem & Solution**: Hairline-divided editorial rows pairing `01 Problem` alongside `01 Solution` (when counts match) or clean side-by-side hairline columns — zero boxy cards or emerald badges.
- **Visual Identity**: Contrast-aware interactive Color Palette ribbon (auto-calculates luminance for readable ink on light swatches) paired with a height-matched hairline Typography Specimen card (`Aa Bb Cc 0123`), flat hairline Component tiles, and clean Light/Dark Logo frames (`Light Surface`, `Dark Surface`).
- **Design Result & Lightbox**: Clean hairline gallery (`aspect-[16/9]` lead + `aspect-[4/3]` grid) with click-to-zoom full-resolution Lightbox modal (`Escape` + accessible close button).
- **Prototype**: Hairline-framed Figma embed with a direct `Open In Figma` link.
- **Up Next Bar**: Clean hairline white transition card (`rounded-2xl border border-zinc-200/80 bg-white hover:border-zinc-300`) replacing saturated gradient banners.

---

## 5. Layout Rhythm & Motion

- **Home Rhythm**: Hero (headline + 3D flip profile card) -> Tech Stack Marquee -> Selected Work (asymmetric 2-col with full-width lead/tail) -> Hello, I'm Faiz (draggable Polaroid collage + bio + local clock + collaboration surface).
- **Motion**: Purposeful, damped cubic-bezier (`[0.22, 1, 0.36, 1]`) for entrance and hover image scale (`1.02`). No infinite pulse/bounce/spin loops on static decorations.
