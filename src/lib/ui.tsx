import type { LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { c, mono } from "./theme";
import { ease, useT } from "./timing";

/** Shrinks long strings so they stay on one line. */
export const fit = (text: ReactNode, size: number, width: number) => (typeof text === "string" ? Math.min(size, width / (text.length * 0.54)) : size);
export const Backdrop = () => {
  const l = `${c.line}55`, image = { dots: `radial-gradient(${c.line}66 1.6px, transparent 1.6px)`, grid: `linear-gradient(${l} 1px, transparent 1px), linear-gradient(90deg, ${l} 1px, transparent 1px)`, rows: `linear-gradient(${l} 1px, transparent 1px)`, none: "none" }[c.pattern];
  return <AbsoluteFill style={{ backgroundColor: c.bg, backgroundImage: image, backgroundSize: c.pattern === "dots" ? "48px 48px" : "80px 80px" }} />;
};
/** Fades a scene in and out at its edges. */
export const Scene = ({ length, children }: { length: number; children: ReactNode }) => {
  const t = useT();
  return <AbsoluteFill style={{ fontFamily: c.sans, color: c.text, opacity: ease(t, 0, 0.5) * (1 - ease(t, length - 0.4, 0.4)) }}>{children}</AbsoluteFill>;
};
export const Reveal = ({ at, children, style }: { at: number; children: ReactNode; style?: CSSProperties }) => {
  const p = ease(useT(), at, 0.9);
  return <div style={{ ...style, opacity: p, translate: `0px ${(1 - p) * 20}px` }}>{children}</div>;
};
export const Headline = ({ at, children }: { at: number; children: ReactNode }) => (
  <Reveal at={at} style={{ position: "absolute", top: 90, left: 120, right: 120, fontSize: fit(children, 84, 1680), fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{children}</Reveal>
);
/** Node centred on x,y. */
export const Node = ({ x, y, w = 330, h = 116, at, color, label, icon: Icon, glow = 0 }: { x: number; y: number; w?: number; h?: number; at: number; color: string; label: string; icon: LucideIcon; glow?: number }) => (
  <Reveal at={at} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, boxSizing: "border-box", borderRadius: 22, background: c.panel, border: `3px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: fit(label, 40, w - 112), whiteSpace: "nowrap", fontWeight: 600, boxShadow: `0 0 ${glow * 60}px ${color}${glow > 0 ? "88" : "00"}` }}>
    <Icon size={46} color={color} strokeWidth={2.2} />{label}
  </Reveal>
);
export const Wire = ({ from, to, p, color, width = 4, opacity = 1 }: { from: [number, number]; to: [number, number]; p: number; color: string; width?: number; opacity?: number }) => {
  const mx = (from[0] + to[0]) / 2;
  return p <= 0 ? null : <path d={`M${from[0]},${from[1]} C${mx},${from[1]} ${mx},${to[1]} ${to[0]},${to[1]}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={width} opacity={opacity} />;
};
export const Wires = ({ children }: { children: ReactNode }) => <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
export const Bubble = ({ at, me, children }: { at: number; me?: boolean; children: ReactNode }) => (
  <Reveal at={at} style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "88%", padding: "26px 36px", borderRadius: 30, fontSize: 44, lineHeight: 1.25, background: me ? c.app : c.panel, color: me ? c.bg : c.text, fontWeight: me ? 600 : 400, border: me ? "none" : `2px solid ${c.line}` }}>{children}</Reveal>
);
export const Mono = ({ children, color = c.text, size = 34 }: { children: ReactNode; color?: string; size?: number }) => <span style={{ fontFamily: mono, fontVariantLigatures: "none", fontSize: size, color }}>{children}</span>;
