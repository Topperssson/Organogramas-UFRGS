---
name: Organogramas UFRGS
description: Precision dark-slate blueprint interface for interactive UFRGS academic curriculum DAG simulators.
colors:
  drafting-brass: "#c9a96a"
  blueprint-steel: "#7aa2c7"
  blueprint-steel-deep: "#2b4c73"
  blueprint-steel-hover: "#355d8c"
  sage-verification: "#7fb08f"
  warm-copper: "#d4956a"
  alert-crimson: "#d97a86"
  elective-rose: "#c98aa8"
  midnight-slate: "#090d16"
  deep-slate: "#0f172a"
  card-slate: "#161d2b"
  card-slate-hover: "#1c2638"
  card-slate-selected: "#232d40"
  input-slate: "#111a2e"
  border-slate: "#2a3345"
  ink-primary: "#f8fafc"
  ink-secondary: "#b8c4d4"
  ink-muted: "#94a3b8"
typography:
  headline:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.02em"
  title:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.08em"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11.5px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
rounded:
  card: "3px"
  chip: "4px"
  control: "6px"
  panel: "8px"
  column: "10px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  canvas: "30px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint-steel-deep}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-steel-hover}"
    textColor: "{colors.ink-primary}"
  button-secondary:
    backgroundColor: "{colors.card-slate-hover}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "32px"
  input-field:
    backgroundColor: "{colors.input-slate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "34px"
  stage-chip:
    backgroundColor: "{colors.input-slate}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.chip}"
    padding: "0 4px"
    height: "26px"
  course-card:
    backgroundColor: "{colors.card-slate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "10px"
---

# Design System: Organogramas UFRGS

## Overview

**Creative North Star: "The Blueprint Drafting Table"**

Organogramas UFRGS is designed like an engineer's precision drafting surface: a deep nocturnal slate board marked by a subtle dot grid, crisp tabular credit readouts, and disciplined architectural geometry. Every visual element earns its place by clarifying prerequisite topology, semester parity, or graduation progress—never by competing for attention with the curriculum itself.

The interface maintains a calm, technical, and restrained tone tailored for long planning sessions across dense 8-to-16-semester degree matrices. It explicitly rejects neon AI glows, generic purple/violet gradients, decorative glass chrome, and inflated marketing cards. Emphasis is communicated through hairline Drafting Brass corner brackets, clean semantic border shifts, and legible typographic weight.

**Key Characteristics:**
- Dark-slate tonal layering with zero colored glow halos and strictly neutral elevation shadows.
- Technical Swiss/IBM typography (`IBM Plex Sans` + `IBM Plex Mono`) with tabular numerals across all credit and semester metrics.
- Precision-corner course cards featuring Drafting Brass corner ticks paired with high-contrast pastel badges for official UFRGS suggested stages (1–16).
- Zero-server, standalone `file://`-safe styling shared deterministically across all 86 UFRGS simulators from a single canonical stylesheet.

## Colors

A muted, calibrated architectural dark palette anchored by Midnight Slate surfaces and Drafting Brass accents, reserving saturated pastel pills exclusively for official UFRGS original-semester identification.

### Primary
- **Drafting Brass** (`#c9a96a`): Structural signature accent used on precision card corner brackets, sidebar section labels, selected card borders, focus outlines on cards, text caret, and selection tint.
- **Blueprint Steel** (`#7aa2c7`): Functional interactive accent for upstream prerequisite paths, primary action borders (`#2b4c73` fill, `#355d8c` hover), active filter chips, and Period `/1` indicators.

### Secondary
- **Sage Verification** (`#7fb08f`): Downstream dependent paths, completed course borders, mandatory credit progress bar completion, and `DAG Válido` status indicators.
- **Warm Copper** (`#d4956a`): Period `/2` semester pills, FDC emphasis dots, and mutually exclusive alternative indicators (replacing generic violet/purple chrome).

### Tertiary
- **Alert Crimson** (`#d97a86`): Non-blocking Semester 20+ overflow borders, credit-cap (`Teto cr/sem`) warnings, and DAG violation states.
- **Elective Rose** (`#c98aa8`): Elective course dashed card borders, elective badge accents, and elective progress bar fill.

### Neutral
- **Midnight Slate** (`#090d16`): Infinite dot-grid canvas background.
- **Deep Slate** (`#0f172a`): Left control sidebar, semester columns (`rgba(15, 23, 42, 0.92)`), and modal/drawer surfaces.
- **Card Slate** (`#161d2b` rest, `#1c2638` hover, `#232d40` selected): Course cards and interactive control surfaces.
- **Input Slate** (`#111a2e`): Recessed form inputs, search fields, credit tracker container, and inactive filter chips.
- **Border Slate** (`#2a3345`): Structural 1px hairlines across cards, columns, and controls.
- **Ink Primary / Secondary / Muted** (`#f8fafc` / `#b8c4d4` / `#94a3b8`): Three-step accessible text hierarchy guaranteeing ≥4.5:1 WCAG AA contrast on all dark surfaces.

### Named Rules
- **The No-Glow Rule.** Colored zero-offset box-shadow halos are prohibited on dark surfaces. State changes communicate through crisp 1px–2px border shifts and subtle surface tinting, never neon luminescence.
- **The Pastel-Boundary Rule.** High-contrast pastel fills (`--pastel-sem-1` through `--pastel-sem-16`) belong strictly to official UFRGS original-semester badges and their matching filter dots so stage scanning stays instantaneous.

## Typography

**Display / Body Font:** `IBM Plex Sans` (fallback: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Label / Mono Font:** `IBM Plex Mono` (fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`)

**Character:** Engineered, legible, and rhythmically tight without feeling cramped. `IBM Plex Sans` carries all interface labels and course titles with technical poise, while `IBM Plex Mono` enforces strict vertical alignment on course codes (`ENG10042`), credit totals, percentages, and semester badges via `font-variant-numeric: tabular-nums`.

### Hierarchy
- **Headline** (`600`, `14px`, `1.3`, `0.02em`): Sidebar course title (`Organograma <Curso>`).
- **Title** (`700`, `13px`, `1.35`): Semester column headers (`Semestre 1`) and modal course titles.
- **Body** (`400`–`600`, `13px`, `1.4`): Course card names, modal metadata, and drawer descriptions.
- **Label** (`700`, `11px`, `1.3`, `0.08em`, uppercase): Sidebar block headings in Drafting Brass, credit tracker headers, and status badges.
- **Mono** (`600`, `11.5px`–`12px`, `1.35`): Course codes, credit counters (`26 cr`, `0/222`), year/cap inputs, and keyboard shortcut keys.

### Named Rules
- **The 11px Functional Floor Rule.** No interactive label, badge, chip, or metric readout drops below `11px`, and no body/legend/subtitle copy drops below `12px` with `line-height ≥ 1.35`.

## Layout

A two-region operational workspace: a fixed-width collapsible left control sidebar (`290px`, `100dvh`, independently scrollable) paired with an infinite pan-and-zoom canvas viewport (`flex: 1`, `100vh`) dotted on a `28px × 28px` radial grid.

- **Semester Board:** Horizontal flex row of `274px` semester columns separated by `18px` gaps (`30px 40px` desktop padding), rendering dynamically from Semester 1 to $S_{\max} + 1$.
- **Sidebar Rhythm:** Stacked `.sidebar-block` cards separated by `8px` gaps, each with `10px` internal inset padding so controls never sit flush against container borders.
- **Responsive Breakpoint (`≤ 900px`):** The sidebar switches to a fixed slide-over drawer (`z-index: 150`), the canvas adjusts padding (`56px 16px 84px`) to clear the top-left floating expand button and bottom legend, and the toast stack lifts to `bottom: 64px` above `Legenda & Atalhos`.
- **Coarse Pointer Adaptation (`@media (pointer: coarse)`):** Interactive buttons, chips, and checkboxes expand to touch-safe targets (`min-height: 36px`, `32px` legend toggle, `22px` column checkboxes) alongside single-finger touch panning (`touch-action: none`).

## Elevation & Depth

Depth uses a hybrid of **dark-slate tonal layering** and **structural neutral shadows**. Surfaces remain flat and grounded at rest (`#090d16` canvas → `#0f172a` column → `#161d2b` card), lifting only when hovered, selected, dragged, or acting as an overlay (sidebar, drawer, modal, toast).

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 2px 6px rgba(0, 0, 0, 0.35)`): Subtle top highlight and grounded neutral drop shadow on course cards.
- **Card Lift / Active** (`box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45)`): Applied on hover, selection, and prerequisite highlighting.
- **Panel / Sidebar Overlay** (`box-shadow: 8px 0 32px rgba(0, 0, 0, 0.45)`): Separates the left sidebar and floating drawers from the infinite canvas.
- **Floating Toast / Legend** (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4)`): Elevates transient notifications and the collapsible legend above the board.

### Named Rules
- **The Neutral Elevation Rule.** Shadows use pure black alpha (`rgba(0, 0, 0, 0.3–0.65)`) exclusively. Never tint shadows with accent hues, and never apply permanent `backdrop-filter` across repeating semester columns.

## Shapes

Architectural geometry with restrained corner radii scaled strictly to container hierarchy:
- **Precision Cards (`3px`):** Sharp, drafting-card silhouette framed by `10px × 2px` Drafting Brass corner brackets (`::before` multi-gradient).
- **Chips & Badges (`4px`):** Crisp rectangular tags for original semester badges, parity pills, and stage filter chips.
- **Controls & Inputs (`6px`):** Buttons, selects, text inputs, and sidebar blocks.
- **Overlays & Columns (`8px`–`10px`):** Credit tracker, floating legend, toasts (`8px`), and semester columns (`10px`).
- **Status Dots & Scrollbar Thumbs (`999px`):** Pure circular indicators and slim `6px` scrollbars.

## Components

Every component is restrained, calibrated, and state-complete across default, hover, focus-visible (`2px` solid outline with `2px` offset), active, and disabled (`opacity: 0.6`, dashed border) states.

### Buttons
- **Shape:** Subtle control radius (`6px`), `12px` semibold label, inline `12px–15px` SVG icons (no emoji glyphs).
- **Primary:** Deep Blueprint Steel fill (`#2b4c73`), Blueprint Steel border (`#7aa2c7`), `36px` height on hero drawer action, neutral shadow; hovers to `#355d8c`.
- **Secondary:** Card Slate Hover fill (`#1c2638` / `#1e293b`), Border Slate hairline (`#2a3345`), `32px` height; hovers to `#283548` with `#475569` border.

### Chips
- **Style:** Recessed Input Slate (`#111a2e`), `1px` Border Slate, `4px` radius, `11px` semibold text, paired with a `6px` pastel stage dot.
- **State:** Active state shifts to `rgba(122, 162, 199, 0.18)` fill with Blueprint Steel border (`#7aa2c7`) and `#f8fafc` text.

### Inputs / Fields
- **Style:** Recessed Input Slate (`#111a2e`), `1px` Border Slate, `6px` radius, `30px–34px` height, `12px` text, accessible `#94a3b8` placeholder, Drafting Brass caret.
- **Focus:** Clean border shift to Blueprint Steel (`#7aa2c7`) with standard `:focus-visible` ring—no diffused colored glow.

### Navigation
- **Sidebar & Drawer:** Left collapsible sidebar (`290px`) organized into inset `10px`-padded blocks with Drafting Brass uppercase headers; right/slide-over Elective Bank drawer (`340px` max) and collapsible bottom-left `Legenda & Atalhos` pill (`aria-expanded` synced).

### Precision-Corner Course Card (Signature Component)
- **Character:** The core interactive unit of the drafting table—dense enough to show code, original semester, title, type, credits, prerequisites, parity, and credit-barrier status in one glance.
- **Geometry:** `3px` radius, `10px` internal padding, `1px` Border Slate frame overlaid with `10px × 2px` Drafting Brass corner ticks (`opacity: 0.85` at rest, `1.0` on hover/selection, `0.2` when dimmed).
- **Semantic States:**
  - *Mandatory (`obrigatoria`)*: `#131B2E` surface, Blueprint Steel type badge.
  - *Elective (`eletiva`)*: `#231826` surface, dashed Elective Rose border (`#c98aa8`).
  - *Completed (`data-completed="true"`)*: `2px` solid Sage Verification border (`#6fa88a`), deep teal-slate tint.
  - *Selected / Upstream / Downstream*: Drafting Brass (`#c9a96a`), Blueprint Steel (`#7aa2c7`), or Sage Verification (`#7fb08f`) border highlight.

## Do's and Don'ts

### Do:
- **Do** edit visual tokens and component styles exclusively in `dev_tests/canonical/styles.css` and propagate via `python dev_tests/sync_all_simulators.py` so all 86 courses remain identical.
- **Do** keep every functional UI label at `≥ 11px`, body/legend copy at `≥ 12px`, and text contrast at `≥ 4.5:1` against dark surfaces (`#94a3b8` minimum ink).
- **Do** use two-row semester column headers so editable semester titles (`Semestre 1`, `2024/1`) never truncate behind credit badges.
- **Do** apply `will-change: transform` only while actively panning/zooming (`.is-transforming`) and honor `prefers-reduced-motion` without destroying state-change feedback.

### Don't:
- **Don't** add zero-offset colored `box-shadow` glows, purple/violet AI gradients, or one-sided accent bars on rounded toast/card containers.
- **Don't** apply `backdrop-filter: blur()` to repeating `.semester-column` or `.course-card` elements (degrades pan/zoom FPS on 10–20 column boards).
- **Don't** use Unicode emojis or mixed text arrows (`📚`, `◀`, `▶`, `↶`, `↷`) as UI chrome—use uniform `1.8–2.4px` stroke inline SVGs.
- **Don't** introduce duplicate `:root` override blocks or external build-time CSS frameworks that break zero-server `file://` execution.
