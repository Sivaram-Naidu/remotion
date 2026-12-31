import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { Sparkles } from "lucide-react";
import { fitText } from "@remotion/layout-utils";
import { useEffect, useState } from "react";
import { AbsoluteFill, Img, useDelayRender } from "remotion";
import { icons } from "../lib/icons";
import { c } from "../lib/theme";
import { Backdrop } from "../lib/ui";
const { fontFamily: font, waitUntilDone } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });
export type ThumbProps = { layout: "hub" | "versus" | "photo" | "bold"; headline: string; accent: string; icon: string; around: string[]; left: { label: string; icon: string }; right: { label: string; icon: string }; image?: string };
export const sample: ThumbProps = { layout: "hub", headline: "MCP\nmade simple", accent: "MCP", icon: "plug", around: ["folder", "database", "calendar", "mail"], left: { label: "Local", icon: "laptop" }, right: { label: "Remote", icon: "cloud" } };
const I = ({ n, size, color }: { n: string; size: number; color: string }) => { const C = icons[n] ?? Sparkles; return <C size={size} color={color} strokeWidth={2.3} />; };

const Headline = ({ text, accent, w, h, max, center }: { text: string; accent: string; w: number; h: number; max: number; center?: boolean }) => {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const size = Math.min(max, h / Math.max(lines.length, 1), ...lines.map((l) => fitText({ text: l, withinWidth: w, fontFamily: font, fontWeight: 800, letterSpacing: "-0.035em" }).fontSize));
  const a = accent.trim().toLowerCase();
  return <div style={{ fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: "-0.035em", color: c.text, textAlign: center ? "center" : "left", whiteSpace: "nowrap" }}>
    {lines.map((l, i) => { const k = a ? l.toLowerCase().indexOf(a) : -1; return <div key={i}>{k < 0 ? l : <>{l.slice(0, k)}<span style={{ color: c.mcp }}>{l.slice(k, k + a.length)}</span>{l.slice(k + a.length)}</>}</div>; })}
  </div>;
};
const Tile = ({ x, y, s, n, color, glow }: { x: number; y: number; s: number; n: string; color: string; glow?: boolean }) => (
  <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, boxSizing: "border-box", borderRadius: s * 0.24, border: `6px solid ${color}`, background: c.panel, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: glow ? `0 0 70px ${color}77` : "none" }}><I n={n} size={s * 0.54} color={color} /></div>
);
const Panel = ({ x, d, color }: { x: number; d: { label: string; icon: string }; color: string }) => (
  <div style={{ position: "absolute", left: x, top: 330, width: 500, height: 325, boxSizing: "border-box", borderRadius: 40, border: `7px solid ${color}`, background: c.panel, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
    <I n={d.icon} size={140} color={color} /><Headline text={d.label} accent="" w={420} h={90} max={84} center /></div>
);
/** Text is measured, so nothing is drawn until the font has loaded. */
export const Thumbnail = (p: ThumbProps) => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("font")), [ready, setReady] = useState(false);
  useEffect(() => { waitUntilDone().then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(handle); }, [ready, handle, continueRender]);
  return ready ? <Design {...p} /> : null;
};
const Design = (p: ThumbProps) => {
  const col = { position: "absolute", left: 64, top: 0, bottom: 0, display: "flex", alignItems: "center" } as const;
  if (p.layout === "versus") return <AbsoluteFill><Backdrop />
    <div style={{ position: "absolute", left: 50, right: 50, top: 40, height: 260, display: "flex", alignItems: "center", justifyContent: "center" }}><Headline text={p.headline} accent={p.accent} w={1160} h={250} max={170} center /></div>
    <Panel x={64} d={p.left} color={c.app} /><Panel x={716} d={p.right} color={c.mcp} />
    <div style={{ position: "absolute", left: 580, top: 432, width: 120, height: 120, borderRadius: 60, background: c.text, color: c.bg, fontFamily: font, fontWeight: 800, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>vs</div>
  </AbsoluteFill>;
  if (p.layout === "photo" && p.image) return <AbsoluteFill><Backdrop />
    <div style={col}><Headline text={p.headline} accent={p.accent} w={570} h={580} max={170} /></div>
    <div style={{ position: "absolute", left: 690, top: 60, width: 540, height: 600, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={p.image} style={{ maxWidth: 540, maxHeight: 600, boxSizing: "border-box", borderRadius: 32, border: `7px solid ${c.mcp}` }} /></div>
  </AbsoluteFill>;
  if (p.layout === "hub") { const pts = [[790, 150], [1130, 150], [790, 550], [1130, 550]], colors = [c.app, c.tool, c.tool, c.app]; return <AbsoluteFill><Backdrop />
    <div style={col}><Headline text={p.headline} accent={p.accent} w={590} h={580} max={180} /></div>
    <svg width={1280} height={720} style={{ position: "absolute" }}>{p.around.slice(0, 4).map((_, i) => <line key={i} x1={960} y1={350} x2={pts[i][0]} y2={pts[i][1]} stroke={colors[i]} strokeWidth={10} />)}</svg>
    {p.around.slice(0, 4).map((n, i) => <Tile key={i} x={pts[i][0]} y={pts[i][1]} s={146} n={n} color={colors[i]} />)}<Tile x={960} y={350} s={226} n={p.icon} color={c.mcp} glow />
  </AbsoluteFill>; }
  return <AbsoluteFill><Backdrop /><div style={{ position: "absolute", left: 64, top: 56 }}><I n={p.icon} size={170} color={c.mcp} /></div>
    <div style={{ position: "absolute", left: 64, bottom: 60 }}><Headline text={p.headline} accent={p.accent} w={1150} h={410} max={230} /></div></AbsoluteFill>;
};
