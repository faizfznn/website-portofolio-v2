# Design System Specification — Muhammad Faiz Fauzan (`faizfauzan.space`)

> Grounded in Faiz Fauzan's existing editorial identity (`#FAFAFA` tactile paper canvas, handwritten `Gloria Hallelujah` margin notes, 3D profile card, and interactive Polaroid collage) combined with anti-slop engineering & visual principles distilled from `vikass.me`, `nexvyn.dev`, `benjaminuribe.com`, `portfolios.here`, `rakshity.me`, and `akoder.xyz`.

---

## 1. Design Philosophy & Anti-Slop Rules

1. **1-Ground, 1-Ink, 1-Accent Discipline**: Every view uses one paper ground, one primary ink, hairline neutral borders, and one deliberate accent (`#0066FF`). No purple/cyan radial glows, no rainbow gradients, no decorative neon.
2. **Hairline Structure Over Heavy Shadows**: Surfaces sit flat on the page with `1px` hairline borders (`rgba(10, 10, 11, 0.08)`). Elevation shadows are reserved strictly for interactive overlays (hover tooltips, modals, floating dock/nav).
3. **Image-First Project Framing**: Screenshots and product visuals lead the card. Titles, years, and concise 1–2 line summaries sit cleanly *below* the frame — never stacked inside noisy pill badges or bouncy cards.
4. **No AI-Slop Copy or Layout Clichés**:
   - No generic "Problem & Solution" card-in-card boxes with `Challenge 01` / `Solution 01` pills. Use hairline-divided editorial rows instead.
   - No `uppercase` all-caps headings, badges, or labels. Use **Title Case** (capitalizing the first letter of each word) or **Sentence Case** consistently.
   - No emoji clutter (`📍`, `🚀`, `✅`) inside UI chrome; use crisp icons or plain typography.

---

## 2. Color & Surface Tokens

| Role | Token / Value | Usage |
| :--- | :--- | :--- |
| **Page Ground** | `#FAFAFA` | Primary warm off-white canvas with subtle `12px` dot texture (`rgba(0,0,0,0.065)`). |
| **Surface (Card / Frame)** | `#FFFFFF` | Elevated content containers, media frames, interactive popovers. |
| **Surface Inset** | `#F4F4F5` (`zinc-100`) | Media backing inside project frames, subtle hover states. |
| **Dark Contrast Surface** | `#0A0A0B` (`zinc-950`) | Primary CTAs, collaboration block (matte ink — no purple blur). |
| **Primary Ink** | `#0A0A0B` (`zinc-950`) | Headings, project titles, primary body emphasis. |
| **Secondary Ink** | `#52525B` (`zinc-600`) | Body copy, descriptions, navigation links. |
| **Muted Ink** | `#71717A` (`zinc-500`) | Years, roles, metadata captions, tabular timestamps. |
| **Hairline Border** | `rgba(10, 10, 11, 0.08)` (`border-zinc-200/80`) | Default card, divider, and section boundaries. |
| **Hairline Hover** | `rgba(10, 10, 11, 0.18)` (`border-zinc-300`) | Interactive hover boundary shift. |
| **Primary Accent** | `#0066FF` | Hover title cue, active focus rings, verified/live status highlights. |

---

## 3. Typography & Casing System

- **Primary Sans**: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (Body, UI, Headings, tight tracking `-0.02em` on display).
- **Editorial Serif**: `"PP Editorial New Italic", serif` (Selective expressive emphasis).
- **Handwritten Margin Note**: `"Gloria Hallelujah", cursive` (Tactile annotations and personal side notes, inspired by `vikass.me` & `akoder.xyz`).
- **Tabular Numerals**: `font-variant-numeric: tabular-nums` on all years, clocks, ratings, and item counters.
- **Casing Standard**:
  - **Title Case** for section headings, card titles, buttons, and metadata labels (`Selected Work`, `Problem & Solution`, `Case Study Coming Soon`, `Get In Touch`).
  - **Sentence Case** for body copy and descriptions.
  - **Strictly Forbidden**: `uppercase` / ALL-CAPS transformations on headings, tags, or labels.

---

## 4. Component Blueprints

### 4.1 Project Card (`HomePage` & `PortfolioPage`)
- **Frame**: `rounded-2xl` container (`bg-white` or `bg-zinc-50/70`) with `1px` hairline border (`border-zinc-200/80`), `overflow-hidden`, transition `border-zinc-300` on hover. Zero `shadow-md`/`shadow-xl` resting shadows and zero `-translate-y-2` bounce.
- **Media Slot**: `aspect-[16/10]` (or `aspect-[16/9]` for full-width lead card) with `#F4F4F5` backing, subtle image scale (`group-hover:scale-[1.02]`), clean corner arrow (`FiArrowUpRight`) on hover only.
- **Metadata Below Frame**:
  - Row 1: Project Title (`text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-[#0066FF]`) on left; Year (`font-mono text-xs text-zinc-500 tabular-nums`) + Role on right.
  - Row 2: 1–2 line description (`text-sm text-zinc-600 leading-relaxed line-clamp-2`).
  - Row 3: Up to 3 quiet hairline tags (`text-xs text-zinc-600 bg-zinc-100/80 border border-zinc-200/70 rounded-md px-2 py-0.5`) — no bright green pill badges (`#2A9F47`).

### 4.2 Collaboration Section (`HomePage`)
- **Surface**: Solid matte `#0A0A0B` (`rounded-3xl border border-zinc-800`) — removes the purple `#6E04C0` radial blur, spinning star image, and multi-layer glassmorphic pills.
- **Content**: Clean Title Case heading (`Let's Collaborate`), 1-line response commitment, crisp email copy bar (`faiz150605@gmail.com` + `Copy` button), and a subtle handwritten margin note (`or reach out on social media`).

### 4.3 Problem & Solution (`ProjectDetailPage`)
- **Layout**: Replaces two columns of identical `Challenge 01` / `Solution 01` rounded cards with a **structured hairline-divided editorial layout** (`border-t border-zinc-200/80`, `divide-y divide-zinc-200/80`).
- **Columns**: Left column (`Problems`) and Right column (`Solutions`) paired or cleanly separated with plain numbered indices (`01`, `02`, `03`), Title Case headings, and readable body prose — zero emerald pill badges, zero nested card shadows.

---

## 5. Layout Rhythm & Motion

- **Home Rhythm**: Hero (headline + 3D flip profile card) -> Tech Stack Marquee -> Selected Work (asymmetric 2-col with full-width lead/tail) -> Hello, I'm Faiz (draggable Polaroid collage + bio + local clock + collaboration surface).
- **Motion**: Purposeful, damped cubic-bezier (`[0.22, 1, 0.36, 1]`) for entrance and hover image scale (`1.02`). No infinite pulse/bounce loops on static decorations.
