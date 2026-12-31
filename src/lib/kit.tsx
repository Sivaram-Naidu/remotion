import type { LucideIcon } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { c, mono } from "./theme";
import { ease, useT } from "./timing";
import { fit, Headline, Mono, Reveal, Wire, Wires } from "./ui";

export const Title = ({ kicker, title, at = 0.2, icon: Icon }: { kicker: string; title: string; at?: number; icon: LucideIcon }) => (
  <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 160 }}>
    <Reveal at={at}><Icon size={110} color={c.mcp} strokeWidth={2} /></Reveal>
    <Reveal at={at + 0.2} style={{ fontSize: 48, color: c.mcp, fontWeight: 600, marginTop: 36 }}>{kicker}</Reveal>
    <Reveal at={at + 0.4} style={{ fontSize: 140, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, marginTop: 10, maxWidth: 1500 }}>{title}</Reveal>
  </AbsoluteFill>
);
export const Statement = ({ lines }: { lines: { at: number; text: ReactNode; color?: string }[] }) => (
  <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 160, paddingRight: 160, gap: 34 }}>
    {lines.map((l, i) => <Reveal key={i} at={l.at} style={{ fontSize: 92, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.12, color: l.color ?? c.text }}>{l.text}</Reveal>)}
  </AbsoluteFill>
);
export type CardT = { title: string; body: ReactNode; ex?: string; icon: LucideIcon; color: string; at: number };
/** Equal cards; each is highlighted while it is being talked about. */
export const Cards = ({ head, headAt = 0.2, cards, focus = true, h = 540 }: { head: string; headAt?: number; cards: CardT[]; focus?: boolean; h?: number }) => {
  const t = useT(); const gap = 45, w = (1680 - gap * (cards.length - 1)) / cards.length;
  return <>
    <Headline at={headAt}>{head}</Headline>
    {cards.map((k, i) => { const next = cards[i + 1]?.at ?? 1e9; const dim = focus ? 0.4 * ease(t, next, 0.8) : 0; return (
      <Reveal key={k.title} at={k.at - 0.1} style={{ position: "absolute", left: 120 + i * (w + gap), top: 320, width: w, height: h, boxSizing: "border-box", padding: 46, borderRadius: 32, background: c.panel, border: `3px solid ${k.color}` }}>
        <div style={{ opacity: 1 - dim, height: "100%", display: "flex", flexDirection: "column" }}>
          <k.icon size={76} color={k.color} />
          <div style={{ fontSize: 60, fontWeight: 700, marginTop: 26, lineHeight: 1.05 }}>{k.title}</div>
          <div style={{ fontSize: 40, color: c.dim, marginTop: 16, lineHeight: 1.3 }}>{k.body}</div>
          {k.ex && <div style={{ marginTop: "auto", padding: "20px 26px", borderRadius: 16, background: c.bg }}><Mono color={k.color} size={36}>{k.ex}</Mono></div>}
        </div>
      </Reveal>); })}
  </>;
};
export const List = ({ head, items }: { head: string; items: { at: number; text: string; icon: LucideIcon; color?: string }[] }) => {
  const t = useT(); const step = Math.min(140, 660 / items.length);
  return <>
    <Headline at={0.2}>{head}</Headline>
    {items.map((it, i) => (
      <Reveal key={it.text} at={it.at - 0.1} style={{ position: "absolute", left: 120, top: 300 + i * step, right: 120, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ width: 92, height: 92, borderRadius: 24, background: c.panel, border: `3px solid ${it.color ?? c.mcp}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}><it.icon size={48} color={it.color ?? c.mcp} /></div>
        <div style={{ fontSize: fit(it.text, 56, 1530), fontWeight: 600, opacity: 1 - 0.4 * ease(t, items[i + 1]?.at ?? 1e9, 0.8) }}>{it.text}</div>
      </Reveal>))}
  </>;
};
export type Lane = { id: string; label: string; icon: LucideIcon; color: string; at?: number };
export type Step = { at: number; from: string; to?: string; text: string; n?: number; color?: string };
/** Control-flow (sequence) diagram: one column per participant, one row per step. Omit `to` for work done in place. */
export const Flow = ({ head, lanes, steps, zones = [] }: { head: string; lanes: Lane[]; steps: Step[]; zones?: { from: string; to: string; label: string; color: string }[] }) => {
  const t = useT();
  const w = 1680 / lanes.length, x = (id: string) => 120 + w * (lanes.findIndex((l) => l.id === id) + 0.5);
  const top = 392, row = Math.min(86, 610 / steps.length), cur = steps.filter((s) => t >= s.at - 0.15).length - 1;
  return <>
    <Reveal at={0.2} style={{ position: "absolute", top: 54, left: 120, fontSize: fit(head, 66, 1680), fontWeight: 700, letterSpacing: "-0.02em" }}>{head}</Reveal>
    {zones.map((z) => <Reveal key={z.label} at={0.4} style={{ position: "absolute", left: x(z.from) - w / 2 + 6, width: x(z.to) - x(z.from) + w - 12, top: 160, height: 850, boxSizing: "border-box", borderRadius: 28, background: `${z.color}0d`, border: `2px solid ${z.color}40`, textAlign: "center", fontSize: 32, fontWeight: 600, color: z.color, paddingTop: 10 }}>{z.label}</Reveal>)}
    <Wires>{lanes.map((l) => <line key={l.id} x1={x(l.id)} x2={x(l.id)} y1={318} y2={990} stroke={l.color} strokeOpacity={0.4 * ease(t, l.at ?? 0.5, 0.8)} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" />)}</Wires>
    {lanes.map((l) => <Reveal key={l.id} at={l.at ?? 0.5} style={{ position: "absolute", left: x(l.id) - w / 2 + 24, width: w - 48, top: 222, height: 96, boxSizing: "border-box", borderRadius: 20, background: c.panel, border: `3px solid ${l.color}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: fit(l.label, 34, w - 136), whiteSpace: "nowrap", fontWeight: 600 }}><l.icon size={38} color={l.color} />{l.label}</Reveal>)}
    {steps.map((s, i) => {
      const p = ease(t, s.at - 0.15, 0.9); if (p <= 0) return null;
      const y = top + i * row, col = s.color ?? c.mcp, self = !s.to, a = x(s.from), b = self ? a : x(s.to!), d = Math.sign(b - a), o = i === cur ? 1 : 0.55 + 0.45 * ease(t, steps[steps.length - 1].at + 1.5, 1);
      const label = <span style={{ background: c.bg, borderRadius: 12, padding: "3px 14px", display: "inline-flex", gap: 14, alignItems: "center", whiteSpace: "nowrap", fontSize: Math.max(25, fit(s.text, 32, (Math.abs(b - a) || w) - 80)), fontWeight: 600, border: self ? `2px solid ${col}` : "none" }}>{s.n && <span style={{ color: c.bg, background: col, borderRadius: 20, minWidth: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700 }}>{s.n}</span>}{s.text}</span>;
      return <div key={i} style={{ opacity: p * o }}>
        {!self && <Wires><line x1={a} x2={a + (b - a - d * 6) * p} y1={y + 30} y2={y + 30} stroke={col} strokeWidth={5} /><path d={`M${a + (b - a) * p - d * 22},${y + 18} L${a + (b - a) * p - d * 4},${y + 30} L${a + (b - a) * p - d * 22},${y + 42}`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></Wires>}
        <div style={{ position: "absolute", left: (a + b) / 2 - 600, width: 1200, top: self ? y - 4 : y - 26, textAlign: "center" }}>{label}</div>
      </div>;
    })}
  </>;
};
const paint = (line: string) => line.split(/("""[^"]*"""|"[^"]*"|@[\w.]+|\b(?:from|import|def|return|if)\b)/).map((s, i) => <span key={i} style={{ color: s.startsWith('"') ? c.tool : s.startsWith("@") ? c.mcp : /^(from|import|def|return|if)$/.test(s) ? c.app : c.text }}>{s}</span>);
/** Code with the lines being discussed kept bright and the rest dimmed. */
export const CodeView = ({ head, file, code, focus, size = 36, top = 270 }: { head: string; file: string; code: string; size?: number; top?: number; focus: { at: number; lines: number[]; note?: string }[] }) => {
  const t = useT(); const lines = code.trim().split("\n");
  const lit = (i: number) => focus.reduce((v, f) => v + ((f.lines.includes(i) ? 1 : 0) - v) * ease(t, f.at - 0.1, 0.7), 1);
  return <>
    <Reveal at={0.2} style={{ position: "absolute", top: 80, left: 120, fontSize: fit(head, 76, 1680), fontWeight: 700, letterSpacing: "-0.02em" }}>{head}</Reveal>
    <Reveal at={0.4} style={{ position: "absolute", left: 120, right: 120, top: top - 60, borderRadius: 28, background: c.panel, border: `2px solid ${c.line}`, padding: "24px 44px 34px" }}>
      <div style={{ fontFamily: mono, fontSize: 28, color: c.dim, marginBottom: 18 }}>{file}</div>
      {lines.map((l, i) => <div key={i} style={{ fontFamily: mono, fontVariantLigatures: "none", fontSize: size, lineHeight: 1.42, whiteSpace: "pre", opacity: 0.32 + 0.68 * lit(i), minHeight: size * 1.42 }}>{paint(l)}</div>)}
    </Reveal>
    {focus.map((f, i) => f.note && <div key={i} style={{ position: "absolute", left: 120, right: 120, top: 938, textAlign: "center", fontSize: 44, fontWeight: 600, color: c.mcp, opacity: ease(t, f.at, 0.6) * (1 - ease(t, (focus[i + 1]?.at ?? 1e9) - 0.4, 0.3)) }}>{f.note}</div>)}
  </>;
};
/** Rounded area that groups nodes, e.g. "Your PC". */
export const Zone = ({ x, y, w, h, label, color, icon: Icon, at }: { x: number; y: number; w: number; h: number; label: string; color: string; icon: LucideIcon; at: number }) => (
  <Reveal at={at} style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 32, background: `${color}0f`, border: `3px solid ${color}77`, padding: "24px 34px", fontSize: 44, fontWeight: 700 }}><span style={{ display: "flex", alignItems: "center", gap: 18 }}><Icon size={46} color={color} />{label}</span></Reveal>
);
/** Straight or curved arrow with an optional label. */
export const Link = ({ from, to, at, color, label, dy = -58 }: { from: [number, number]; to: [number, number]; at: number; color: string; label?: string; dy?: number }) => {
  const p = ease(useT(), at, 1), d = Math.sign(to[0] - from[0]) || 1;
  return <Fragment><Wires><Wire from={from} to={to} p={p} color={color} width={6} />{p > 0.9 && <path d={`M${to[0] - d * 20},${to[1] - 13} L${to[0]},${to[1]} L${to[0] - d * 20},${to[1] + 13}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={(p - 0.9) * 10} />}</Wires>
    {label && <div style={{ position: "absolute", left: (from[0] + to[0]) / 2 - 300, width: 600, top: (from[1] + to[1]) / 2 + dy, textAlign: "center", opacity: p }}><Mono color={color} size={34}>{label}</Mono></div>}</Fragment>;
};
