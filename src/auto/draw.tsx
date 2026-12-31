import { Sparkles } from "lucide-react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Cards, CodeView, Flow, Link, List, Statement, Title } from "../lib/kit";
import { icons } from "../lib/icons";
import { c } from "../lib/theme";
import { Bubble, fit, Headline, Node, Reveal } from "../lib/ui";

/** Scene description written by Claude and cleaned in youtube/video.mjs. */
export type Item = { label: string; detail?: string; right?: string; icon?: string; cue?: string; from?: string; to?: string; lineStart?: number; lineEnd?: number };
export type Spec = { type: string; heading: string; icon?: string; items: Item[]; lanes?: { label: string; icon: string }[]; code?: string; file?: string; left?: string; right?: string; image?: string };
type Words = { text: string; start: number }[];
const pal = [c.app, c.mcp, c.tool, c.app, c.mcp], ic = (n?: string) => icons[n ?? ""] ?? Sparkles;
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
/** When each item is spoken. If its cue is not in the narration (for example after an edit), items are spread evenly. */
const cues = (items: Item[], words: Words, len: number) => {
  const w = words.map((x) => norm(x.text)); let from = 0, last = 0.2;
  return items.map((it, i) => {
    const q = (it.cue ?? "").split(/\s+/).map(norm).filter(Boolean);
    const find = (s: number) => { for (let k = s; q.length && k + q.length <= w.length; k++) if (q.every((x, j) => w[k + j] === x)) return k; return -1; };
    const k = find(from); let t = k >= 0 ? words[k].start : 0.5 + Math.max(0, len - 2.5) * (i / items.length);
    if (k >= 0) from = k; t = Math.max(t, last + (i ? 0.25 : 0)); last = t; return t;
  });
};
export const draw = (s: Spec, words: Words, len: number, kicker: string) => {
  const at = cues(s.items, words, len), I = s.items;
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
    case "image": return <><Headline at={0.2}>{s.heading}</Headline><Reveal at={0.5} style={{ position: "absolute", left: 120, right: 120, top: 240, height: 750, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={staticFile(s.image!)} style={{ maxWidth: 1680, maxHeight: 750, borderRadius: 24, border: `3px solid ${c.line}` }} /></Reveal></>;
  }
  throw new Error(`Unknown scene type ${s.type}`);
};
