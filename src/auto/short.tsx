// Vertical Short: 1080x1920, big captions that follow the voice. Kept clear of YouTube's buttons (right edge and bottom).
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { icons } from "../lib/icons";
import { applyTheme, c } from "../lib/theme";
import { ease, timeline, useT, type Timing } from "../lib/timing";
import { Backdrop, fit, Reveal } from "../lib/ui";
import { cues, type Spec } from "./draw";
type Words = Timing["scenes"][number]["words"];
export type ShortProps = { id: string; timing: Timing; specs: Spec[]; theme?: string };
const TAIL = 0.6, W = 900;
export const shortSeconds = (t: Timing) => timeline(t).total + TAIL;
/** Groups of up to three words, never across a sentence end. */
const groups = (words: Words) => words.reduce<Words[]>((g, w) => { const last = g[g.length - 1]; if (!last || last.length > 2 || /[.,!?;:]$/.test(last[last.length - 1].text)) g.push([w]); else last.push(w); return g; }, []);
const Captions = ({ words }: { words: Words }) => {
  const t = useT(), all = groups(words), k = all.findLastIndex((g) => t >= g[0].start - 0.08); if (k < 0) return null;
  const g = all[k], text = g.map((w) => w.text).join(" "), said = g.findLastIndex((w) => t >= w.start - 0.05);
  return <div style={{ position: "absolute", left: 60, width: W, top: 1190, height: 210, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.26em", fontSize: fit(text, 92, W), fontWeight: 800, whiteSpace: "nowrap", letterSpacing: "-0.01em" }}>{g.map((w, i) => <span key={i} style={{ color: i === said ? c.mcp : c.text }}>{w.text}</span>)}</div>;
};
const Picture = ({ s, words, len }: { s: Spec; words: Words; len: number }) => {
  const at = cues(s.items, words, len), I = s.items, t = useT(), pal = [c.app, c.mcp, c.tool, c.app];
  const Icon = (n?: string) => icons[(n ?? "sparkles") as keyof typeof icons] ?? icons.sparkles;
  const box = { position: "absolute", left: 60, width: W, top: 250, height: 860, display: "flex", flexDirection: "column", justifyContent: "center" } as const;
  if (s.type === "list") return <div style={{ ...box, gap: 28 }}><Reveal at={0.1} style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, marginBottom: 14 }}>{s.heading}</Reveal>{I.map((x, i) => { const K = Icon(x.icon); return <Reveal key={i} at={at[i]} style={{ display: "flex", alignItems: "center", gap: 28, padding: "24px 32px", borderRadius: 28, background: c.panel, border: `4px solid ${pal[i % 4]}`, fontSize: 50, fontWeight: 700, lineHeight: 1.15 }}><K size={64} color={pal[i % 4]} style={{ flex: "none" }} />{x.label}</Reveal>; })}</div>;
  if (s.type === "compare") return <div style={{ ...box, gap: 32 }}>{[s.left, s.right].map((name, i) => { const x = I[i], K = Icon(x?.icon); return <Reveal key={i} at={i ? at[1] : 0.1} style={{ padding: "40px 44px", borderRadius: 36, background: c.panel, border: `5px solid ${pal[i]}` }}><div style={{ display: "flex", alignItems: "center", gap: 24, color: pal[i], fontWeight: 800, fontSize: fit(name, 76, 680) }}><K size={76} />{name}</div><div style={{ fontSize: 50, lineHeight: 1.2, marginTop: 18, fontWeight: 600 }}>{x?.label}</div></Reveal>; })}</div>;
  const K = Icon(s.icon ?? I[0]?.icon), big = s.type === "stat" ? I[0].label : s.heading, size = s.type === "stat" ? fit(big, 260, W) : Math.min(124, W / (Math.max(...big.split(/\s+/).map((w) => w.length)) * 0.6));
  return <div style={{ ...box, gap: 40 }}><div style={{ opacity: ease(t, 0, 0.5) }}><K size={150} color={c.app} strokeWidth={1.8} /></div><Reveal at={0} style={{ fontSize: size, fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em", color: s.type === "stat" ? c.mcp : c.text }}>{big}</Reveal>{s.type === "stat" && <Reveal at={0.4} style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.2 }}>{I[0].detail}</Reveal>}</div>;
};
export const Short = ({ id, timing, specs, theme }: ShortProps) => {
  applyTheme(theme); const { fps } = useVideoConfig(), tl = timeline(timing), f = (s: number) => Math.round(s * fps), t = useT();
  return <AbsoluteFill style={{ fontFamily: c.sans, color: c.text }}><Backdrop />
    <div style={{ position: "absolute", left: 60, width: W, top: 150, height: 10, borderRadius: 5, background: c.line }}><div style={{ height: 10, borderRadius: 5, background: c.mcp, width: `${Math.min(100, (t / tl.total) * 100)}%` }} /></div>
    {tl.scenes.map((s, i) => <Sequence key={s.id} from={f(s.start)} durationInFrames={f(s.start + s.length + (i === tl.scenes.length - 1 ? TAIL : 0)) - f(s.start)}><Picture s={specs[i]} words={s.words} len={s.length} /><Captions words={s.words} /></Sequence>)}
    {tl.scenes.map((s) => <Audio key={s.id} from={f(s.start)} src={staticFile(s.file)} />)}
    <Audio src={staticFile(`${id}/music.wav`)} volume={0.1} /></AbsoluteFill>;
};
