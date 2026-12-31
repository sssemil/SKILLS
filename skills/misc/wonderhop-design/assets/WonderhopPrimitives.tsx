import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import { getVolume, isMuted, playSfx, setMuted, setVolume, unlockAudio } from "./wonderhopAudio";

export const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;

export function bayerThreshold(x: number, y: number): number {
  return (BAYER_4X4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
}

export const PIXEL_GLYPHS = {
  arrow:      ["....#....", "...###...", "..#####..", ".#######.", "#########", "....#....", "....#....", "....#....", "....#...."],
  star:       ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", "##...##"],
  diamond:    ["...#...", "..###..", ".#####.", "#######", ".#####.", "..###..", "...#..."],
  check:      ["......#", ".....##", "#...###", "##.##..", ".###...", "..#....", "......."],
  ring:       ["..###..", ".#...#.", "#.....#", "#.....#", "#.....#", ".#...#.", "..###.."],
  cross:      ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"],
  hourglass:  ["#######", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#######"],
  book:       ["##.....##", "#.#...#.#", "#..#.#..#", "#...#...#", "#...#...#", "#...#...#", "#...#...#", "##.....##"],
  share:      ["......#..", ".....##..", "#...###..", "##.###...", "#####....", ".###.....", ".##......", ".#......."],
  help:       [".#####.", "##...##", ".....##", "....##.", "...##..", "...#...", ".......", "...#..."],
  speakerOn:  ["....##...", "...###.#.", "######..#", "######.#.", "######..#", "...###.#.", "....##..."],
  speakerOff: ["....##...", "...###...", "######.#.", "######..#", "######.#.", "...###...", "....##..."],
} as const;

export type PixelGlyphName = keyof typeof PIXEL_GLYPHS;
export type ArcadeButtonVariant = "cream" | "hero" | "gold" | "ghost" | "outline";
export type TileTone = "sky" | "ocean" | "clay" | "teal" | "pine";

const ROTATION_BY_TONE: Record<TileTone, 0 | 90 | 180 | 270> = {
  sky: 0, ocean: 180, clay: 270, teal: 90, pine: 0,
};

export function PixelIcon({
  name, px = 2, rotate = 0, className,
}: { name: PixelGlyphName; px?: number; rotate?: 0 | 90 | 180 | 270; className?: string }) {
  const rows = PIXEL_GLYPHS[name];
  const w = rows[0].length;
  const h = rows.length;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      width={w * px}
      height={h * px}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      fill="currentColor"
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
      )}
    </svg>
  );
}

export function ArcadeButton({
  variant = "cream", sfx = "click", className = "", onClick, children, ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ArcadeButtonVariant; sfx?: string | false }) {
  return (
    <button
      type="button"
      className={`wh-btn wh-btn-${variant} ${className}`.trim()}
      onClick={(e) => { unlockAudio(); if (sfx) playSfx(sfx); onClick?.(e); }}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ActionTile({
  tone, title, subtitle, glyph = "arrow", invite = false, onClick, disabled,
}: { tone: TileTone; title: string; subtitle?: string; glyph?: PixelGlyphName; invite?: boolean; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      data-invite={invite ? "true" : undefined}
      className={`wh-tile wh-tone-${tone}`}
      onMouseEnter={() => { if (!disabled) playSfx("hover"); }}
      onClick={() => { unlockAudio(); playSfx("click"); onClick?.(); }}
    >
      <span className="wh-tile-glyph">
        <PixelIcon name={glyph} px={3} rotate={glyph === "arrow" ? ROTATION_BY_TONE[tone] : 0} />
      </span>
      <span className="wh-tile-title">{title}</span>
      {subtitle && <span className="wh-tile-sub">{subtitle}</span>}
    </button>
  );
}

export function ArcadeModal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    playSfx("panelOpen");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); playSfx("panelClose"); onClose(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onClose]);

  return (
    <div className="wh-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) { playSfx("panelClose"); onClose(); } }}>
      <section className="wh-panel wh-anim-hop" role="dialog" aria-modal="true" aria-label={title}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h2 style={{ margin: 0, fontFamily: "var(--wh-font-pixel)", fontSize: 22, letterSpacing: "0.08em", textTransform: "uppercase" }}>{title}</h2>
          <button ref={closeRef} type="button" className="wh-btn wh-btn-ghost" aria-label="Close" onClick={() => { playSfx("panelClose"); onClose(); }}>✕</button>
        </header>
        {children}
      </section>
    </div>
  );
}

export function ArcadeToast({ message, tone = "gold" }: { message: string; tone?: "gold" | "error" }) {
  return (
    <div className="wh-toast" data-tone={tone} role="status" aria-live="polite">
      <PixelIcon name={tone === "error" ? "cross" : "star"} px={2} />
      <span>{message}</span>
    </div>
  );
}

export interface TicketTierOption { id: string; label: string; detail: string; price: string; cadence: string; }

export function TicketCard({
  title, tiers, selectedId, onSelect, ctaLabel, onCta, footnote,
}: { title: string; tiers: TicketTierOption[]; selectedId: string; onSelect: (id: string) => void; ctaLabel: string; onCta: () => void; footnote?: string }) {
  return (
    <section className="wh-ticket wh-anim-hop" aria-label={title}>
      <h2 style={{ margin: 0, fontFamily: "var(--wh-font-pixel)", fontSize: 28, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>{title}</h2>
      <div className="wh-ticket-divider" aria-hidden="true" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {tiers.map((tier) => {
          const active = tier.id === selectedId;
          return (
            <button key={tier.id} type="button" className="wh-ticket-tier" aria-pressed={active} onClick={() => { unlockAudio(); playSfx("click"); onSelect(tier.id); }}>
              <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>{active ? "▣" : "□"}</span>
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <strong style={{ fontSize: 15 }}>{tier.label}</strong>
                <small style={{ fontSize: 11, color: "var(--wh-ticket-muted)" }}>{tier.detail}</small>
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 2, textAlign: "right" }}>
                <strong style={{ fontFamily: "var(--wh-font-pixel)", fontSize: 22, lineHeight: 1 }}>{tier.price}</strong>
                <small style={{ fontSize: 11, color: "var(--wh-ticket-muted)" }}>{tier.cadence}</small>
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" className="wh-ticket-cta" onClick={() => { unlockAudio(); playSfx("confirm"); onCta(); }}>{ctaLabel}</button>
      {footnote && <p style={{ margin: 0, textAlign: "center", fontSize: 11, color: "var(--wh-ticket-muted)" }}>{footnote}</p>}
    </section>
  );
}

export function SoundControl() {
  const [open, setOpen] = useState(false);
  const [muted, setMutedState] = useState<boolean>(() => isMuted());
  const [volPct, setVolPct] = useState<number>(() => Math.round(getVolume() * 100));

  return (
    <div
      style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4 }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}
    >
      <button
        type="button"
        className="wh-btn wh-btn-ghost"
        aria-label={muted ? "Unmute sound" : "Mute sound"}
        aria-pressed={muted}
        onClick={() => { unlockAudio(); const next = !muted; setMuted(next); setMutedState(next); if (!next) playSfx("click"); }}
      >
        <PixelIcon name={muted || volPct === 0 ? "speakerOff" : "speakerOn"} px={2} />
      </button>
      {open && (
        <div style={{ position: "absolute", top: "100%", right: 0, marginTop: 6, padding: "6px 10px", background: "#0a0e1cd1", border: "1px solid var(--wh-border)", borderRadius: 4 }}>
          <input
            type="range" min={0} max={100} step={5} value={muted ? 0 : volPct} aria-label="Sound volume"
            className="wh-sound-slider" style={{ "--wh-fill": `${muted ? 0 : volPct}%` } as CSSProperties}
            onChange={(e) => {
              unlockAudio();
              const nextPct = Number(e.target.value);
              setVolPct(nextPct);
              setVolume(nextPct / 100);
              if (nextPct > 0 && muted) { setMuted(false); setMutedState(false); }
            }}
          />
        </div>
      )}
    </div>
  );
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
  );
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function useCountUp(target: number, reduced: boolean, delayMs = 180, durationMs = 700, roundTo = 5): { value: number; done: boolean } {
  const [value, setValue] = useState(reduced ? target : 0);
  const [done, setDone] = useState(reduced || target <= 0);
  useEffect(() => {
    if (reduced || target <= 0) { setValue(target); setDone(true); return; }
    let cancelled = false;
    let raf = 0;
    setValue(0); setDone(false);
    const start = performance.now() + delayMs;
    const tick = (now: number) => {
      if (cancelled) return;
      const t = Math.max(0, Math.min(1, (now - start) / durationMs));
      if (t >= 1) { setValue(target); setDone(true); return; }
      setValue(Math.min(target, Math.round((target * (1 - Math.pow(1 - t, 3))) / roundTo) * roundTo));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  }, [target, reduced, delayMs, durationMs, roundTo]);
  return { value, done };
}
