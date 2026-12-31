import { Sparkles } from "lucide-react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Cards, CodeView, Flow, Link, List, Statement, Title } from "../lib/kit";
import { icons } from "../lib/icons";
import { c } from "../lib/theme";
import { ease, useT } from "../lib/timing";
import { Bubble, fit, Headline, Node, Reveal, Wires } from "../lib/ui";

/** Scene description written by Claude and cleaned in youtube/video.mjs. */
export type Item = { label: string; detail?: string; right?: string; icon?: string; cue?: string; from?: string; to?: string; lineStart?: number; lineEnd?: number; value?: number };
export type Spec = { type: string; heading: string; icon?: string; items: Item[]; lanes?: { label: string; icon: string }[]; code?: string; file?: string; left?: string; right?: string; image?: string; clip?: string; clipSeconds?: number; startSecond?: number; unit?: string; source?: string };
type Words = { text: string; start: number }[];
const ic = (n?: string) => icons[n ?? ""] ?? Sparkles;
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
/** When each item is spoken. If its cue is not in the narration (for example after an edit), items are spread evenly. */
export const cues = (items: Item[], words: Words, len: number) => {
  const w = words.map((x) => norm(x.text)); let from = 0, last = 0.2;
  return items.map((it, i) => {
    const q = (it.cue ?? "").split(/\s+/).map(norm).filter(Boolean);
    const find = (s: number) => { for (let k = s; q.length && k + q.length <= w.length; k++) if (q.every((x, j) => w[k + j] === x)) return k; return -1; };
    const k = find(from); let t = k >= 0 ? words[k].start : 0.5 + Math.max(0, len - 2.5) * (i / items.length);
    if (k >= 0) from = k; t = Math.max(t, last + (i ? 0.25 : 0)); last = t; return t;
  });
};
/** 8448728 becomes 8.4M; longer units get a space. */
const amount = (v: number, unit = "") => `${v >= 10000 ? new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(v) : v.toLocaleString("en")}${/^[a-z]{3,}/i.test(unit) ? " " : ""}${unit}`;
const Chart = ({ s, at }: { s: Spec; at: number[] }) => {
  const t = useT(), max = Math.max(...s.items.map((x) => x.value ?? 0), 1e-9), w = 1680 / s.items.length;
  return <><Headline at={0.2}>{s.heading}</Headline>
    <div style={{ position: "absolute", left: 120, right: 120, top: 860, height: 4, background: c.line }} />
    {s.items.map((x, i) => { const p = ease(t, at[i], 1.1), h = Math.max(6, 460 * ((x.value ?? 0) / max)) * p, col = [c.app, c.mcp, c.tool][i % 3]; return <div key={i} style={{ position: "absolute", left: 120 + i * w, width: w, top: 0, opacity: p }}>
      <div style={{ position: "absolute", left: w / 2 - Math.min(110, w * 0.32), width: Math.min(220, w * 0.64), top: 860 - h, height: h, borderRadius: "16px 16px 0 0", background: col }} />
      <div style={{ position: "absolute", width: w, top: 860 - h - 74, textAlign: "center", fontSize: fit(amount(x.value ?? 0, s.unit), 52, w - 20), fontWeight: 700, whiteSpace: "nowrap" }}>{amount(x.value ?? 0, s.unit)}</div>
      <div style={{ position: "absolute", width: w, top: 880, textAlign: "center", fontSize: fit(x.label, 38, w - 20), fontWeight: 600, whiteSpace: "nowrap" }}>{x.label}</div></div>; })}
    {s.source && <Reveal at={1} style={{ position: "absolute", left: 120, right: 120, top: 966, textAlign: "center", fontSize: 28, color: c.dim }}>Source: {s.source}</Reveal>}</>;
};
const Timeline = ({ s, at }: { s: Spec; at: number[] }) => {
  const t = useT(), w = 1680 / s.items.length, x = (i: number) => 120 + w * (i + 0.5), n = s.items.length;
  return <><Headline at={0.2}>{s.heading}</Headline><Wires><line x1={x(0)} x2={x(n - 1)} y1={560} y2={560} stroke={c.line} strokeWidth={6} />{s.items.slice(1).map((_, i) => <line key={i} x1={x(i)} x2={x(i) + w * ease(t, at[i + 1] - 0.3, 0.9)} y1={560} y2={560} stroke={c.mcp} strokeWidth={6} />)}</Wires>
    {s.items.map((k, i) => <Reveal key={i} at={at[i]} style={{ position: "absolute", left: x(i) - w / 2 + 12, width: w - 24, top: 400, textAlign: "center" }}><div style={{ height: 110, fontSize: fit(k.label, 60, w - 30), fontWeight: 700, color: c.mcp }}>{k.label}</div><div style={{ width: 44, height: 44, margin: "28px auto 34px", borderRadius: 22, background: c.bg, border: `8px solid ${c.mcp}`, boxSizing: "border-box" }} /><div style={{ fontSize: 38, lineHeight: 1.3 }}>{k.detail}</div></Reveal>)}</>;
};
const Clip = ({ s, len }: { s: Spec; len: number }) => {
  const from = Math.min(s.startSecond ?? 0, Math.max(0, (s.clipSeconds ?? 0) - 2)), left = Math.max(1, (s.clipSeconds ?? len) - from), rate = Math.min(2, Math.max(1, left / len));
  return <><Headline at={0.2}>{s.heading}</Headline><Reveal at={0.4} style={{ position: "absolute", left: 120, right: 120, top: 225, height: 780, display: "flex", justifyContent: "center" }}><Video src={staticFile(s.clip!)} muted loop playbackRate={rate} trimBefore={Math.round(from * 30)} style={{ maxWidth: 1680, height: 780, objectFit: "contain", borderRadius: 24 }} /></Reveal></>;
};
export const draw = (s: Spec, words: Words, len: number, kicker: string) => {
  const at = cues(s.items, words, len), I = s.items, pal = [c.app, c.mcp, c.tool, c.app, c.mcp];
  switch (s.type) {
    case "title": return <Title kicker={kicker} title={s.heading} icon={ic(s.icon)} />;
    case "list": return <List head={s.heading} items={I.map((x, i) => ({ at: at[i], text: x.label, icon: ic(x.icon), color: pal[i % 3] }))} />;
    case "cards": return <Cards head={s.heading} cards={I.map((x, i) => ({ at: at[i], title: x.label, body: x.detail ?? "", icon: ic(x.icon), color: pal[i] }))} />;
    case "statement": return <Statement lines={I.map((x, i) => ({ at: at[i], text: x.label, color: [c.text, c.mcp, c.app][i] }))} />;
    case "chain": { const gap = 140, w = Math.min(420, (1680 - gap * (I.length - 1)) / I.length), all = w * I.length + gap * (I.length - 1), x = (i: number) => 960 - all / 2 + w / 2 + i * (w + gap); return <><Headline at={0.2}>{s.heading}</Headline>
      {I.map((n, i) => <div key={i}>{i > 0 && <Link from={[x(i - 1) + w / 2 + 6, 560]} to={[x(i) - w / 2 - 8, 560]} at={at[i] - 0.2} color={c.mcp} />}<Node x={x(i)} y={560} w={w} h={150} at={at[i]} color={pal[i]} label={n.label} icon={ic(n.icon)} />
        {n.detail && <Reveal at={at[i] + 0.3} style={{ position: "absolute", left: x(i) - w / 2 - 40, width: w + 80, top: 665, textAlign: "center", fontSize: 36, lineHeight: 1.3, color: c.dim }}>{n.detail}</Reveal>}</div>)}</>; }
    case "hub": { const [mid, ...rest] = I, L = rest.filter((_, i) => i % 2 === 0).length, y = (i: number) => { const col = i % 2 === 0 ? L : rest.length - L, k = Math.floor(i / 2); return 600 + (k - (col - 1) / 2) * 270; }; return <><Headline at={0.2}>{s.heading}</Headline>
      {rest.map((n, i) => { const l = i % 2 === 0; return <div key={i}><Link from={l ? [560, y(i)] : [1130, 600]} to={l ? [785, 600] : [1355, y(i)]} at={at[i + 1]} color={pal[(i % 2) * 2]} /><Node x={l ? 340 : 1580} y={y(i)} w={430} h={130} at={at[i + 1]} color={pal[(i % 2) * 2]} label={n.label} icon={ic(n.icon)} /></div>; })}
      <Node x={960} y={600} w={330} h={180} at={at[0]} color={c.mcp} label={mid.label} icon={ic(mid.icon)} glow={0.7} /></>; }
    case "flow": return <Flow head={s.heading} lanes={s.lanes!.map((l, i) => ({ id: l.label, label: l.label, icon: ic(l.icon), color: [c.dim, c.app, c.mcp, c.tool, c.dim][i] }))} steps={I.map((x, i) => ({ n: i + 1, at: at[i], from: x.from!, to: x.to, text: x.label, color: [c.dim, c.app, c.mcp, c.tool, c.dim][s.lanes!.findIndex((l) => l.label === x.from)] }))} />;
    case "code": { const lines = s.code!.trimEnd().split("\n"); return <CodeView head={s.heading} file={s.file ?? ""} code={s.code!} top={250} size={Math.min(40, 620 / (lines.length * 1.42), 1580 / (Math.max(...lines.map((l) => l.length), 1) * 0.602))} focus={I.map((x, i) => ({ at: at[i], note: x.label, lines: Array.from({ length: Math.max(1, (x.lineEnd ?? x.lineStart ?? 1) - (x.lineStart ?? 1) + 1) }, (_, k) => (x.lineStart ?? 1) - 1 + k) }))} />; }
    case "chat": return <AbsoluteFill style={{ justifyContent: "center", padding: "60px 360px 100px" }}><div style={{ display: "flex", flexDirection: "column", gap: 36 }}>{I.map((x, i) => <Bubble key={i} at={at[i]} me={x.from === "user"}>{x.label}</Bubble>)}</div></AbsoluteFill>;
    case "compare": { const step = Math.min(170, 580 / I.length), cell = (t: number, x: number, y: number, text: string, col: string, w: number, size = 48) => <Reveal at={t} style={{ position: "absolute", left: x, top: y, width: w, fontSize: fit(text, size, w), fontWeight: 600, color: col, whiteSpace: "nowrap" }}>{text}</Reveal>; return <><Headline at={0.2}>{s.heading}</Headline>
      {cell(0.5, 560, 290, s.left ?? "", c.app, 580)}{cell(0.7, 1200, 290, s.right ?? "", c.mcp, 600)}
      {I.map((r, i) => { const y = 380 + i * step; return <div key={i}><Reveal at={at[i]} style={{ position: "absolute", left: 120, right: 120, top: y, height: 3, background: c.line }}>{null}</Reveal>{cell(at[i], 120, y + step / 2 - 28, r.label, c.dim, 400, 40)}{cell(at[i] + 0.2, 560, y + step / 2 - 32, r.detail ?? "", c.text, 580)}{cell(at[i] + 0.4, 1200, y + step / 2 - 32, r.right ?? "", c.text, 600)}</div>; })}</>; }
    case "chart": return <Chart s={s} at={at} />;
    case "timeline": return <Timeline s={s} at={at} />;
    case "clip": return <Clip s={s} len={len} />;
    case "stat": return <AbsoluteFill style={{ justifyContent: "center", padding: "0 160px 40px" }}><Reveal at={at[0]} style={{ fontSize: fit(I[0].label, 330, 1560), fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: c.mcp }}>{I[0].label}</Reveal><Reveal at={at[0] + 0.5} style={{ fontSize: 64, fontWeight: 600, marginTop: 34, lineHeight: 1.2 }}>{I[0].detail}</Reveal>{s.source && <Reveal at={at[0] + 1} style={{ fontSize: 30, color: c.dim, marginTop: 34 }}>Source: {s.source}</Reveal>}</AbsoluteFill>;
    case "myth": return <><Headline at={0.2}>{s.heading}</Headline>{I.map((x, i) => { const h = 620 / I.length, top = 290 + i * h; return <div key={i}><Reveal at={at[i]} style={{ position: "absolute", left: 120, top, width: 790, height: h - 36, boxSizing: "border-box", padding: "26px 38px", borderRadius: 28, border: `3px solid ${c.bad}`, background: c.panel }}><div style={{ color: c.bad, fontWeight: 700, fontSize: 36 }}>Myth</div><div style={{ fontSize: 44, lineHeight: 1.2, marginTop: 8 }}>{x.label}</div></Reveal>
      <Reveal at={Math.min(at[i] + 2.2, (at[i + 1] ?? len) - 0.8)} style={{ position: "absolute", left: 1010, top, width: 790, height: h - 36, boxSizing: "border-box", padding: "26px 38px", borderRadius: 28, border: `3px solid ${c.tool}`, background: c.panel }}><div style={{ color: c.tool, fontWeight: 700, fontSize: 36 }}>Fact</div><div style={{ fontSize: 44, lineHeight: 1.2, marginTop: 8 }}>{x.detail}</div></Reveal></div>; })}</>;
    case "take": return <AbsoluteFill style={{ justifyContent: "center", padding: "0 160px 40px" }}><Reveal at={0.2} style={{ fontSize: 48, fontWeight: 700, color: c.mcp }}>My take</Reveal>{I.map((x, i) => <Reveal key={i} at={at[i]} style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", marginTop: 28 }}>{x.label}</Reveal>)}</AbsoluteFill>;
    case "image": return <><Headline at={0.2}>{s.heading}</Headline><Reveal at={0.5} style={{ position: "absolute", left: 120, right: 120, top: 240, height: 750, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={staticFile(s.image!)} style={{ maxWidth: 1680, maxHeight: 750, borderRadius: 24, border: `3px solid ${c.line}` }} /></Reveal></>;
  }
  throw new Error(`Unknown scene type ${s.type}`);
};
