"use client";
/**
 * Corbel — Sales & Performance Analytics Dashboard
 * Integrated for GramSetu stats views (Seller Hub & Delivery Network).
 */

import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  Clock,
  Download,
  Info,
  Moon,
  Sun,
} from "lucide-react";

export type CorbelPalette = "mono" | "pastel" | "ocean" | "sage";
export type CorbelTheme = "light" | "dark";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
const BACK: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CORBEL_STYLE = `
.cb{
  --cb-bg:transparent;--cb-glass:rgba(255,255,255,.72);--cb-glass-2:rgba(255,255,255,.86);--cb-glass-3:#ffffff;--cb-rim:rgba(20,32,42,.1);
  --cb-float:#fbfcfd;--cb-surface:#fbfcfd;--cb-surface-2:rgba(255,255,255,.65);
  --cb-well:rgba(20,32,42,.06);--cb-line:rgba(20,32,42,.09);--cb-line-2:rgba(20,32,42,.18);
  --cb-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 18px 36px -26px rgba(28,60,82,.22);
  --cb-shadow-pop:0 20px 44px -16px rgba(20,40,56,.3),0 2px 6px rgba(20,40,56,.08);
  --cb-text:#14202a;--cb-muted:#4c5a65;--cb-faint:#5f6d78;
  --cb-primary:#2a6f9a;--cb-primary-2:#8ec3ea;--cb-primary-ink:#1d5578;--cb-primary-soft:#d6e8f5;
  --cb-pill:#14202a;--cb-on-pill:#f3f7f8;
  --cb-sky:#a9d2f1;--cb-mint:#a7e1ca;--cb-coral:#f6b4a3;--cb-lemon:#f1e08f;
  --cb-ocean:#1f4d6a;--cb-oc-1:#a9d2f1;--cb-oc-2:#a7e1ca;--cb-oc-3:#f1e08f;
  --cb-c1:#2a6f9a;--cb-c2:#8ec3ea;--cb-c3:#2f9a7e;--cb-c4:#df7659;--cb-c5:#cf9426;
  --cb-hatch:rgba(42,111,154,.22);--cb-hatch-bg:rgba(42,111,154,.05);
  --cb-heat-0:#e3ebef;--cb-heat-1:#cbe1f0;--cb-heat-2:#98c5e5;--cb-heat-3:#5a9bc8;--cb-heat-4:#2a6f9a;
  --cb-up:#22735c;--cb-up-soft:#d5eee4;--cb-down:#b1412a;--cb-down-soft:#f8e1da;
  --cb-sea:#1b6e78;--cb-sea-soft:#d3ecee;
  color-scheme:light;color:var(--cb-text);
  font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased;
}
.cb[data-theme="dark"]{
  --cb-glass:rgba(23,33,41,.92);--cb-glass-2:rgba(32,45,56,.9);--cb-glass-3:#24323d;--cb-rim:rgba(255,255,255,.1);
  --cb-float:#1a242b;--cb-surface:#172129;--cb-surface-2:rgba(255,255,255,.06);
  --cb-well:rgba(255,255,255,.08);--cb-line:rgba(255,255,255,.1);--cb-line-2:rgba(255,255,255,.18);
  --cb-shadow:0 1px 0 rgba(255,255,255,.05) inset,0 24px 48px -30px rgba(0,0,0,.7);
  --cb-shadow-pop:0 24px 60px -18px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.08);
  --cb-text:#e8eef1;--cb-muted:#b5c0c7;--cb-faint:#94a1aa;
  --cb-primary:#79b6e3;--cb-primary-2:#a9d2f1;--cb-primary-ink:#a9d2f1;--cb-primary-soft:rgba(121,182,227,.15);
  --cb-pill:#e8eef1;--cb-on-pill:#0f171c;--cb-ocean:#24597a;
  --cb-c1:#79b6e3;--cb-c2:#b8daf3;--cb-c3:#5fcaa8;--cb-c4:#f09a82;--cb-c5:#e7b552;
  --cb-hatch:rgba(140,195,235,.26);--cb-hatch-bg:rgba(140,195,235,.06);
  --cb-heat-0:#172128;--cb-heat-1:#1d3a50;--cb-heat-2:#27597b;--cb-heat-3:#3e83b4;--cb-heat-4:#8ec3ea;
  --cb-up:#6fd3b0;--cb-up-soft:rgba(111,211,176,.13);--cb-down:#f2937c;--cb-down-soft:rgba(242,147,124,.13);
  --cb-sea:#6ccbd3;--cb-sea-soft:rgba(108,203,211,.13);
  color-scheme:dark;
}
.cb[data-palette="mono"]{
  --cb-glass:rgba(255,255,255,.82);--cb-glass-2:rgba(255,255,255,.94);--cb-glass-3:#ffffff;--cb-rim:rgba(17,17,17,.14);
  --cb-float:#fcfcfb;--cb-surface:#fcfcfb;
  --cb-well:rgba(17,17,17,.06);--cb-line:rgba(17,17,17,.1);--cb-line-2:rgba(17,17,17,.2);
  --cb-text:#121212;--cb-muted:#4f4f4c;--cb-faint:#636360;
  --cb-primary:#121212;--cb-primary-2:#a3a39e;--cb-primary-ink:#121212;--cb-primary-soft:#e4e4e1;
  --cb-pill:#121212;--cb-on-pill:#f6f6f4;
  --cb-sky:#121212;--cb-mint:#ffffff;--cb-lemon:#e2e2de;--cb-coral:#d2d2cd;
  --cb-ocean:#121212;--cb-oc-1:#ffffff;--cb-oc-2:#8e8e89;--cb-oc-3:#cfcfca;
  --cb-c1:#121212;--cb-c2:#b4b4af;--cb-c3:#6a6a66;--cb-c4:#8e8e89;--cb-c5:#c8c8c3;
  --cb-hatch:rgba(0,0,0,.16);--cb-hatch-bg:rgba(0,0,0,.035);
  --cb-heat-0:#e8e8e5;--cb-heat-1:#d0d0cc;--cb-heat-2:#a6a6a1;--cb-heat-3:#696965;--cb-heat-4:#121212;
  --cb-sea:#3f3f3c;--cb-sea-soft:#e4e4e1;
}
.cb[data-palette="mono"][data-theme="dark"]{
  --cb-glass:rgba(24,24,24,.94);--cb-glass-2:rgba(36,36,36,.92);--cb-glass-3:#242424;--cb-rim:rgba(255,255,255,.12);
  --cb-float:#1a1a1a;--cb-surface:#161616;
  --cb-well:rgba(255,255,255,.08);--cb-line:rgba(255,255,255,.1);--cb-line-2:rgba(255,255,255,.18);
  --cb-text:#ededeb;--cb-muted:#b5b5b0;--cb-faint:#94948f;
  --cb-primary:#ededeb;--cb-primary-2:#6c6c68;--cb-primary-ink:#ffffff;--cb-primary-soft:rgba(255,255,255,.12);
  --cb-pill:#ededeb;--cb-on-pill:#111111;
  --cb-sky:#f0f0ee;--cb-mint:#d6d6d2;--cb-lemon:#c2c2bd;--cb-coral:#ababa6;--cb-ocean:#222222;
  --cb-c1:#ededeb;--cb-c2:#6c6c68;--cb-c3:#a9a9a5;--cb-c4:#8e8e8a;--cb-c5:#c4c4bf;
  --cb-hatch:rgba(255,255,255,.2);--cb-hatch-bg:rgba(255,255,255,.04);
  --cb-heat-0:#1a1a1a;--cb-heat-1:#2e2e2e;--cb-heat-2:#4c4c4a;--cb-heat-3:#8a8a86;--cb-heat-4:#ededeb;
  --cb-sea:#c4c4bf;--cb-sea-soft:rgba(255,255,255,.1);
}
.cb[data-palette="ocean"]{
  --cb-sky:#9fcbef;--cb-mint:#9fdce0;--cb-lemon:#cfe3f5;--cb-coral:#8fc6d6;
  --cb-ocean:#173f5f;--cb-oc-1:#9fcbef;--cb-oc-2:#9fdce0;--cb-oc-3:#ffffff;
}
.cb[data-palette="ocean"][data-theme="dark"]{
  --cb-ocean:#1e4c70;
}
.cb[data-palette="sage"]{
  --cb-primary:#14532d;--cb-primary-2:#86efac;--cb-primary-ink:#14532d;--cb-primary-soft:#dcfce7;
  --cb-sky:#bfe0c4;--cb-mint:#a9dcc6;--cb-lemon:#ece2a8;--cb-coral:#e9c9a7;
  --cb-ocean:#14532d;--cb-oc-1:#bfe0c4;--cb-oc-2:#ece2a8;--cb-oc-3:#ffffff;
  --cb-c1:#14532d;--cb-c2:#86c29d;--cb-c3:#3f7d58;--cb-c4:#c2410c;--cb-c5:#b45309;
  --cb-hatch:rgba(20,83,45,.22);--cb-hatch-bg:rgba(20,83,45,.05);
  --cb-heat-0:#e5ebe3;--cb-heat-1:#cfe5d6;--cb-heat-2:#9fcbb0;--cb-heat-3:#5f9e7c;--cb-heat-4:#14532d;
}
.cb[data-palette="sage"][data-theme="dark"]{
  --cb-primary:#8fd1ad;--cb-primary-2:#b9e3c8;--cb-primary-ink:#b9e3c8;--cb-primary-soft:rgba(143,209,173,.15);--cb-ocean:#1e4d34;
  --cb-c1:#8fd1ad;--cb-c2:#c9e8d3;--cb-c3:#a6d36f;--cb-c4:#f0a576;--cb-c5:#e7c159;
  --cb-hatch:rgba(150,215,175,.26);--cb-hatch-bg:rgba(150,215,175,.06);
  --cb-heat-0:#151d18;--cb-heat-1:#1d3a2b;--cb-heat-2:#295c43;--cb-heat-3:#3f8d64;--cb-heat-4:#8fd1ad;
}
.cb-muted{color:var(--cb-muted)}.cb-faint{color:var(--cb-faint)}
.cb-pane{position:relative;min-width:0;border-radius:22px;background:var(--cb-glass);box-shadow:inset 0 0 0 1px var(--cb-rim),var(--cb-shadow)}
.cb-well{background:var(--cb-well)}
.cb-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:0 16px;border-radius:999px;background:var(--cb-glass-2);box-shadow:inset 0 0 0 1px var(--cb-line-2);font-weight:600;font-size:13.5px;white-space:nowrap;cursor:pointer;transition:background-color .2s,color .2s}
.cb-btn:hover{background:var(--cb-glass-3)}
.cb-btn-ink{background:var(--cb-pill);color:var(--cb-on-pill);box-shadow:none}
.cb-btn-ink:hover{opacity:.92}
.cb-delta{display:inline-flex;align-items:center;gap:2px;height:20px;padding:0 7px 0 5px;border-radius:999px;background:var(--cb-up-soft);color:var(--cb-up);font-size:11px;font-weight:700}
.cb-delta.is-down{background:var(--cb-down-soft);color:var(--cb-down)}
.cb-delta.is-down svg{transform:rotate(180deg)}
.cb-tile{
  --cb-text:#14202a;--cb-muted:rgba(20,32,42,.78);--cb-faint:rgba(20,32,42,.7);
  --cb-well:rgba(20,32,42,.08);--cb-line:rgba(20,32,42,.12);--cb-line-2:rgba(20,32,42,.22);
  --cb-surface:rgba(255,255,255,.78);--cb-up:#1b5e4a;--cb-up-soft:rgba(255,255,255,.62);--cb-down:#8f3220;--cb-down-soft:rgba(255,255,255,.62);
  --cb-primary:#14202a;--cb-primary-ink:#14202a;--cb-c1:#14202a;--cb-c2:rgba(20,32,42,.34);--cb-c3:#14202a;--cb-rim:rgba(255,255,255,.45);
  color:var(--cb-text);border-radius:22px;box-shadow:inset 0 0 0 1px rgba(20,32,42,.08);
}
.cb-sky{background:var(--cb-sky)}.cb-mint{background:var(--cb-mint)}.cb-lemon{background:var(--cb-lemon)}.cb-coral{background:var(--cb-coral)}
.cb-ocean,.cb[data-palette="mono"]:not([data-theme="dark"]) .cb-sky{
  --cb-text:#f3f7f8;--cb-muted:rgba(243,247,248,.82);--cb-faint:rgba(243,247,248,.74);
  --cb-well:rgba(255,255,255,.14);--cb-line:rgba(255,255,255,.14);--cb-line-2:rgba(255,255,255,.26);
  --cb-surface:var(--cb-ocean);--cb-up:#8fe3c4;--cb-up-soft:rgba(143,227,196,.16);--cb-down:#ffb3a1;--cb-down-soft:rgba(255,179,161,.16);
  --cb-primary:#f3f7f8;--cb-primary-ink:#f3f7f8;--cb-c1:var(--cb-oc-1);--cb-c2:var(--cb-oc-2);--cb-c4:var(--cb-oc-3);--cb-rim:rgba(255,255,255,.1);
  color:var(--cb-text);
}
.cb-ocean{background:var(--cb-ocean);border-radius:22px}
.cb-hatch{background:repeating-linear-gradient(-45deg,var(--cb-hatch) 0 2px,transparent 2px 7px),var(--cb-hatch-bg)}
.cb-hatch-fc{border:1.5px dashed color-mix(in srgb,var(--cb-primary) 50%,transparent);background:repeating-linear-gradient(-45deg,color-mix(in srgb,var(--cb-hatch) 55%,transparent) 0 2px,transparent 2px 7px)}
.cb-lens{background:linear-gradient(180deg,var(--cb-primary-2),var(--cb-primary) 40%,var(--cb-primary-ink));box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.cb-lens.is-fc{background:repeating-linear-gradient(-45deg,rgba(255,255,255,.28) 0 2px,transparent 2px 7px),linear-gradient(180deg,var(--cb-primary-2),var(--cb-primary))}
.cb-tip{background:var(--cb-pill);color:var(--cb-on-pill);box-shadow:var(--cb-shadow-pop)}
.cb-tip .is-up{color:#5ee6b4}.cb-tip .is-down{color:#ff9ea2}
.cb[data-theme="dark"] .cb-tip .is-up{color:#08775a}.cb[data-theme="dark"] .cb-tip .is-down{color:#c22d34}
`;

const fillY = (v: number, max: number) => (1 - Math.min(1, v / Math.max(1, max))) * 100;
const fmtNum = (n: number) => Math.round(n).toLocaleString("en-IN");

function Count({
  value,
  format,
  duration = 1.1,
  delay = 0,
  className,
}: {
  value: number;
  format: (n: number) => string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const c = animate(mv, value, { duration, delay, ease: [0.33, 1, 0.68, 1] });
    return () => c.stop();
  }, [value, duration, delay, reduce, mv]);
  return <motion.span className={className}>{text}</motion.span>;
}

function Delta({ v, points = false }: { v: number; points?: boolean }) {
  const down = v < 0;
  const txt = points
    ? `${Math.abs(v * 100).toFixed(1)} pt`
    : `${Math.abs(v * 100).toFixed(1)}%`;
  return (
    <span className={`cb-delta ${down ? "is-down" : ""}`}>
      <ArrowUp size={12} strokeWidth={2.4} aria-hidden="true" />
      <span className="sr-only">{down ? "down " : "up "}</span>
      {txt}
    </span>
  );
}

function InfoDot({ text }: { text: string }) {
  return (
    <span
      className="cb-faint inline-grid place-items-center rounded-full"
      tabIndex={0}
      role="note"
      aria-label={text}
      title={text}
    >
      <Info size={14} aria-hidden="true" />
    </span>
  );
}

function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
  small = false,
}: {
  items: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  small?: boolean;
}) {
  const i = Math.max(0, items.findIndex((x) => x.id === value));
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    const next = items[n];
    if (!next) return;
    onChange(next.id);
    const btn = e.currentTarget.querySelectorAll("button")[n];
    btn?.focus();
  };
  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={onKey}
      className="cb-well relative inline-grid auto-cols-fr grid-flow-col rounded-full p-[3px]"
    >
      <span
        className="pointer-events-none absolute inset-y-[3px] left-[3px]"
        style={{ width: `calc((100% - 6px) / ${items.length})` }}
        aria-hidden="true"
      >
        <motion.span
          className="block h-full rounded-full bg-[var(--cb-glass-3)] shadow-[0_2px_8px_rgba(20,40,56,.1)]"
          initial={false}
          animate={{ x: `${i * 100}%` }}
          transition={{ duration: 0.5, ease: EXPO }}
        />
      </span>
      {items.map((it) => {
        const on = it.id === value;
        return (
          <button
            key={it.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(it.id)}
            className={`relative z-[1] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold cursor-pointer transition-colors ${
              small ? "h-7 px-[11px] text-xs" : "h-8 px-3.5 text-[12.5px]"
            } ${on ? "" : "cb-muted hover:text-[var(--cb-text)]"}`}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

function Land({
  i = 0,
  className = "",
  children,
  label,
}: {
  i?: number;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <motion.section
      aria-label={label}
      className={className}
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: EXPO, delay: 0.05 + i * 0.06 }}
    >
      {children}
    </motion.section>
  );
}

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      if (e) setSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function MiniBars({ values, delay }: { values: number[]; delay: number }) {
  const max = Math.max(1, ...values);
  return (
    <span className="flex h-[42px] items-stretch gap-[5px]">
      {values.map((v, i) => (
        <span key={i} className="cb-well relative w-[13px] overflow-hidden rounded-[5px]">
          <motion.span
            className="absolute inset-0 rounded-[5px]"
            style={{ background: i === values.length - 1 ? "var(--cb-primary)" : "var(--cb-c2)" }}
            initial={{ y: "100%" }}
            animate={{ y: `${fillY(v * 0.92, max)}%` }}
            transition={{ duration: 1, ease: EXPO, delay: delay + i * 0.08 }}
          />
        </span>
      ))}
    </span>
  );
}

function Spark({ pts, delay }: { pts: number[]; delay: number }) {
  const id = useId().replace(/:/g, "");
  const safePts = pts.length >= 2 ? pts : [1, 2, 2.4, 2.8, 3.2, 3.6];
  const lo = Math.min(...safePts) * 0.85;
  const hi = Math.max(...safePts, lo + 1);
  const xy = safePts.map(
    (v, i) => [4 + i * (76 / (safePts.length - 1)), 34 - ((v - lo) / (hi - lo)) * 28] as const
  );
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const end = xy[xy.length - 1] ?? [80, 20];
  return (
    <svg viewBox="0 0 84 40" className="h-10 w-[84px] overflow-visible">
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0.28 }} />
          <stop offset="1" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L80 40 L4 40 Z`}
        fill={`url(#${id}g)`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: delay + 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--cb-c1)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: IN_OUT, delay }}
      />
      <motion.circle
        cx={end[0]}
        cy={end[1]}
        r={3.2}
        fill="var(--cb-surface)"
        stroke="var(--cb-c1)"
        strokeWidth={2.2}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: BACK, delay: delay + 1.0 }}
      />
    </svg>
  );
}

function MiniRing({ share, delay }: { share: number; delay: number }) {
  const clamped = Math.max(0.05, Math.min(1, share));
  return (
    <span className="relative h-[46px] w-[46px]">
      <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
        <circle cx="22" cy="22" r="17" fill="none" strokeWidth={5} stroke="var(--cb-well)" />
        <motion.circle
          cx="22"
          cy="22"
          r="17"
          fill="none"
          strokeWidth={5}
          stroke="var(--cb-c3)"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: clamped }}
          transition={{ duration: 1.3, ease: IN_OUT, delay }}
        />
      </svg>
      <b className="absolute inset-0 grid place-items-center text-[11px] font-semibold">
        <Count value={clamped * 100} format={(n) => `${Math.round(n)}%`} duration={1.3} delay={delay} />
      </b>
    </span>
  );
}

function Equaliser({ values, delay }: { values: number[]; delay: number }) {
  return (
    <span className="flex h-[42px] items-stretch gap-[3px]">
      {values.map((v, i) => (
        <span key={i} className="cb-well relative w-[5px] overflow-hidden rounded-[3px]">
          <motion.span
            className="absolute inset-0 rounded-[3px]"
            style={{ background: i === values.length - 1 ? "var(--cb-primary)" : "var(--cb-c2)" }}
            initial={{ y: "100%" }}
            animate={{ y: `${fillY(v, 1)}%` }}
            transition={{ duration: 0.85, ease: EXPO, delay: delay + i * 0.04 }}
          />
        </span>
      ))}
    </span>
  );
}

const TICKS = 31;
const GAUGE_ARC = "M30 125 A90 90 0 0 1 210 125";
const TICK_LINES = Array.from({ length: TICKS }, (_, i) => {
  const a = Math.PI - (i / (TICKS - 1)) * Math.PI;
  const r1 = 104,
    r2 = i % 5 === 0 ? 113 : 109;
  return {
    x1: 120 + r1 * Math.cos(a),
    y1: 125 - r1 * Math.sin(a),
    x2: 120 + r2 * Math.cos(a),
    y2: 125 - r2 * Math.sin(a),
  };
});

function Gauge({ score, scoreD }: { score: number; scoreD: number }) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const v = useMotionValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (reduce) {
      v.set(score);
      return;
    }
    const c = animate(v, score, { duration: 1.5, delay: first.current ? 0.35 : 0, ease: IN_OUT });
    first.current = false;
    return () => c.stop();
  }, [score, reduce, v]);
  const len = useTransform(v, (x) => x / 100);
  const kx = useTransform(v, (x) => 120 + 90 * Math.cos(Math.PI - (x / 100) * Math.PI));
  const ky = useTransform(v, (x) => 125 - 90 * Math.sin(Math.PI - (x / 100) * Math.PI));
  const txt = useTransform(v, (x) => String(Math.round(x)));
  const [lit, setLit] = useState(-1);
  useMotionValueEvent(v, "change", (x) => {
    const n = x > 0.5 ? Math.round((x / 100) * (TICKS - 1)) : -1;
    setLit((p) => (p === n ? p : n));
  });
  return (
    <div className="relative mx-auto mt-0.5 w-full max-w-[280px]">
      <svg
        viewBox="0 0 240 136"
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`Score ${score} of 100`}
      >
        <defs>
          <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" style={{ stopColor: "var(--cb-c2)" }} />
            <stop offset=".55" style={{ stopColor: "var(--cb-c1)" }} />
            <stop offset="1" style={{ stopColor: "var(--cb-c4)" }} />
          </linearGradient>
        </defs>
        <g>
          {TICK_LINES.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke="var(--cb-primary)"
              strokeWidth={2}
              strokeLinecap="round"
              style={{ opacity: i <= lit ? 0.85 : 0.14, transition: "opacity .25s" }}
            />
          ))}
        </g>
        <path
          d={GAUGE_ARC}
          fill="none"
          stroke="var(--cb-well)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <motion.path
          d={GAUGE_ARC}
          fill="none"
          stroke={`url(#${id}g)`}
          strokeWidth={16}
          strokeLinecap="round"
          style={{ pathLength: len }}
        />
        <motion.circle
          r={10}
          cx={kx}
          cy={ky}
          fill="var(--cb-surface)"
          stroke="var(--cb-primary)"
          strokeWidth={3}
        />
        <motion.circle r={4} cx={kx} cy={ky} fill="var(--cb-primary)" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 grid justify-items-center gap-0.5">
        <p className="flex items-center gap-1.5">
          <motion.b className="text-[34px] font-semibold leading-none tracking-[-0.035em]">{txt}</motion.b>
          <span className={`cb-delta ${scoreD < 0 ? "is-down" : ""}`}>
            <ArrowUp size={12} strokeWidth={2.4} aria-hidden="true" />
            {scoreD >= 0 ? "+" : "−"}
            {Math.abs(scoreD)}
          </span>
        </p>
        <small className="cb-faint text-xs">of 100 points</small>
      </div>
    </div>
  );
}

export interface CorbelBarDatum {
  label: string;
  value: number;
  prevValue: number;
  countLabel: string;
  countValue: number;
  forecast?: boolean;
}

function InteractiveBarChart({
  title,
  infoText,
  seriesCur,
  seriesPrev,
  formatVal,
  formatAxis,
  yearLabels,
}: {
  title: string;
  infoText: string;
  seriesCur: CorbelBarDatum[];
  seriesPrev: CorbelBarDatum[];
  formatVal: (n: number) => string;
  formatAxis: (n: number) => string;
  yearLabels: [string, string];
}) {
  const [year, setYear] = useState<"cur" | "prev">("cur");
  const defaultIdx = useMemo(() => {
    const idx = seriesCur.reduce((last, item, i) => (!item.forecast ? i : last), 0);
    return Math.max(0, idx);
  }, [seriesCur]);

  const [pinned, setPinned] = useState(defaultIdx);
  const [shown, setShown] = useState(defaultIdx);
  const [capKey, setCapKey] = useState(0);
  const [entered, setEntered] = useState(false);
  const [plotRef, plot] = useSize<HTMLDivElement>();
  const colsRef = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), reduce ? 0 : 1100);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const data = year === "cur" ? seriesCur : seriesPrev;
  const maxRaw = Math.max(10, ...seriesCur.map((d) => d.value), ...seriesPrev.map((d) => d.value));
  const max = Math.ceil((maxRaw * 1.15) / 4) * 4;
  const done = data.filter((d) => !d.forecast);
  const avg = done.reduce((a, b) => a + b.value, 0) / Math.max(1, done.length);
  const total = done.reduce((a, b) => a + b.value, 0);
  const item = data[shown] ?? data[0];
  const prevItem = seriesPrev[shown] ?? seriesPrev[0];
  const yoy =
    year === "cur" && prevItem && prevItem.value > 0
      ? (item.value - prevItem.value) / prevItem.value
      : null;

  const H = plot.h || 232;
  const barTop = (H * fillY(item?.value ?? 0, max)) / 100;
  const tipY = Math.max(-10, barTop - 92);
  const colCount = data.length;

  const nearest = (x: number) => {
    const box = colsRef.current?.getBoundingClientRect();
    if (!box || !box.width) return shown;
    return Math.max(0, Math.min(colCount - 1, Math.floor(((x - box.left) / box.width) * colCount)));
  };

  const onKey = (i: number) => (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const n =
      e.key === "ArrowRight"
        ? i + 1
        : e.key === "ArrowLeft"
          ? i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? colCount - 1
              : -1;
    if (n < 0 || n >= colCount) return;
    e.preventDefault();
    setPinned(n);
    setShown(n);
    btns.current[n]?.focus();
  };

  const glide = entered ? { duration: 0.5, ease: EXPO } : { duration: 0.65, ease: EXPO, delay: 1.0 };

  return (
    <>
      <header className="mb-3.5 flex min-h-8 flex-wrap items-center gap-x-2.5 gap-y-1">
        <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
          {title} <InfoDot text={infoText} />
        </h2>
        <span className="cb-faint text-[12.5px] max-sm:order-3 max-sm:w-full">
          {formatVal(total)} ({year === "cur" ? yearLabels[1] : yearLabels[0]})
        </span>
        <div className="ml-auto">
          <Segmented
            small
            label="Period"
            items={[
              { id: "prev", label: yearLabels[0] },
              { id: "cur", label: yearLabels[1] },
            ]}
            value={year}
            onChange={(y) => setYear(y as "cur" | "prev")}
          />
        </div>
      </header>

      <div className="relative pb-7">
        <div ref={plotRef} className="relative h-[232px] max-sm:h-[204px]">
          <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="relative h-0 pl-12 max-sm:pl-10">
                <motion.i
                  className="block origin-left border-t border-dashed border-[var(--cb-line-2)]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.0, ease: EXPO, delay: 0.4 + i * 0.05 }}
                />
                <span className="cb-faint absolute left-0 -top-2 w-10 text-right text-[11px] max-sm:w-9">
                  <Count value={max * (1 - i / 4)} format={formatAxis} duration={0.8} />
                </span>
              </div>
            ))}
          </div>

          <motion.div
            className="pointer-events-none absolute left-12 right-0 top-0 z-[2] h-0 border-t-[1.5px] border-dashed border-[var(--cb-c4)] max-sm:left-10"
            initial={{ opacity: 0, y: H }}
            animate={{ opacity: 1, y: H * (1 - avg / max) }}
            transition={{ duration: 0.9, ease: EXPO, delay: entered ? 0.1 : 0.9 }}
            aria-hidden="true"
          >
            <span className="absolute -top-[21px] right-0 rounded-md bg-[var(--cb-sea-soft)] px-[7px] py-px text-[11px] font-semibold text-[var(--cb-sea)]">
              avg {formatVal(avg)}
            </span>
          </motion.div>

          <div
            ref={colsRef}
            role="group"
            aria-label={title}
            style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
            className="absolute inset-y-0 left-12 right-0 grid max-sm:left-10"
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") {
                const i = nearest(e.clientX);
                if (i !== shown) setShown(i);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setShown(pinned);
            }}
            onClick={(e) => {
              const i = nearest(e.clientX);
              setPinned(i);
              setShown(i);
              setCapKey((k) => k + 1);
            }}
          >
            <motion.div
              className="pointer-events-none absolute inset-y-0 left-0 z-[1] flex justify-center"
              style={{ width: `calc(100% / ${colCount})` }}
              initial={{ x: "0%", opacity: 0 }}
              animate={{ x: `${shown * 100}%`, opacity: 1 }}
              transition={{ x: glide, opacity: { duration: 0.3, delay: entered ? 0 : 0.9 } }}
              aria-hidden="true"
            >
              <span className="relative h-full w-[min(30px,66%)] overflow-hidden rounded-full">
                <motion.span
                  className={`cb-lens absolute inset-0 rounded-full ${item?.forecast ? "is-fc" : ""}`}
                  initial={{ y: "100%" }}
                  animate={{ y: `${fillY(item?.value ?? 0, max)}%` }}
                  transition={entered ? { duration: 0.55, ease: EXPO } : { duration: 0.75, ease: EXPO, delay: 1.0 }}
                >
                  <motion.span
                    key={capKey}
                    className="absolute left-1/2 top-[7px] -ml-[5px] h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,.3)]"
                    initial={{ scale: capKey ? 1.7 : 1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, ease: BACK }}
                  />
                </motion.span>
              </span>
            </motion.div>

            {data.map((d, i) => (
              <button
                key={d.label}
                ref={(el) => {
                  btns.current[i] = el;
                }}
                type="button"
                tabIndex={i === pinned ? 0 : -1}
                aria-label={`${d.label}: ${formatVal(d.value)}`}
                onFocus={() => setShown(i)}
                onBlur={() => setShown(pinned)}
                onKeyDown={onKey(i)}
                className="group relative flex h-full justify-center rounded-[10px] cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <span className="relative h-full w-[min(30px,66%)] overflow-hidden rounded-full">
                  <motion.span
                    className={`absolute inset-0 rounded-full ${d.forecast ? "cb-hatch-fc" : "cb-hatch"}`}
                    initial={{ y: "100%" }}
                    animate={{ y: `${fillY(d.value, max)}%` }}
                    transition={{
                      duration: entered ? 0.65 : 0.95,
                      ease: EXPO,
                      delay: (entered ? 0.04 : 0.45) + i * 0.035,
                    }}
                  />
                </span>
                <span
                  className={`absolute -bottom-[25px] text-[11px] transition-colors ${
                    i === shown ? "font-semibold" : "cb-faint"
                  }`}
                >
                  {d.label}
                </span>
              </button>
            ))}

            {item && (
              <motion.div
                className="pointer-events-none absolute left-0 top-0 z-[3]"
                style={{ width: `calc(100% / ${colCount})` }}
                initial={{ x: "0%", y: tipY, opacity: 0, scale: 0.92 }}
                animate={{ x: `${shown * 100}%`, y: tipY, opacity: 1, scale: 1 }}
                transition={{
                  x: glide,
                  y: glide,
                  opacity: { duration: 0.35, delay: entered ? 0 : 1.1 },
                  scale: { duration: 0.45, ease: BACK, delay: entered ? 0 : 1.1 },
                }}
                aria-hidden="true"
              >
                <motion.div
                  className="cb-tip absolute left-1/2 top-0 min-w-[156px] rounded-xl px-3 py-2.5 text-xs"
                  initial={false}
                  animate={{ x: `-${10 + (shown / Math.max(1, colCount - 1)) * 80}%` }}
                  transition={glide}
                >
                  <p className="mb-1.5 flex items-center justify-between gap-2 font-semibold">
                    <span>{item.label}</span>
                    {item.forecast && (
                      <em className="rounded-[5px] bg-[rgba(142,195,234,.25)] px-1.5 py-px text-[10px] not-italic">
                        Est.
                      </em>
                    )}
                  </p>
                  <dl className="m-0 grid gap-1">
                    <div className="flex justify-between gap-4">
                      <dt className="opacity-70">{title}</dt>
                      <dd className="m-0 font-semibold">{formatVal(item.value)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="opacity-70">{item.countLabel}</dt>
                      <dd className="m-0 font-semibold">{fmtNum(item.countValue)}</dd>
                    </div>
                    {yoy !== null && (
                      <div className="flex justify-between gap-4">
                        <dt className="opacity-70">vs {yearLabels[0]}</dt>
                        <dd className={`m-0 font-semibold ${yoy >= 0 ? "is-up" : "is-down"}`}>
                          {yoy >= 0 ? "+" : "−"}
                          {Math.abs(yoy * 100).toFixed(1)}%
                        </dd>
                      </div>
                    )}
                  </dl>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAYPARTS = ["Morning", "Midday", "Afternoon", "Evening"];
const DAYPART_SHORT = ["AM", "Noon", "PM", "Eve"];

function Heatmap({
  title,
  infoText,
  matrix,
  unitLabel,
}: {
  title: string;
  infoText: string;
  matrix: number[][];
  unitLabel: string;
}) {
  const max = Math.max(1, ...matrix.flat());
  const level = (v: number) => (v <= 0 ? 0 : Math.max(1, Math.ceil((v / max) * 4)));
  const [hot, setHot] = useState<{ r: number; c: number; x: number; y: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const show = (r: number, c: number, el: HTMLElement) => {
    const card = cardRef.current?.getBoundingClientRect();
    const rc = el.getBoundingClientRect();
    if (!card) return;
    setHot({ r, c, x: rc.left - card.left + rc.width / 2, y: rc.top - card.top });
  };

  return (
    <div ref={cardRef} className="relative">
      <header className="mb-3.5 flex min-h-8 items-center gap-2.5">
        <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
          {title} <InfoDot text={infoText} />
        </h2>
        <div className="cb-faint ml-auto flex items-center gap-1 text-[11px]" aria-hidden="true">
          <span className="mx-1">0</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <i
              key={l}
              className="h-3.5 w-3.5 rounded"
              style={{ background: `var(--cb-heat-${l})` }}
            />
          ))}
          <span className="mx-1">{max}</span>
        </div>
      </header>
      <div
        className="grid grid-cols-[84px_repeat(7,minmax(0,1fr))] items-center gap-[6px] max-md:grid-cols-[44px_repeat(7,minmax(0,1fr))]"
        onPointerLeave={() => setHot(null)}
      >
        <span />
        {DAYS.map((d) => (
          <span key={d} className="cb-faint text-center text-[11px]">
            {d}
          </span>
        ))}
        {matrix.map((row, r) => (
          <div key={r} className="contents">
            <span className="cb-faint whitespace-nowrap text-[11px]">
              <span className="max-md:hidden">{DAYPARTS[r]}</span>
              <span className="md:hidden">{DAYPART_SHORT[r]}</span>
            </span>
            {row.map((v, c) => (
              <span
                key={c}
                className="h-8 max-md:h-[26px]"
                onPointerEnter={(e) => show(r, c, e.currentTarget)}
              >
                <motion.i
                  className="block h-full rounded-[9px] max-md:rounded-[7px]"
                  style={{
                    background: `var(--cb-heat-${level(v)})`,
                    boxShadow:
                      hot && hot.r === r && hot.c === c
                        ? "0 0 0 2px var(--cb-surface), 0 0 0 3.5px var(--cb-primary)"
                        : undefined,
                    transition: "background-color .35s, box-shadow .2s",
                  }}
                  initial={{ scale: 0.45, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: BACK, delay: 0.25 + (r * 7 + c) * 0.018 }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {hot && (
          <motion.div
            className="cb-tip pointer-events-none absolute left-0 top-0 z-[3] grid gap-px whitespace-nowrap rounded-[10px] px-[11px] py-[7px] text-xs"
            initial={{ opacity: 0, scale: 0.94, x: hot.x, y: hot.y - 52 }}
            animate={{ opacity: 1, scale: 1, x: hot.x, y: hot.y - 52 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            style={{ translateX: "-50%" }}
            aria-hidden="true"
          >
            <b className="font-semibold">
              {fmtNum(matrix[hot.r]?.[hot.c] ?? 0)} {unitLabel}
            </b>
            <span className="opacity-70">
              {DAYS[hot.c]}, {DAYPARTS[hot.r]}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const GAP = 1.6;
function Donut({
  title,
  infoText,
  total,
  delta,
  parts,
  formatTotal,
}: {
  title: string;
  infoText: string;
  total: number;
  delta: number;
  parts: { label: string; value: number }[];
  formatTotal: (n: number) => string;
}) {
  const [focus, setFocus] = useState(-1);
  const safeTotal = Math.max(1, total);
  let acc = 0;
  const segs = parts.map((p) => {
    const s = { start: acc, len: (p.value / safeTotal) * 100 };
    acc += s.len;
    return s;
  });
  const big = parts.reduce((b, p, j) => (p.value > (parts[b]?.value ?? 0) ? j : b), 0);
  const k = focus < 0 ? big : focus;
  const activePart = parts[k];

  return (
    <>
      <header className="mb-3.5 flex min-h-8 items-center">
        <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
          {title} <InfoDot text={infoText} />
        </h2>
      </header>
      <div className="grid grid-cols-[minmax(0,1fr)_160px] items-center gap-4 max-sm:grid-cols-1">
        <div className="min-w-0">
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.025em]">
            <Count value={total} format={formatTotal} duration={1.1} delay={0.3} />
          </p>
          <p className="cb-faint mt-1.5 flex items-center gap-1.5 text-[12.5px]">
            <Delta v={delta} />
          </p>
          <ul className="m-0 mt-3.5 grid list-none gap-0.5 p-0">
            {parts.map((part, i) => (
              <li key={part.label}>
                <button
                  type="button"
                  aria-pressed={focus === i}
                  onPointerEnter={() => setFocus(i)}
                  onPointerLeave={() => setFocus(-1)}
                  onClick={() => setFocus((f) => (f === i ? -1 : i))}
                  className={`-ml-2 flex w-full items-center gap-[9px] rounded-[9px] px-2 py-1.5 cursor-pointer transition-[background-color,opacity] duration-200 hover:bg-[var(--cb-well)] ${
                    focus >= 0 && focus !== i ? "opacity-40" : ""
                  }`}
                >
                  <i
                    className="h-2.5 w-2.5 flex-none rounded-[3px]"
                    style={{ background: `var(--cb-c${i + 1})` }}
                  />
                  <span className="cb-muted flex-1 text-left text-[12.5px]">{part.label}</span>
                  <b className="text-[12.5px] font-semibold">
                    <Count value={part.value} format={formatTotal} duration={0.9} delay={0.3} />
                  </b>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-square w-[160px] max-sm:row-start-1 max-sm:justify-self-center">
          <svg viewBox="0 0 160 160" className="block h-full w-full overflow-visible">
            <circle cx="80" cy="80" r="62" fill="none" stroke="var(--cb-well)" strokeWidth={20} />
            {segs.map((s, i) => (
              <motion.circle
                key={i}
                cx="80"
                cy="80"
                r="62"
                fill="none"
                strokeWidth={20}
                stroke={`var(--cb-c${i + 1})`}
                className="cursor-pointer"
                onPointerEnter={() => setFocus(i)}
                onPointerLeave={() => setFocus(-1)}
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{
                  pathLength: Math.max(0, s.len - GAP) / 100,
                  rotate: -90 + (s.start + GAP / 2) * 3.6,
                  opacity: focus < 0 || focus === i ? 1 : 0.32,
                  scale: focus === i ? 1.05 : 1,
                }}
                transition={{
                  pathLength: { duration: 1.0, ease: IN_OUT, delay: 0.4 + i * 0.14 },
                  rotate: { duration: 1.0, ease: IN_OUT, delay: 0.4 + i * 0.14 },
                  default: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                }}
                style={{ originX: "50%", originY: "50%" }}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <b className="text-[24px] font-semibold leading-[1.1] tracking-[-0.03em]">
              <Count
                value={activePart ? (activePart.value / safeTotal) * 100 : 0}
                format={(n) => `${Math.round(n)}%`}
                duration={0.5}
              />
            </b>
            <small className="cb-faint text-xs max-w-[90px] truncate">{activePart?.label}</small>
          </div>
        </div>
      </div>
    </>
  );
}

export interface CorbelKpiConfig {
  tone: "sky" | "mint" | "lemon" | "coral";
  label: string;
  tip: string;
  value: number;
  format: (n: number) => string;
  delta: number;
  points?: boolean;
  moreLabel: string;
  onMore?: () => void;
  visual:
    | { kind: "bars"; values: number[] }
    | { kind: "spark"; pts: number[] }
    | { kind: "ring"; share: number }
    | { kind: "eq"; values: number[] };
}

export interface CorbelStatsBoardProps {
  title?: string;
  periodLabel: string;
  exportFilename: string;
  scopes: { id: string; label: string }[];
  activeScope: string;
  onScopeChange: (scope: string) => void;
  kpis: [CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig];
  scoreTitle: string;
  scoreInfo: string;
  score: number;
  scoreDelta: number;
  scoreHeadline: string;
  scoreSummary: string;
  scoreActionLabel?: string;
  onScoreAction?: () => void;
  chartTitle: string;
  chartInfo: string;
  seriesCur: CorbelBarDatum[];
  seriesPrev: CorbelBarDatum[];
  formatChartVal: (n: number) => string;
  formatChartAxis: (n: number) => string;
  yearLabels: [string, string];
  heatmapTitle: string;
  heatmapInfo: string;
  heatmapMatrix: number[][];
  heatmapUnitLabel: string;
  donutTitle: string;
  donutInfo: string;
  donutTotal: number;
  donutDelta: number;
  donutParts: { label: string; value: number }[];
  formatDonutTotal: (n: number) => string;
  defaultPalette?: CorbelPalette;
  highContrast?: boolean;
  darkMode?: boolean;
  className?: string;
}

const PALETTES: { id: CorbelPalette; label: string }[] = [
  { id: "sage", label: "Sage" },
  { id: "pastel", label: "Pastel" },
  { id: "ocean", label: "Ocean" },
  { id: "mono", label: "Mono" },
];

export function CorbelStatsBoard({
  periodLabel,
  exportFilename,
  scopes,
  activeScope,
  onScopeChange,
  kpis,
  scoreTitle,
  scoreInfo,
  score,
  scoreDelta,
  scoreHeadline,
  scoreSummary,
  scoreActionLabel,
  onScoreAction,
  chartTitle,
  chartInfo,
  seriesCur,
  seriesPrev,
  formatChartVal,
  formatChartAxis,
  yearLabels,
  heatmapTitle,
  heatmapInfo,
  heatmapMatrix,
  heatmapUnitLabel,
  donutTitle,
  donutInfo,
  donutTotal,
  donutDelta,
  donutParts,
  formatDonutTotal,
  defaultPalette = "sage",
  highContrast = false,
  darkMode = false,
  className = "",
}: CorbelStatsBoardProps) {
  const [palette, setPalette] = useState<CorbelPalette>(defaultPalette);
  const [theme, setTheme] = useState<CorbelTheme>(darkMode ? "dark" : "light");
  const [exported, setExported] = useState(false);

  useEffect(() => {
    setTheme(darkMode ? "dark" : "light");
  }, [darkMode]);

  const effectivePalette = highContrast ? "mono" : palette;
  const effectiveTheme = highContrast ? "light" : theme;

  const handleExport = () => {
    const rows: (string | number)[][] = [
      ["Metric", "Value"],
      ...kpis.map((k) => [k.label, k.format(k.value)]),
      [scoreTitle, `${score}/100`],
      [],
      [chartTitle, yearLabels[1]],
      ...seriesCur.map((d) => [d.label + (d.forecast ? " (Est.)" : ""), d.value]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : String(c)))
          .join(",")
      )
      .join("\n");
    try {
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = exportFilename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Ignore sandboxed preview block
    }
    setExported(true);
    window.setTimeout(() => setExported(false), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={effectiveTheme}
        data-palette={effectivePalette}
        className={`cb relative w-full min-w-0 space-y-4 ${className}`}
      >
        <style>{CORBEL_STYLE}</style>

        {/* Top Scope, Palette & Export Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label="Stats scope"
              items={scopes}
              value={activeScope}
              onChange={onScopeChange}
            />
            <span className="cb-faint hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold">
              <Clock size={14} aria-hidden="true" />
              {periodLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!highContrast && (
              <>
                <Segmented
                  small
                  label="Dashboard palette"
                  items={PALETTES}
                  value={palette}
                  onChange={(p) => setPalette(p as CorbelPalette)}
                />
                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                  aria-label={theme === "dark" ? "Switch to light surface" : "Switch to dark surface"}
                  className="cb-btn px-3"
                >
                  {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
                </button>
              </>
            )}

            <button type="button" className="cb-btn cb-btn-ink" onClick={handleExport}>
              {exported ? <Check size={15} aria-hidden="true" /> : <Download size={15} aria-hidden="true" />}
              <span>{exported ? "CSV Saved" : "Export CSV"}</span>
            </button>
          </div>
        </div>

        {/* Main Corbel Bento Grid */}
        <div className="grid grid-cols-12 gap-4">
          {/* 4 Animated KPI Tiles */}
          <section
            aria-label="Key figures"
            className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {kpis.map((k, idx) => (
              <motion.article
                key={k.label}
                className={`cb-tile cb-${k.tone} grid min-w-0 gap-3 px-5 pb-4 pt-[18px]`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 + idx * 0.06 }}
                whileHover={{ y: -3, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
              >
                <h3 className="cb-muted flex items-center gap-1.5 text-[12.5px] font-semibold">
                  {k.label} <InfoDot text={k.tip} />
                </h3>
                <div className="flex items-end justify-between gap-3">
                  <div className="grid min-w-0 gap-2">
                    <p className="whitespace-nowrap text-[26px] font-semibold leading-[1.1] tracking-[-0.025em]">
                      <Count value={k.value} format={k.format} duration={1.1} delay={0.2} />
                    </p>
                    <p className="cb-faint flex flex-wrap items-center gap-1.5 text-[12.5px]">
                      <Delta v={k.delta} points={k.points} />
                    </p>
                  </div>
                  <div className="flex h-11 w-[84px] flex-none items-end justify-end" aria-hidden="true">
                    {k.visual.kind === "bars" && <MiniBars values={k.visual.values} delay={0.25} />}
                    {k.visual.kind === "spark" && <Spark pts={k.visual.pts} delay={0.25} />}
                    {k.visual.kind === "ring" && <MiniRing share={k.visual.share} delay={0.25} />}
                    {k.visual.kind === "eq" && <Equaliser values={k.visual.values} delay={0.25} />}
                  </div>
                </div>
                {k.onMore ? (
                  <button
                    type="button"
                    onClick={k.onMore}
                    className="cb-muted inline-flex w-full items-center gap-1.5 border-t border-dashed border-[var(--cb-line-2)] pt-2.5 text-left text-[12.5px] font-semibold underline decoration-[var(--cb-line-2)] underline-offset-[3px] hover:decoration-current cursor-pointer"
                  >
                    {k.moreLabel}
                  </button>
                ) : (
                  <div className="cb-muted border-t border-dashed border-[var(--cb-line-2)] pt-2.5 text-[12.5px] font-semibold">
                    {k.moreLabel}
                  </div>
                )}
              </motion.article>
            ))}
          </section>

          {/* Performance Gauge Card */}
          <Land
            i={1}
            className="cb-ocean col-span-12 lg:col-span-4 flex flex-col justify-between p-5"
            label={scoreTitle}
          >
            <header className="mb-3 flex min-h-8 items-center">
              <h2 className="flex items-center gap-1.5 text-[15px] font-semibold">
                {scoreTitle} <InfoDot text={scoreInfo} />
              </h2>
            </header>
            <Gauge score={score} scoreD={scoreDelta} />
            <div className="mt-4 grid gap-1">
              <h3 className="text-sm font-semibold">{scoreHeadline}</h3>
              <p className="cb-muted text-[12.5px] leading-relaxed">{scoreSummary}</p>
            </div>
            {scoreActionLabel && onScoreAction && (
              <button
                type="button"
                onClick={onScoreAction}
                className="mt-3 inline-flex items-center gap-1.5 self-start text-[12.5px] font-semibold underline decoration-[var(--cb-line-2)] underline-offset-[3px] hover:decoration-current cursor-pointer"
              >
                {scoreActionLabel} <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </Land>

          {/* Monthly / Weekly Bar Chart with Travelling Lens */}
          <Land i={2} className="cb-pane col-span-12 lg:col-span-8 p-5" label={chartTitle}>
            <InteractiveBarChart
              title={chartTitle}
              infoText={chartInfo}
              seriesCur={seriesCur}
              seriesPrev={seriesPrev}
              formatVal={formatChartVal}
              formatAxis={formatChartAxis}
              yearLabels={yearLabels}
            />
          </Land>

          {/* Activity Heatmap */}
          <Land i={3} className="cb-pane col-span-12 lg:col-span-7 p-5" label={heatmapTitle}>
            <Heatmap
              title={heatmapTitle}
              infoText={heatmapInfo}
              matrix={heatmapMatrix}
              unitLabel={heatmapUnitLabel}
            />
          </Land>

          {/* Breakdown Donut */}
          <Land i={4} className="cb-pane col-span-12 lg:col-span-5 p-5" label={donutTitle}>
            <Donut
              title={donutTitle}
              infoText={donutInfo}
              total={donutTotal}
              delta={donutDelta}
              parts={donutParts}
              formatTotal={formatDonutTotal}
            />
          </Land>
        </div>
      </div>
    </MotionConfig>
  );
}

export default CorbelStatsBoard;
