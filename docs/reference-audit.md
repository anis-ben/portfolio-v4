# Reference Audit — Alex Vance Flagship Portfolio

> Synthesized from direct visual inspection of all three reference videos in `references/`. Note: `references/3D Portfolio website.mp4` had a 128-byte overrun in its trailing `moov` header length (13078 declared vs 12950 actual bytes remaining); an unedited copy in the conversation scratch directory with corrected `moov` box length allowed full frame-by-frame inspection from `00:00` to `00:21`.

---

## 1. Visual Rhythm & Architectural Sheet Alternation

The portfolio is paced as a high-contrast alternating sequence of dark obsidian canvases (`#070709`) and rising rounded architectural sheets (`#F7F7F5` / `#FFFFFF`), creating physical depth and unmistakable chapter boundaries without visual clutter:

| Chapter | Surface | Signature Motion / Layout | Source Reference |
| --- | --- | --- | --- |
| **01. Header & Hero** | `#070709` Obsidian | Top single-row spread nav (`4–5` uppercase links). Split ultra-wide uppercase display (`HI, I'M [3D Centerpiece] ALEX`) with subtle vertical silver-to-white sheen, floating micro-pill discipline tags, bottom-left positioning statement, bottom-right glowing violet pill CTA (`CONTACT ME`). | Video 1 (`00:00–00:03`), Video 3 (`00:00`) |
| **02. Proof Strip & Showcase Marquee** | `#070709` Obsidian | Monochrome client logo strip followed by full-bleed opposing dual-row horizontal marquee of rounded (`16px–20px`) visual showcase frames. | Video 1 (`00:03–00:05`), Video 2 (`00:02–00:03`) |
| **03. About & Philosophy** | `#070709` Obsidian | Centered `ABOUT ME` display typography transitioning from `1.5px` hollow stroke outline to solid white fill on scroll, flanked asymmetrically by 4 floating 3D sculptural/iridescent charms. Bio copy uses scroll-scrubbed word-by-word illumination (muted `28%` white -> `100%` white). | Video 1 (`00:05–00:07`), Video 2 (`00:04–00:06`), Video 3 (`00:06`) |
| **04. Services (Rising Light Sheet)** | `#F7F7F5` Sheet Light | Rounded top corners (`32px–40px`) rising over obsidian. Giant bold dark `SERVICES` title over `01–05` two-column rows: oversized left index (`01`–`05`), right uppercase title + 2-line description, separated by `1px` hairline rules. | Video 1 (`00:07–00:10`), Video 2 (`00:07–00:09`) |
| **05. Projects (Rising Dark Sheet + Sticky Stack)** | `#070709` Obsidian / `#111115` Cards | Rounded dark sheet rising over the white Services sheet. `01–05` sticky stacking cards (`rounded-[28px]`, `1px` subtle white border `rgba(255,255,255,0.22)`). Each card pins so prior card headers remain visible at the top, featuring left `01` + tag + title, right `LIVE PROJECT` outline pill, and a **3-image bento media grid** (2 stacked left + 1 tall hero frame right). | Video 1 (`00:10–00:19`), Video 2 (`00:10–00:13`) |
| **06. My Process (Interactive Accordion Pills)** | `#070709` Obsidian | `MY PROCESS` label + 4 full-width stacked capsule rows (`01 Discover`, `02 Define`, `03 Design`, `04 Build & Ship`). Active pill illuminates in electric violet-indigo (`#7C3AED`) with crisp white typography; inactive pills stay `#111115` with `1px` border. | Video 3 (`00:06–00:07`) |
| **07. Testimonials (`What Clients Are Saying`)** | `#070709` Obsidian | Centered mixed-case display heading above opposing dual-row horizontal marquee of dark rounded cards (`#111115`, `rounded-2xl`, `1px` border) holding circular avatar, editorial quote, and uppercase name/role. | Video 2 (`00:14–00:16`) |
| **08. Contact (Rising Light Sheet)** | `#F7F7F5` Sheet Light | Rounded light sheet rising over dark testimonials. Left column: bold `LET'S GET IN TOUCH`, direct email link, and a floating 3D sculptural accent. Right column: minimal underline-only form inputs (`First Name`, `Email`, `Message`) + outline `SEND` pill CTA. | Video 2 (`00:17–00:18`) |
| **09. Finale & Geometric Footer (Rising Dark Sheet)** | `#070709` Obsidian | Rounded dark sheet rising over contact. Upper grid: brand identity left, `SOCIAL` & `CONTACT` structured columns right (incorporating the 4-column hairline social grid from Video 3). Lower full-width band: oversized colorful geometric modular letterforms/shapes anchoring the bottom viewport edge. | Video 2 (`00:19`), Video 3 (`00:08`) |

---

## 2. Spacing Ratios, Geometry & Surface Rules

- **Container & Gutter Rhythm**: Wide editorial canvas (`max-w-[1440px]` centered, `clamp(1.25rem, 4vw, 4rem)` horizontal padding). Full-bleed edge-to-edge marquees and rising rounded sheets (`rounded-t-[28px] md:rounded-t-[40px]`).
- **Typographic Scale & Contrast**:
  - Hero Display: `clamp(3.25rem, 8.8vw, 8.75rem)`, `line-height: 0.92`, `letter-spacing: -0.04em`, uppercase geometric bold (`Syne` 800), subtle vertical luminance gradient.
  - Section Titles (`SERVICES`, `PROJECTS`, `ABOUT ME`, `LET'S GET IN TOUCH`): `clamp(2.75rem, 6.8vw, 6.25rem)`, `line-height: 0.95`, `letter-spacing: -0.03em`.
  - Numeric Indices (`01`–`05`): `JetBrains Mono` / wide display numeral at `clamp(2.5rem, 4.5vw, 4rem)` with `tabular-nums`.
  - Body Copy: `16px–18px` (`Plus Jakarta Sans`), `line-height: 1.6`, max measure `52ch–64ch`.
  - Micro Labels & Metadata: `11px–12px` (`JetBrains Mono`), `letter-spacing: 0.14em`, uppercase.
- **Border & Elevation Hierarchy**:
  - Zero generic gray drop shadows on cards (`no SaaS-card kit` slop).
  - Separation relies on **surface value inversion** (`#070709` vs `#F7F7F5`), `1px` crisp hairlines (`rgba(255,255,255,0.14)` on dark, `rgba(7,7,9,0.12)` on light), and surgical violet specular rim glow (`#C084FC`) reserved strictly for primary CTAs and active states.
- **Bento Showcase Ratio (Inside Sticky Project Cards)**:
  - `12-column` or `5fr / 7fr` asymmetric split on desktop: Left stack holds two `16:10` rounded frames (`rounded-[18px]`) with `12px–16px` gap; Right slot holds one tall portrait/square hero render (`rounded-[18px]`) matching the combined height of the left pair.

---

## 3. Motion Choreography & Hard Guardrails

1. **Unified Scroll Clock**: Single Lenis (`1.3.27`) instance synchronized directly to `gsap.ticker` (`lagSmoothing(0)`, `ScrollTrigger.update`), automatically bypassed when `prefers-reduced-motion: reduce` is active via `gsap.matchMedia()`.
2. **Executive Easing**: `power3.out` / `expo.out` / cubic-bezier `[0.22, 1, 0.36, 1]` with `~0.4s` micro-interactions and `0.75s–1.0s` editorial entrances. Zero bouncy or elastic overshoots.
3. **Scroll-Driven Signatures**:
   - Outline-to-fill clip/opacity wipe on `ABOUT ME`.
   - Word-by-word luminance scrub (`opacity: 0.25 -> 1`) on About narrative.
   - Sticky stacking project cards with subtle scale/opacity depth on superseded cards (GPU `transform` + `opacity` only).
   - Smooth CSS/GPU-composited infinite marquee tracks that pause on hover/focus and honor reduced motion.
4. **Strict Anti-Slop & Performance Rules**:
   - **No cursor-following preview cards or floating tooltip cursors.**
   - Animate GPU-composited properties only (`transform`, `opacity`, `clip-path`). Never animate `width`, `height`, `top`, `left`, or `box-shadow` on scroll.
   - Zero `any` in TypeScript; Zod-validated domain datasets; full semantic accessibility and keyboard focus visibility across all interactive pills and accordions.
