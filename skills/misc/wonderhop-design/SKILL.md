---
name: wonderhop-design
description: Apply the Wonderhop / BibleHop tactile pixel-arcade design system to any web app, game, or interactive UI. Use whenever the user asks for Wonderhop-style, "BibleHop look", "wonder hop", tactile retro pixel-art dark parchment aesthetics, jumpy/bumpy "oomp-a-ump" squash-and-stretch + stepped pixel animations, 3D extruded arcade buttons, golden notched ticket cards, CRT pixel atmosphere, or zero-asset Web Audio synthesized UI sound effects. Triggers on phrases like "wonderhop design", "wonderhop style", "biblehop look", "pixel arcade parchment", "tactile bouncy pixel UI", "oomp-a-ump animations", or projects using `Pixelify Sans` + `IBM Plex Mono`, `#090e15`, `#ece6da`, `#dccfb8`, `#f4c84a`, `#a77be8`. Produces exact CSS variables, Tailwind v4 `@theme` tokens, keyframes, pixel SVG helpers, self-contained Web Audio synth code, React/TSX component recipes, accessibility rules, and enforcement guidelines — never guesses values.
---

# Wonderhop Design System

Token-exact reproduction of the Wonderhop / BibleHop tactile pixel-arcade aesthetic. Every hex value, extruded shadow lip, squash-and-stretch cubic-bezier, `steps(N, end)` snap, pixel SVG bitmap, and Web Audio parameter below is extracted directly from production source. Copy verbatim — never round arcade buttons into pills, blur hard pixel lips into soft glows, or leave tactile controls silent.

> **Drop-in starter files** in `assets/`: `assets/wonderhop.css`, `assets/wonderhopAudio.ts`, `assets/WonderhopPrimitives.tsx` (zero dependencies; strict TS + CSS verified). Everything essential is also inline below so this file is 100% self-contained.

## Core Philosophy

Wonderhop's look is **"tactile retro pixel-arcade dark parchment"**. Five rules define the vibe:
1. **Pixel display + warm mono.** `Pixelify Sans` (`400–700`) for display titles, buttons, badges, HUDs, scores; `IBM Plex Mono` (`400`, `500`) for body copy, inputs, metadata, and `tabular-nums` stats.
2. **Night-sky & warm parchment (dark-first).** `#090e15` canvas, frosted glass panels (`#090d13c7` + `blur(6px)` + `1px solid #ece6da33`), warm parchment ink (`#ece6da`), cream tactile buttons (`#dccfb8` / lip `#9e8f74` / ink `#141a22`), gold (`#f4c84a`) & violet (`#a77be8`) celebratory tiers, plus `[data-theme="light"]` and Golden Ticket (`#fae58c → #f1d168`) mirrors.
3. **Crisp 2px pixel geometry & press depth.** Default radius `2px` (`10px` notched ticket only). Hard bottom shadow lips (`3px–5px`) collapse in `90ms` (`translateY(3px/4px)`) on `:active`.
4. **"Oomp-a-Ump" dual motion grammar.** Squash-and-stretch springs (`scale(1.1,0.7)` → `scale(0.94,1.08)` → `scale(1.09,0.84)`) paired with discrete `steps(N, end)` snaps (`steps(3/4/8/12, end)`).
5. **100% procedural Web Audio foley.** Zero audio files; synthesized chimes/clicks/fanfares through dual compressors + `3.2s` stereo convolution reverb, lazy gesture unlock, tab-hide suspend, and persistent mute/volume control.

---

## 1. Design Tokens — Copy These Verbatim

### 1.1 Fonts (Google Fonts or self-hosted `.woff2`)

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Pixelify+Sans:wght@400..700&display=swap" />
```

### 1.2 Core Tokens (Dark Default + Light Mirror) & Tailwind v4 `@theme inline`

```css
:root, [data-theme="dark"] {
  --wh-bg: #090e15; --wh-world-bg: #0f1119; --wh-ink: #ece6da; --wh-ink-soft: #aeb4bb;
  --wh-ink-muted: #7c848d; --wh-ink-dark: #141a22; --wh-on-grade: #10161d;
  --wh-panel-bg: #090d13c7; --wh-panel-solid: #161d28; --wh-well-bg: #0d131c;
  --wh-border: #ece6da33; --wh-border-strong: #ece6da4d; --wh-outline: #090d13e6;
  --wh-backdrop: #04070b99; --wh-drop-shadow: #04070b80;
  --wh-cream: #dccfb8; --wh-cream-shadow: #9e8f74; --wh-sea: #2e4655; --wh-sea-shadow: #142430; --wh-focus: #e4d58a;
  /* Six grade tiers (--parfait .. --temps) */
  --wh-gold: #f4c84a; --wh-violet: #a77be8; --wh-blue: #6ea8e0; --wh-mint: #6cc58c; --wh-coral: #d9675b; --wh-slate: #7d848e;
  /* Metallic gold & violet ramps (--or-*, --violet-*) */
  --wh-gold-highlight: #fff6d0; --wh-gold-light: #ffe48a; --wh-gold-mid: #d99a26; --wh-gold-dark: #8a5a12; --wh-gold-night: #3d2a08;
  --wh-gold-gradient: linear-gradient(110deg, var(--wh-gold-dark) 0%, var(--wh-gold-mid) 14%, var(--wh-gold-light) 30%, var(--wh-gold) 42%, var(--wh-gold-mid) 56%, var(--wh-gold-light) 72%, var(--wh-gold-highlight) 78%, var(--wh-gold-mid) 88%, var(--wh-gold-dark) 100%);
  --wh-violet-highlight: #f5eeff; --wh-violet-light: #cdb2f5; --wh-violet-dark: #4a2f80; --wh-violet-night: #1f1338;
  --wh-violet-gradient: linear-gradient(110deg, var(--wh-violet-dark) 0%, var(--wh-violet) 40%, var(--wh-violet-light) 55%, var(--wh-violet) 70%, var(--wh-violet-dark) 100%);
  /* Golden Notched Ticket */
  --wh-ticket-top: #fae58c; --wh-ticket-bottom: #f1d168; --wh-ticket-paper: #fff9dc; --wh-ticket-ink: #2b1d0d;
  --wh-ticket-muted: #5a4224; --wh-ticket-notch-bg: #141922; --wh-ticket-cta-bg: #2f200e; --wh-ticket-cta-shadow: #170f06; --wh-ticket-cta-ink: #fff6dc;
  /* Typography, layout, radii & springs */
  --wh-font-pixel: "Pixelify Sans", ui-monospace, monospace;
  --wh-font-mono: "IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace;
  --wh-col: 420px; --wh-col-wide: 520px; --wh-col-desktop: 580px;
  --wh-radius-arcade: 2px; --wh-radius-sm: 4px; --wh-radius-md: 6px; --wh-radius-ticket: 10px; --wh-ease-press: 90ms;
  --wh-ease-panel: cubic-bezier(0.2, 0.8, 0.3, 1); --wh-ease-bounce: cubic-bezier(0.2, 1.6, 0.4, 1);
  --wh-ease-bounce-big: cubic-bezier(0.2, 1.8, 0.4, 1); --wh-ease-burst: cubic-bezier(0.15, 1.7, 0.35, 1);
  color-scheme: dark;
}
[data-theme="light"] {
  --wh-bg: #f4ecdc; --wh-world-bg: #e8dec8; --wh-ink: #1e1912; --wh-ink-soft: #4e463a; --wh-ink-muted: #766c5c;
  --wh-panel-bg: #fbf5e8eb; --wh-panel-solid: #fff9ec; --wh-well-bg: #efe5d0; --wh-border: #2b1d0d33;
  --wh-border-strong: #2b1d0d59; --wh-outline: #2b1d0de6; --wh-backdrop: #1e160c80; --wh-drop-shadow: #2b1d0d38;
  --wh-cream: #2b1d0d; --wh-cream-shadow: #0e0904; --wh-focus: #b37a0c; color-scheme: light;
}
@theme inline {
  --color-wh-bg: var(--wh-bg); --color-wh-panel: var(--wh-panel-bg); --color-wh-ink: var(--wh-ink); --color-wh-ink-soft: var(--wh-ink-soft);
  --color-wh-cream: var(--wh-cream); --color-wh-focus: var(--wh-focus); --color-wh-gold: var(--wh-gold); --color-wh-violet: var(--wh-violet);
  --color-wh-blue: var(--wh-blue); --color-wh-mint: var(--wh-mint); --color-wh-coral: var(--wh-coral); --color-wh-slate: var(--wh-slate);
  --font-pixel: var(--wh-font-pixel); --font-mono: var(--wh-font-mono); --radius-arcade: var(--wh-radius-arcade);
}
```

### 1.3 Action Tile Palettes (Variant 4 "Ballon et Phare") & Grade Classes

```css
.wh-tone-sky   { --wh-tile-bg: #efd9b0; --wh-tile-shadow: #b89b6c; --wh-tile-ink: #2a1d10; --wh-tile-accent: #f8e8c8; --dx: 0px; --dy: -1px; }
.wh-tone-ocean { --wh-tile-bg: #24506a; --wh-tile-shadow: #12303f; --wh-tile-ink: #eef6f8; --wh-tile-accent: #5f93ad; --dx: 0px; --dy: 1px; }
.wh-tone-clay  { --wh-tile-bg: #b4645a; --wh-tile-shadow: #7a3a33; --wh-tile-ink: #fff3e8; --wh-tile-accent: #d68c80; --dx: -1px; --dy: 0px; }
.wh-tone-teal  { --wh-tile-bg: #2f6f6a; --wh-tile-shadow: #184541; --wh-tile-ink: #eefaf6; --wh-tile-accent: #6aaba4; --dx: 1px; --dy: 0px; }
.wh-tone-pine  { --wh-tile-bg: #173a44; --wh-tile-shadow: #0b2229; --wh-tile-ink: #eefaf6; --wh-tile-accent: #6aaba4; --dx: 0px; --dy: -1px; }
.wh-grade-gold { --wh-grade: var(--wh-gold); } .wh-grade-violet { --wh-grade: var(--wh-violet); } .wh-grade-blue { --wh-grade: var(--wh-blue); }
.wh-grade-mint { --wh-grade: var(--wh-mint); } .wh-grade-coral { --wh-grade: var(--wh-coral); } .wh-grade-slate { --wh-grade: var(--wh-slate); }
```

---

## 2. Typography Scale & Micro-Craft

Base document rule: `font-family: var(--wh-font-mono); font-size: 15px; line-height: 1.5; background: var(--wh-bg); color: var(--wh-ink);` and `:focus-visible { outline: 2px solid var(--wh-focus); outline-offset: 3px; }`.

| Role | Font | Size | Weight | Tracking | LH | Signature Styling |
|---|---|---|---|---|---|---|
| Hero Wordmark | `--wh-font-pixel` | `clamp(46px,13.5vw,68px)` (`≥900px`: `clamp(78px,9.4vw,124px)`) | `700` | `0.015em` | `0.95` | `color: #f1e6cc; -webkit-text-stroke: 0.075em #1c2530; paint-order: stroke fill; text-shadow: 0 0.075em 0 #46321e47;` |
| Stage Banner | `--wh-font-pixel` | `40px` | `700` | `0.04em` | `0.95` | `uppercase; text-decoration: underline 0.08em; text-underline-offset: 0.16em; text-shadow: 0 0.07em #05060a, 0.07em 0.07em #05060a, 0.07em 0 #05060ab3;` |
| Prompt / Question | `--wh-font-pixel` | `clamp(19px,5.2vw,34px)` | `500` | `0.01em` | `1.08` | `text-wrap: balance;` |
| Giant Score | `--wh-font-pixel` | `44px` (`clamp(46px,11vw,68px)` final) | `600` | `0.02em` | `1` | `font-variant-numeric: tabular-nums;` |
| Action Tile Title | `--wh-font-pixel` | `24px` (`≥900px`: `30px`) | `600` | `0.08em` | `1` | `uppercase` |
| Panel / Modal Title | `--wh-font-pixel` | `22px` / `28px` | `500`/`700` | `0.08em` | `1.05` | `uppercase` |
| Button Primary/Hero | `--wh-font-pixel` | `15px` / `24px` | `600` | `0.1em` | `1.1` | `uppercase` |
| HUD / Eyebrow | `--wh-font-pixel` | `13px` (`≥900px`: `15px`) / `12px` | `400` | `0.14em`/`0.18em` | `1.2` | `uppercase; text-shadow: 0 1px #0000008c;` |
| Body / Input / Meta | `--wh-font-mono` | `15px` / `16px` / `12–13px` | `400–500` | `0`–`0.06em` | `1.35–1.5` | `16px` inputs prevent iOS zoom |

**Accessible split-letter gold/violet display:** always pair `.wh-sr-only` real text with `aria-hidden="true"` letter spans (`style={{ "--i": i }}`) so screen readers announce the word instead of spelling letters.

---

## 3. "Oomp-a-Ump" Motion & Keyframe Grammar

Core signature keyframes below (all 29 keyframes, including `wh-banner-burst`, `wh-banner-thud`, `wh-sparkle`, `wh-float`, `wh-shake-mid`, `wh-letter-explode`, `wh-letter-wave`, `wh-points-snap`, and `wh-confetti-burst`, are in `assets/wonderhop.css`):

```css
/* --- 3A. Squash-and-Stretch Bouncy Springs --- */
@keyframes wh-hop-enter { /* Wonderhop: wonderful-entre (0.62s both) */
  0%   { opacity: 0; animation-timing-function: cubic-bezier(0.15, 0.7, 0.4, 1); transform: translateY(26px) scale(1.1, 0.7); }
  18%  { opacity: 1; }
  52%  { animation-timing-function: cubic-bezier(0.6, 0, 0.9, 0.5); transform: translateY(-13px) scale(0.94, 1.08); }
  78%  { transform: none; }
  87%  { transform: scale(1.09, 0.84); }
  100% { opacity: 1; transform: none; }
}
@keyframes wh-drop-squash { /* Wonderhop: wonderful-ful (0.56s both) */
  0%   { opacity: 0; animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.6); transform: translateY(-58px); }
  12%  { opacity: 1; }
  52%  { transform: none; }
  64%  { animation-timing-function: ease-out; transform: scale(1.18, 0.72); }
  82%  { transform: translateY(-4px) scale(0.96, 1.06); }
  100% { opacity: 1; transform: none; }
}
@keyframes wh-hop-launch { /* Wonderhop: wonderful-hop */
  0%   { animation-timing-function: ease-out; transform: none; }
  24%  { animation-timing-function: cubic-bezier(0.1, 0.6, 0.5, 1); transform: translateY(5px) scaleY(0.82); }
  80%  { opacity: 1; }
  100% { opacity: 0; transform: translate(12px, -88px) rotate(12deg); }
}
@keyframes wh-card-bounce   { 0% { opacity: 0; transform: translateY(30px) scale(0.86); } 55% { opacity: 1; transform: translateY(-6px) scale(1.04); } 100% { opacity: 1; transform: none; } }
@keyframes wh-banner-bounce { 0% { opacity: 0; transform: scale(0.55); } 45% { opacity: 1; transform: scale(1.14); } 70% { transform: scale(0.95); } 100% { opacity: 1; transform: none; } }
@keyframes wh-pop           { 0% { opacity: 0; transform: scale(0.3); } 60% { opacity: 1; transform: scale(1.18); } 100% { opacity: 1; transform: none; } }

/* --- 3B. Discrete Stepped Pixel Snaps (steps(N, end)) --- */
@keyframes wh-stamp       { 0% { transform: scale(1.5); } 100% { transform: none; } }
@keyframes wh-pip-pop     { 0% { filter: brightness(2.2); transform: scale(1.9) rotate(-12deg); } 60% { transform: scale(0.9); } 100% { filter: none; transform: none; } }
@keyframes wh-bar-fill    { 0% { transform: scaleX(0); } }
@keyframes wh-logo-hop    { 0%, 9%, 100% { transform: translateY(0); } 1.5%, 7.5% { transform: translateY(calc(var(--k,1)*-1px)); } 3% { transform: translateY(calc(var(--k,1)*-3px)); } 4.5% { transform: translateY(calc(var(--k,1)*-4px)); } 6% { transform: translateY(calc(var(--k,1)*-2px)); } }
@keyframes wh-error-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 50% { transform: translateX(6px); } 75% { transform: translateX(-4px); } }
@keyframes wh-shake-hard  {
  0%, 100% { transform: none; }
  8%  { transform: translate(-12px,8px) rotate(-0.6deg); }  17% { transform: translate(11px,-10px) rotate(0.5deg); }
  26% { transform: translate(-10px,-6px); }                 35% { transform: translate(9px,7px) rotate(-0.3deg); }
  46% { transform: translate(-6px,4px); }                   58% { transform: translate(5px,-4px); }
  70% { transform: translate(-3px,2px); }                   84% { transform: translate(2px,-1px); }
}

/* --- 3C. Ambient Chrome, Shimmer & Lifecycle --- */
@keyframes wh-chain-drop  { 0% { opacity: 0; transform: translateY(-14px) rotate(0deg); } 100% { opacity: 1; transform: translateY(0) rotate(0deg); } }
@keyframes wh-pendulum    { 0%, 50%, 100% { animation-timing-function: cubic-bezier(0.33,0.66,0.66,1); transform: rotate(0deg); } 25% { animation-timing-function: cubic-bezier(0.33,0,0.66,0.34); transform: rotate(1.6deg); } 75% { animation-timing-function: cubic-bezier(0.33,0,0.66,0.34); transform: rotate(-1.6deg); } }
@keyframes wh-gold-flow   { 0% { background-position: 0%; } 100% { background-position: 300%; } }
@keyframes wh-sheen       { 0% { left: -60%; } 30%, 100% { left: 140%; } }
@keyframes wh-timer-pulse { 0% { filter: brightness(1.5); transform: scaleY(2.2); } 18% { filter: none; transform: scaleY(1.5); } 40%, 100% { transform: scaleY(1.25); } }
@keyframes wh-toast       { 0% { opacity: 0; transform: translateY(-6px); } 8%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes wh-toast-fade  { 0% { opacity: 0; } 8%, 85% { opacity: 1; } 100% { opacity: 0; } }

.wh-anim-hop       { animation: 0.62s both wh-hop-enter; }
.wh-anim-drop      { animation: 0.56s both wh-drop-squash; }
.wh-anim-card      { animation: 0.52s var(--wh-ease-bounce) both wh-card-bounce; }
.wh-anim-bounce    { animation: 0.64s var(--wh-ease-bounce) both wh-banner-bounce; }
.wh-anim-pop       { animation: 0.44s var(--wh-ease-bounce) both wh-pop; }
.wh-anim-stamp     { animation: 0.38s steps(4, end) both wh-stamp; }
.wh-anim-error     { animation: 0.28s steps(4, end) wh-error-shake; }
.wh-anim-shake-max { animation: 0.52s steps(12, end) wh-shake-hard; }
```

| Interaction | Animation | Sound (`playSfx`) |
|---|---|---|
| Button press (`:active`) | `90ms` `translateY(3px)` / `4px` + lip collapse | `'click'` |
| Action tile hover / press | Glyph nudge `3px` → `8px` (`0.14s steps(3, end)`) | `'hover'` (80ms throttle) → `'click'` |
| Modal / card open / close | `wh-hop-enter` (`0.62s`) or `wh-card-bounce` (`0.52s`) | `'panelOpen'` / `'panelClose'` |
| Validation error | `wh-error-shake` (`0.28s steps(4, end)`) | `'error'` |
| Copy / toast | `wh-toast` (`4s`) + label swap (`2200ms`) | `'copy'` |
| Peak reward / Perfect | `wh-card-bounce` + `wh-gold-flow` + `wh-shake-hard` + confetti | `'perfect'` / `'newBest'` |

---

## 4. Pixel Art Surfaces, CRT Overlay & Bitmap Icons

### 4.1 Crisp Bitmap `<PixelIcon />` & 4×4 Bayer Dithering

Never use soft rounded icon sets for primary arcade chrome. Render integer-grid bitmaps with `shapeRendering="crispEdges"` and `fill="currentColor"`:

```tsx
export const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
export const bayerThreshold = (x: number, y: number): number => (BAYER_4X4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

export const PIXEL_GLYPHS = {
  arrow:      ["....#....", "...###...", "..#####..", ".#######.", "#########", "....#....", "....#....", "....#....", "....#...."],
  star:       ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", "##...##"],
  diamond:    ["...#...", "..###..", ".#####.", "#######", ".#####.", "..###..", "...#..."],
  check:      ["......#", ".....##", "#...###", "##.##..", ".###...", "..#....", "......."],
  cross:      ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"],
  speakerOn:  ["....##...", "...###.#.", "######..#", "######.#.", "######..#", "...###.#.", "....##..."],
  speakerOff: ["....##...", "...###...", "######.#.", "######..#", "######.#.", "...###...", "....##..."],
} as const; /* + ring, hourglass, book, share, help in assets/WonderhopPrimitives.tsx */

export type PixelGlyphName = keyof typeof PIXEL_GLYPHS;

export function PixelIcon({
  name, px = 2, rotate = 0, className,
}: { name: PixelGlyphName; px?: number; rotate?: 0 | 90 | 180 | 270; className?: string }) {
  const rows = PIXEL_GLYPHS[name];
  return (
    <svg className={className} viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      width={rows[0].length * px} height={rows.length * px} aria-hidden="true"
      focusable="false" shapeRendering="crispEdges" fill="currentColor"
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}>
      {rows.flatMap((row, y) => [...row].map((ch, x) =>
        ch === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null
      ))}
    </svg>
  );
}
```

### 4.2 CRT Overlay Stack (Optional Pixel-Canvas Atmosphere)

```css
.wh-pixel-canvas { image-rendering: pixelated; image-rendering: crisp-edges; display: block; }
.wh-crt { pointer-events: none; position: absolute; inset: 0; z-index: 1; }
.wh-crt-scanlines { --wh-scan-step: 2px; background: repeating-linear-gradient(to bottom, #0000 0, #0000 calc(var(--wh-scan-step)/2), #08060c2b calc(var(--wh-scan-step)/2), #08060c2b var(--wh-scan-step)); mix-blend-mode: multiply; }
.wh-crt-vignette  { background: radial-gradient(85% 70% at 50% 48%, #0000 58%, #06050a4d 88%, #06050a8c 100%); }
.wh-crt-glass     { background: linear-gradient(160deg, #fffaf009, #fffaf000 40%); }
```

---

## 5. Component Recipes — Exact Shapes (CSS + React/TSX)

### 5.1 Core Arcade Component CSS (Full drop-in stylesheet: `assets/wonderhop.css`)

```css
.wh-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }

/* Tactile 3D Buttons (90ms physical lip collapse) */
.wh-btn { appearance: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--wh-font-pixel); letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; border: 1px solid transparent; border-radius: var(--wh-radius-arcade); transition: transform var(--wh-ease-press), box-shadow var(--wh-ease-press), background 0.2s, opacity 0.2s; }
.wh-btn:disabled { opacity: 0.45; cursor: default; }
.wh-btn-cream { background: var(--wh-cream); color: var(--wh-ink-dark); box-shadow: 0 3px 0 var(--wh-cream-shadow); padding: 12px 18px; font-size: 15px; font-weight: 600; }
.wh-btn-cream:active:not(:disabled) { box-shadow: 0 0 0 var(--wh-cream-shadow); transform: translateY(3px); }
.wh-btn-hero { background: var(--wh-cream); color: var(--wh-ink-dark); width: 100%; max-width: var(--wh-col-wide); box-shadow: 0 4px 0 var(--wh-cream-shadow); display: grid; justify-items: center; gap: 2px; padding: 16px 18px 14px; font-size: 24px; font-weight: 600; }
.wh-btn-hero:active:not(:disabled) { box-shadow: 0 0 0 var(--wh-cream-shadow); transform: translateY(4px); }
[data-theme="light"] .wh-btn-cream, [data-theme="light"] .wh-btn-hero { color: #fff6dc; }
.wh-btn-gold { background: var(--wh-gold-gradient); background-size: 300% 100%; border: 2px solid var(--wh-gold-night); color: var(--wh-gold-night); box-shadow: inset 0 -5px 0 var(--wh-gold-dark), 0 3px 0 var(--wh-drop-shadow), 0 0 18px #f4c84a73; padding: 15px 18px 14px; font-size: 19px; font-weight: 700; letter-spacing: 0.06em; animation: 2.6s linear infinite wh-gold-flow; }
.wh-btn-gold:active:not(:disabled) { box-shadow: inset 0 -2px 0 var(--wh-gold-dark), 0 0 18px #f4c84a73; transform: translateY(3px); }
.wh-btn-ghost { border-color: var(--wh-border); color: var(--wh-ink); background: #090d138c; padding: 10px 14px; font-size: 13px; }
.wh-btn-outline { border: 2px solid var(--wh-cream); color: var(--wh-cream); background: #090d1399; box-shadow: 0 3px 0 var(--wh-cream-shadow); padding: 12px 14px; font-size: 14px; font-weight: 600; }
.wh-btn-outline:active:not(:disabled) { box-shadow: 0 0 0 var(--wh-cream-shadow); transform: translateY(3px); }

/* Variant 4 Action Tile (directional pixel nudge + optional invite sheen) */
.wh-tile { position: relative; overflow: hidden; background: var(--wh-tile-bg, #efd9b0); color: var(--wh-tile-ink, #2a1d10); min-height: 106px; border: 2px solid var(--wh-outline); border-radius: var(--wh-radius-arcade); box-shadow: inset 0 -5px 0 var(--wh-tile-shadow, #b89b6c), 0 3px 0 var(--wh-drop-shadow); cursor: pointer; display: grid; align-content: center; justify-items: center; gap: 5px; padding: 12px 10px 13px; text-align: center; transition: transform var(--wh-ease-press), box-shadow var(--wh-ease-press); }
.wh-tile:hover:not(:disabled) { box-shadow: inset 0 -5px 0 var(--wh-tile-shadow), 0 3px 0 var(--wh-drop-shadow), 0 0 0 2px var(--wh-tile-accent); }
.wh-tile:active:not(:disabled) { box-shadow: inset 0 -2px 0 var(--wh-tile-shadow), 0 0 0 var(--wh-drop-shadow); transform: translateY(3px); }
.wh-tile-glyph { display: grid; place-items: center; height: 28px; transition: transform var(--wh-ease-press); }
.wh-tile:hover:not(:disabled) .wh-tile-glyph, .wh-tile:focus-visible .wh-tile-glyph { transform: translate(calc(var(--dx,0px)*3), calc(var(--dy,-1px)*3)); }
.wh-tile:active:not(:disabled) .wh-tile-glyph { transform: translate(calc(var(--dx,0px)*8), calc(var(--dy,-1px)*8)); transition: transform 0.14s steps(3, end); }
.wh-tile-title { font: 600 24px/1 var(--wh-font-pixel); letter-spacing: 0.08em; text-transform: uppercase; }
.wh-tile-sub { font: 400 12px/1.25 var(--wh-font-mono); opacity: 0.85; }
.wh-tile[data-invite="true"]::after { content: ""; pointer-events: none; position: absolute; top: 0; bottom: 0; left: -60%; width: 38%; background: linear-gradient(90deg, #0000, #ffffff8c, #0000); transform: skew(-18deg); animation: 5.5s ease-in-out infinite wh-sheen; }

/* Frosted Panel, Hanging Pendulum Sign, Pips, Toast, Timer, Bar, Notched Ticket, Modal */
.wh-panel { background: var(--wh-panel-bg); border: 1px solid var(--wh-border); backdrop-filter: blur(6px); border-radius: var(--wh-radius-arcade); display: grid; gap: 12px; width: 100%; max-width: var(--wh-col-wide); margin: 0 auto; padding: 16px; }
.wh-panel-hanging { position: relative; isolation: isolate; text-align: center; justify-items: center; transform-origin: 50% -30px; animation: 0.48s ease-out wh-chain-drop, 4.4s linear 0.48s infinite wh-pendulum; }
.wh-panel-hanging::after  { content: ""; pointer-events: none; position: absolute; top: -30px; left: calc(50% - 3px); width: 6px; height: 31px; background: repeating-linear-gradient(#0000 0 1px, #6e6a62 1px 5px, #0000 5px 6px) 0 0/3px 100% no-repeat, repeating-linear-gradient(#45423c 0 3px, #0000 3px 6px) 3px 3px/3px 100% no-repeat; }
.wh-panel-hanging::before { content: ""; pointer-events: none; position: absolute; top: -3px; left: calc(50% - 5px); width: 10px; height: 4px; background: #45423c; }
.wh-pips { display: flex; gap: 4px; padding: 0; margin: 0; list-style: none; }
.wh-pips li { width: 22px; height: 18px; background: #ece6da24; color: var(--wh-on-grade); display: grid; place-items: center; }
.wh-pips li.wh-grade-gold { background: var(--wh-gold-gradient); background-size: 300% 100%; color: var(--wh-gold-night); box-shadow: 0 0 0 1px var(--wh-gold-dark), 0 0 10px #f4c84a8c; animation: 2.6s linear infinite wh-gold-flow, 0.52s steps(5, end) wh-pip-pop; }
.wh-pips li.wh-grade-violet { background: var(--wh-violet-gradient); background-size: 300% 100%; color: var(--wh-violet-night); box-shadow: 0 0 0 1px var(--wh-violet-dark), 0 0 8px #a77be880; animation: 3.2s linear infinite wh-gold-flow, 0.48s steps(5, end) wh-pip-pop; }
.wh-record-banner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; padding: 8px 12px 9px; border: 2px solid var(--wh-gold-night); border-radius: 3px; background: linear-gradient(168deg, #ffeeb0 0%, var(--wh-gold-light) 42%, #f6cf62 100%); box-shadow: inset 0 -3px 0 var(--wh-gold-mid), 0 3px 0 var(--wh-drop-shadow), 0 0 16px #f4c84a66; color: var(--wh-gold-night); font: 600 15px/1.1 var(--wh-font-pixel); text-transform: uppercase; animation: 0.34s ease-out backwards wh-pop; }
.wh-toast { z-index: 40; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border: 2px solid var(--wh-gold); border-radius: var(--wh-radius-arcade); background: #090d13eb; color: var(--wh-gold); font: 600 13px/1 var(--wh-font-pixel); letter-spacing: 0.06em; text-transform: uppercase; box-shadow: 0 3px 0 var(--wh-drop-shadow), 0 0 16px #f4c84a59; animation: 4s both wh-toast; }
.wh-toast[data-tone="error"] { border-color: #f0958a; color: #fff3e8; background: rgba(180,74,66,0.94); }
.wh-timer { width: 100%; height: 4px; background: #ece6da24; overflow: hidden; }
.wh-timer[data-urgent="true"] { background: #d45c4c38; box-shadow: 0 0 10px #d45c4c73; animation: 1s step-end infinite wh-timer-pulse; }
.wh-bar-fill { display: block; height: 100%; background: var(--wh-grade, #ece6da61); transform-origin: 0 50%; animation: 0.6s steps(8, end) both wh-bar-fill; }
.wh-ticket { position: relative; width: min(410px, 100%); background: linear-gradient(180deg, var(--wh-ticket-top), var(--wh-ticket-bottom)); color: var(--wh-ticket-ink); border-radius: var(--wh-radius-ticket); padding: 20px 18px 16px; box-shadow: 0 14px 38px rgba(0,0,0,0.6); display: flex; flex-direction: column; gap: 14px; }
.wh-ticket-divider { position: relative; height: 0; border-top: 2px dashed rgba(43,29,13,0.35); margin: 2px -18px; }
.wh-ticket-divider::before, .wh-ticket-divider::after { content: ""; position: absolute; top: -10px; width: 18px; height: 18px; border-radius: 999px; background: var(--wh-ticket-notch-bg, #141922); }
.wh-ticket-divider::before { left: -9px; } .wh-ticket-divider::after { right: -9px; }
.wh-modal-backdrop { position: fixed; inset: 0; z-index: 60; background: var(--wh-backdrop); display: grid; place-items: center; padding: 16px; }
.wh-sound-slider { cursor: pointer; appearance: none; background: transparent; width: 96px; height: 24px; }
```

### 5.2 React/TSX Component Primitives (Full drop-in + `TicketCard` + hooks in `assets/WonderhopPrimitives.tsx`)

```tsx
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { PixelIcon, type PixelGlyphName } from "./PixelIcon";
import { getVolume, isMuted, playSfx, setMuted, setVolume, unlockAudio } from "./wonderhopAudio";

export type ArcadeButtonVariant = "cream" | "hero" | "gold" | "ghost" | "outline";
export type TileTone = "sky" | "ocean" | "clay" | "teal" | "pine";
const ROT: Record<TileTone, 0 | 90 | 180 | 270> = { sky: 0, ocean: 180, clay: 270, teal: 90, pine: 0 };

export function ArcadeButton({ variant = "cream", sfx = "click", className = "", onClick, children, ...rest }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ArcadeButtonVariant; sfx?: string | false }) {
  return (
    <button type="button" className={`wh-btn wh-btn-${variant} ${className}`.trim()}
      onClick={(e) => { unlockAudio(); if (sfx) playSfx(sfx); onClick?.(e); }} {...rest}>{children}</button>
  );
}

export function ActionTile({ tone, title, subtitle, glyph = "arrow", invite = false, onClick, disabled }:
  { tone: TileTone; title: string; subtitle?: string; glyph?: PixelGlyphName; invite?: boolean; onClick?: () => void; disabled?: boolean }) {
  return (
    <button type="button" disabled={disabled} data-invite={invite ? "true" : undefined} className={`wh-tile wh-tone-${tone}`}
      onMouseEnter={() => { if (!disabled) playSfx("hover"); }}
      onClick={() => { unlockAudio(); playSfx("click"); onClick?.(); }}>
      <span className="wh-tile-glyph"><PixelIcon name={glyph} px={3} rotate={glyph === "arrow" ? ROT[tone] : 0} /></span>
      <span className="wh-tile-title">{title}</span>
      {subtitle && <span className="wh-tile-sub">{subtitle}</span>}
    </button>
  );
}

export function ArcadeToast({ message, tone = "gold" }: { message: string; tone?: "gold" | "error" }) {
  return (
    <div className="wh-toast" data-tone={tone} role="status" aria-live="polite">
      <PixelIcon name={tone === "error" ? "cross" : "star"} px={2} /><span>{message}</span>
    </div>
  );
}

export function ArcadeModal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus(); playSfx("panelOpen");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); playSfx("panelClose"); onClose(); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="wh-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) { playSfx("panelClose"); onClose(); } }}>
      <section className="wh-panel wh-anim-hop" role="dialog" aria-modal="true" aria-label={title}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h2 style={{ margin: 0, font: "600 22px/1.1 var(--wh-font-pixel)", textTransform: "uppercase" }}>{title}</h2>
          <button ref={closeRef} type="button" className="wh-btn wh-btn-ghost" aria-label="Close" onClick={() => { playSfx("panelClose"); onClose(); }}>✕</button>
        </header>
        {children}
      </section>
    </div>
  );
}

export function SoundControl() {
  const [open, setOpen] = useState(false);
  const [muted, setMutedState] = useState(() => isMuted());
  const [volPct, setVolPct] = useState(() => Math.round(getVolume() * 100));
  return (
    <div style={{ position: "relative", display: "inline-flex" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}>
      <button type="button" className="wh-btn wh-btn-ghost" aria-label={muted ? "Unmute sound" : "Mute sound"} aria-pressed={muted}
        onClick={() => { unlockAudio(); const n = !muted; setMuted(n); setMutedState(n); if (!n) playSfx("click"); }}>
        <PixelIcon name={muted || volPct === 0 ? "speakerOff" : "speakerOn"} px={2} />
      </button>
      {open && (
        <div style={{ position: "absolute", top: "100%", right: 0, marginTop: 6, padding: "6px 10px", background: "#0a0e1cd1", border: "1px solid var(--wh-border)", borderRadius: 4 }}>
          <input type="range" min={0} max={100} step={5} value={muted ? 0 : volPct} aria-label="Sound volume"
            className="wh-sound-slider" style={{ "--wh-fill": `${muted ? 0 : volPct}%` } as CSSProperties}
            onChange={(e) => { unlockAudio(); const p = Number(e.target.value); setVolPct(p); setVolume(p / 100); if (p > 0 && muted) { setMuted(false); setMutedState(false); } }} />
        </div>
      )}
    </div>
  );
}
```

---

## 6. Procedural Web Audio Sound Engine (`wonderhopAudio.ts`)

Zero audio files, zero dependencies. Exact Wonderhop signal chain: `pres (0.75 dry, 0.15 rev)` & `loin (0.75*0.35 dry, 1.1 rev)` → `Stereo Reverb (3.2s T60, 18ms predelay, 0.55 return)` → `Master (0.42 * vol^2)` → `Comp1 (-20dB, knee 12, 3:1, 10ms/300ms)` → `Comp2 (-4dB, knee 0, 20:1, 2ms/120ms)` → `destination`. Caps polyphony at `64` voices, throttles `hover` at `80ms`, auto-suspends on hidden tabs. Below is the core 10-SFX synth (see `assets/wonderhopAudio.ts` for all 19 SFX including `type`, `count`, `timerTick`, `timerBeat`, `excellent`, `ok`, `timeout`, `newBest`, `fanfare`):

```ts
const K_MUTE = "wonderhop.muted", K_VOL = "wonderhop.volume", BASE = 0.42, BUS = 0.75, MAX_V = 64, Z = 1e-4;
export type WonderhopSfx = "click" | "hover" | "confirm" | "error" | "copy" | "panelOpen" | "panelClose" | "perfect" | "good" | "miss";
interface A { ctx: AudioContext; noise: AudioBuffer; }
interface B { pres: GainNode; loin: GainNode; }
interface E { ctx: AudioContext; a: A; master: GainNode; b: B; }

let muted = (() => { try { return globalThis.localStorage?.getItem(K_MUTE) === "1"; } catch { return false; } })();
let vol = (() => { try { const n = Number(globalThis.localStorage?.getItem(K_VOL)); return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 1; } catch { return 1; } })();
let voices = 0, lastHover = 0, visBound = false, eng: E | null = null;
const targetG = () => BASE * vol * vol;
const hidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";
const m2f = (m: number) => 440 * 2 ** ((m - 69) / 12);
const stop = (s: AudioScheduledSourceNode, t: number) => { try { s.stop(t); } catch { /* noop */ } };
function reg(s: AudioScheduledSourceNode, ns: AudioNode[]) { voices++; s.onended = () => { voices = Math.max(0, voices - 1); ns.forEach((n) => { try { n.disconnect(); } catch { /* noop */ } }); }; }
function env(p: AudioParam, t: number, g: number, a: number, d: number) {
  p.setValueAtTime(Z, t); p.exponentialRampToValueAtTime(Math.max(Z, g), t + a);
  p.exponentialRampToValueAtTime(Z, t + a + d); p.setValueAtTime(0, t + a + d + 0.005); return t + a + d + 0.01;
}
function tone(a: A, dst: AudioNode, t: number, s: { type?: OscillatorType; f: number; f2?: number; gl?: number; a?: number; d: number; g: number; lp?: number }) {
  if (voices >= MAX_V) return;
  const o = a.ctx.createOscillator(), gn = a.ctx.createGain(), ns: AudioNode[] = [o, gn];
  o.type = s.type ?? "sine"; o.frequency.setValueAtTime(s.f, t);
  if (s.f2 !== undefined) o.frequency.exponentialRampToValueAtTime(s.f2, t + (s.gl ?? s.d));
  const end = env(gn.gain, t, s.g, s.a ?? 0.004, s.d);
  if (s.lp) { const f = a.ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = s.lp; o.connect(f).connect(gn); ns.push(f); } else o.connect(gn);
  gn.connect(dst); o.start(t); stop(o, end); reg(o, ns);
}
function noise(a: A, dst: AudioNode, t: number, s: { type: BiquadFilterType; f: number; f2?: number; q?: number; a: number; r: number; g: number }) {
  if (voices >= MAX_V) return;
  const end = t + s.a + s.r + 0.02, src = a.ctx.createBufferSource(), f = a.ctx.createBiquadFilter(), gn = a.ctx.createGain();
  src.buffer = a.noise; src.loop = true; src.start(t, Math.random() * (a.noise.duration - 0.3)); stop(src, end);
  f.type = s.type; f.Q.value = s.q ?? 1; f.frequency.setValueAtTime(s.f, t);
  if (s.f2 !== undefined) f.frequency.exponentialRampToValueAtTime(s.f2, t + s.a + s.r);
  env(gn.gain, t, s.g, s.a, s.r); src.connect(f).connect(gn).connect(dst); reg(src, [src, f, gn]);
}
function fm(a: A, dst: AudioNode, t: number, midi: number, v: number, p: { r: number; idx: number; id: number; a: number; d: number; g: number }) {
  if (voices >= MAX_V) return;
  const fr = m2f(midi), out = a.ctx.createGain(), end = env(out.gain, t, p.g * v, p.a, p.d);
  const mod = a.ctx.createOscillator(), mg = a.ctx.createGain(), car = a.ctx.createOscillator();
  mod.frequency.value = fr * p.r; mg.gain.setValueAtTime(fr * p.idx, t);
  mg.gain.exponentialRampToValueAtTime(Math.max(0.01, fr * p.idx * 0.02), t + p.id);
  car.frequency.value = fr; car.detune.value = (Math.random() - 0.5) * 6;
  mod.connect(mg).connect(car.frequency); car.connect(out).connect(dst);
  mod.start(t); car.start(t); stop(mod, end); stop(car, end); reg(car, [out, mod, mg, car]);
}
const MAR = { r: 4, idx: 0.7, id: 0.05, a: 0.003, d: 0.6, g: 0.14 };
const CRY = { r: 4, idx: 1.2, id: 0.8, a: 0.004, d: 2.6, g: 0.07 };
const BEL = { r: 3.5, idx: 2, id: 1.4, a: 0.003, d: 3.8, g: 0.06 };
const RHO = { r: 1, idx: 0.9, id: 0.6, a: 0.006, d: 1.9, g: 0.11 };
const SFX: Record<WonderhopSfx, (a: A, b: B, t: number) => void> = {
  click:      (a, b, t) => tone(a, b.pres, t, { type: "triangle", f: 1300, f2: 850, gl: 0.03, a: 0.001, d: 0.04, g: 0.05 }),
  hover:      (a, b, t) => tone(a, b.pres, t, { f: 2400, a: 0.001, d: 0.02, g: 0.012 }),
  confirm:    (a, b, t) => { fm(a, b.pres, t, 81, 0.6, CRY); fm(a, b.pres, t + 0.07, 86, 0.7, CRY); },
  error:      (a, b, t) => { tone(a, b.pres, t, { type: "square", f: 196, d: 0.09, g: 0.05, lp: 900 }); tone(a, b.pres, t + 0.11, { type: "square", f: 185, d: 0.12, g: 0.05, lp: 800 }); },
  copy:       (a, b, t) => { tone(a, b.pres, t, { f: 880, f2: 1320, gl: 0.04, a: 0.002, d: 0.06, g: 0.035 }); tone(a, b.pres, t + 0.08, { f: 1320, a: 0.002, d: 0.08, g: 0.03 }); },
  panelOpen:  (a, b, t) => { noise(a, b.pres, t, { type: "bandpass", f: 600, f2: 2000, a: 0.06, r: 0.12, g: 0.035 }); fm(a, b.pres, t + 0.05, 81, 0.3, MAR); },
  panelClose: (a, b, t) => { noise(a, b.pres, t, { type: "bandpass", f: 2000, f2: 600, a: 0.04, r: 0.12, g: 0.03 }); fm(a, b.pres, t + 0.04, 74, 0.25, MAR); },
  good:       (a, b, t) => { [74, 78, 81].forEach((m, i) => fm(a, b.pres, t + i * 0.08, m, 0.75, MAR)); fm(a, b.pres, t + 0.16, 93, 0.3, CRY); },
  miss:       (a, b, t) => { tone(a, b.pres, t, { type: "triangle", f: m2f(65), a: 0.01, d: 0.16, g: 0.11, lp: 1600 }); tone(a, b.pres, t + 0.17, { type: "triangle", f: m2f(62), f2: m2f(59), gl: 0.4, a: 0.01, d: 0.45, g: 0.11, lp: 1200 }); },
  perfect:    (a, b, t) => {
    tone(a, b.pres, t, { f: 98, f2: 46, gl: 0.35, a: 0.003, d: 0.5, g: 0.16 });
    [74, 78, 81, 86, 90, 93, 98].forEach((m, i) => { const w = t + 0.05 + i * 0.055; fm(a, b.pres, w, m, 0.75, MAR); fm(a, b.pres, w, m + 12, 0.3, CRY); });
    for (const m of [74, 78, 81, 86]) fm(a, b.pres, t + 0.44, m, 0.55, RHO);
    fm(a, b.loin, t + 0.44, 86, 0.5, BEL);
  },
};

function boot(): E | null {
  if (typeof window === "undefined") return null;
  const Ctor = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext
    ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  const ctx = new Ctor(), master = ctx.createGain(), c1 = ctx.createDynamicsCompressor(), c2 = ctx.createDynamicsCompressor();
  master.gain.value = muted ? 0 : targetG();
  c1.threshold.value = -20; c1.knee.value = 12; c1.ratio.value = 3; c1.attack.value = 0.01; c1.release.value = 0.3;
  c2.threshold.value = -4; c2.knee.value = 0; c2.ratio.value = 20; c2.attack.value = 0.002; c2.release.value = 0.12;
  master.connect(c1).connect(c2).connect(ctx.destination);
  const sr = ctx.sampleRate, len = Math.floor(sr * 3.2), pre = Math.floor(sr * 0.018), ir = ctx.createBuffer(2, len, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let sm = 0; for (let i = pre; i < len; i++) { const sec = (i - pre) / sr; sm += (0.85 - (sec / 3.2) * 0.7) * (Math.random() * 2 - 1 - sm); d[i] = sm * Math.exp((-6.9 * sec) / 3.2); } }
  const rev = ctx.createConvolver(), rRet = ctx.createGain(); rev.buffer = ir; rRet.gain.value = 0.55; rev.connect(rRet).connect(master);
  const pres = ctx.createGain(), pS = ctx.createGain(), loin = ctx.createGain(), lD = ctx.createGain(), lS = ctx.createGain();
  pres.gain.value = BUS; pS.gain.value = 0.15; pres.connect(master); pres.connect(pS).connect(rev);
  loin.gain.value = BUS; lD.gain.value = 0.35; lS.gain.value = 1.1; loin.connect(lD).connect(master); loin.connect(lS).connect(rev);
  const nb = ctx.createBuffer(1, Math.floor(sr * 2), sr), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  return { ctx, a: { ctx, noise: nb }, master, b: { pres, loin } };
}
export function unlockAudio(): void {
  if (typeof window === "undefined") return;
  if (!eng) {
    eng = boot(); if (!eng) return;
    if (!visBound && typeof document !== "undefined") { document.addEventListener("visibilitychange", () => { if (!eng) return; if (hidden()) eng.ctx.suspend().catch(() => {}); else if (!muted) eng.ctx.resume().catch(() => {}); }); visBound = true; }
  }
  if (!muted && !hidden() && eng.ctx.state !== "running") eng.ctx.resume().catch(() => {});
}
export function playSfx(name: WonderhopSfx | string, offsetMs = 0): void {
  if (!eng || muted || hidden() || eng.ctx.state === "closed") return;
  if (name === "hover") { const n = performance.now(); if (n - lastHover < 80) return; lastHover = n; }
  const fn = SFX[name as WonderhopSfx]; if (fn) try { fn(eng.a, eng.b, eng.ctx.currentTime + Math.max(0, offsetMs) / 1000); } catch { /* noop */ }
}
export function setMuted(next: boolean): void {
  muted = Boolean(next); try { globalThis.localStorage?.setItem(K_MUTE, muted ? "1" : "0"); } catch { /* noop */ }
  if (!eng) return; const t = eng.ctx.currentTime; eng.master.gain.cancelScheduledValues(t); eng.master.gain.setValueAtTime(eng.master.gain.value, t);
  if (muted) { eng.master.gain.linearRampToValueAtTime(0, t + 0.15); window.setTimeout(() => { if (muted && eng) eng.ctx.suspend().catch(() => {}); }, 200); }
  else { if (!hidden()) eng.ctx.resume().catch(() => {}); eng.master.gain.linearRampToValueAtTime(targetG(), t + 0.3); }
}
export const isMuted = () => muted;
export function setVolume(unit: number): void {
  vol = Math.min(1, Math.max(0, Number.isFinite(unit) ? unit : 1));
  try { globalThis.localStorage?.setItem(K_VOL, String(Math.round(vol * 100) / 100)); } catch { /* noop */ }
  if (eng && !muted) eng.master.gain.setTargetAtTime(targetG(), eng.ctx.currentTime, 0.04);
}
export const getVolume = () => vol;
```

---

## 7. Accessibility, Reduced Motion & Contrast Rules

```css
@media (prefers-reduced-motion: reduce) {
  .wh-anim-hop, .wh-anim-drop, .wh-anim-card, .wh-anim-bounce, .wh-anim-pop,
  .wh-anim-stamp, .wh-anim-error, .wh-anim-shake-max, .wh-panel-hanging,
  .wh-btn-gold, .wh-record-banner, .wh-pips li.wh-grade-gold,
  .wh-pips li.wh-grade-violet, .wh-timer[data-urgent="true"], .wh-bar-fill { animation: none !important; }
  .wh-toast { animation: 4s both wh-toast-fade; }
  .wh-tile[data-invite="true"]::after { display: none !important; }
  .wh-tile-glyph, .wh-btn, .wh-tile { transition: none !important; }
}
```

- **WCAG AA/AAA contrast:** `#ece6da` on `#090e15`/`#090d13c7`; `#141a22` on `#dccfb8`; `#2a1d10` on `#efd9b0`; `#eef6f8` on `#24506a`; `#fff3e8` on `#b4645a`; `#eefaf6` on `#2f6f6a`/`#173a44`; `#2b1d0d` on `#fae58c`/`#f1d168`/`#fff9dc`; `#10161d` on `#f4c84a`/`#a77be8`/`#6ea8e0`/`#6cc58c`.
- **Keyboard & audio:** keep `:focus-visible` (`2px solid var(--wh-focus)`), `role="dialog" aria-modal="true"` + `Escape` + focus return on modals, `aria-live="polite"` on toasts/verdicts, never autoplay before gesture, always expose `<SoundControl />`. Full `usePrefersReducedMotion`, `useCountUp`, and `TicketCard` live in `assets/WonderhopPrimitives.tsx`.

---

## 8. Authoring Rules (Enforcement)

**Do:** use `var(--wh-*)` tokens (dark default + `[data-theme="light"]` mirror); pair `Pixelify Sans` uppercase chrome with `IBM Plex Mono` detail (`tabular-nums` on numbers/timers, `16px` inputs); give primary buttons/tiles `3px–5px` solid bottom lips collapsing in `90ms` on `:active`; combine squash-and-stretch springs (`wh-hop-enter`, `wh-drop-squash`, `wh-card-bounce`) with `steps(N, end)` pixel snaps (`wh-stamp`, `wh-bar-fill`, `wh-error-shake`); use `<PixelIcon />` crisp-edge bitmaps (`shapeRendering="crispEdges"`); unlock Web Audio lazily via `unlockAudio()` and wire restrained `playSfx(...)` cues with mute/volume persistence.

**Do not:** use `rounded-full` or `rounded-2xl` on arcade buttons/panels (`2px` default; `10px` notched ticket only); put blurred shadows (`shadow-lg`) on buttons/tiles; import `lucide-react`/`heroicons` for core arcade chrome; autoplay sound before gesture, omit mute, or fire `wh-shake-hard`/confetti on mundane clicks; animate split letters without `.wh-sr-only` text or omit `@media (prefers-reduced-motion: reduce)`.

---

## 9. Quick-Reference Cheat Sheet

```
SURFACES:  bg #090e15 | canvas #0f1119 | glass #090d13c7 + blur(6px) | border #ece6da33
INK/CTRL:  ink #ece6da | soft #aeb4bb | muted #7c848d | cream #dccfb8 / lip #9e8f74 / ink #141a22 | focus #e4d58a
TILES V4:  sky #efd9b0/#b89b6c/#2a1d10 | ocean #24506a/#12303f/#eef6f8 | clay #b4645a/#7a3a33/#fff3e8
           teal #2f6f6a/#184541/#eefaf6 | pine #173a44/#0b2229/#eefaf6
TIERS:     gold #f4c84a | violet #a77be8 | blue #6ea8e0 | mint #6cc58c | coral #d9675b | slate #7d848e
TICKET:    linear-gradient(180deg,#fae58c,#f1d168) | ink #2b1d0d | CTA #2f200e / lip #170f06
FONTS:     "Pixelify Sans" (400-700, uppercase, 0.06-0.18em) + "IBM Plex Mono" (400-500, 15px body, 16px input)
RADIUS:    2px arcade | 4px CTA/popover | 6px ticket tier | 10px ticket card | press 90ms -> translateY(3px/4px)
SPRINGS:   wh-hop-enter (.62s), wh-drop-squash (.56s), wh-card-bounce (.52s cubic-bezier(.2,1.6,.4,1))
STEPS:     wh-stamp (.38s steps(4,end)), wh-bar-fill (.6s steps(8,end)), wh-error-shake (.28s steps(4,end)),
           wh-shake-hard (.52s steps(12,end)), wh-pendulum (4.4s ±1.6°), wh-gold-flow (2.6s)
SFX:       click | hover | type | confirm | error | copy | panelOpen | panelClose | count | timerTick | timerBeat
           perfect | excellent | good | ok | miss | timeout | newBest | fanfare  (zero files; dual comp + 3.2s rev)
ASSETS:    assets/wonderhop.css | assets/wonderhopAudio.ts | assets/WonderhopPrimitives.tsx
```
