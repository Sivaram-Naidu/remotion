import { AppWindow, Calendar, Cloud, Folder, Globe, KeyRound, Laptop, MapPin, Server, User, Users } from "lucide-react";
import type { At, Visual } from "../lib/chapter";
import { Cards, Flow, Link, Title, Zone } from "../lib/kit";
import { c } from "../lib/theme";
import { Headline, Mono, Node, Reveal } from "../lib/ui";

const chip = (at: number, left: number, w: number, text: string, sub: string) => <Reveal at={at} style={{ position: "absolute", left, top: 800, width: w, boxSizing: "border-box", padding: "18px 28px", borderRadius: 16, background: c.bg, border: `2px solid ${c.line}` }}><div style={{ fontSize: 30, color: c.dim }}>{sub}</div><Mono color={c.mcp} size={34}>{text}</Mono></Reveal>;
const Table = ({ at }: { at: At }) => {
  const rows = [["Start", "Your app starts it", "started", "Already running", "running"], ["Talks over", "Standard I/O (stdio)", "standard", "HTTPS", "https"], ["Usually serves", "One person", "one", "Many people", "many"]];
  const cell = (when: number, x: number, y: number, text: string, col: string, bold = true) => <Reveal key={text} at={when} style={{ position: "absolute", left: x, top: y, fontSize: bold ? 50 : 42, fontWeight: bold ? 600 : 400, color: col }}>{text}</Reveal>;
  return <>
    <Headline at={0.2}>Side by side</Headline>
    {cell(at("local"), 560, 290, "Local", c.app)}{cell(at("remote"), 1220, 290, "Remote", c.mcp)}
    {rows.map((r, i) => <div key={r[0]}><Reveal at={at(r[2], -0.4)} style={{ position: "absolute", left: 120, right: 120, top: 390 + i * 170, height: 3, background: c.line }}>{null}</Reveal>
      {cell(at(r[2], -0.3), 120, 445 + i * 170, r[0], c.dim, false)}{cell(at(r[2]), 560, 440 + i * 170, r[1], c.text)}{cell(at(r[4]), 1220, 440 + i * 170, r[3], c.text)}</div>)}
  </>;
};
export const ch4: Visual[] = [
  { scenes: ["title"], draw: () => <Title kicker="Chapter 4" title="Local and remote servers" icon={MapPin} /> },
  { scenes: ["local"], draw: (at) => <>
    <Headline at={0.2}>Local MCP server</Headline>
    <Zone x={120} y={260} w={1680} h={720} label="Your PC" color={c.app} icon={Laptop} at={at("pc")} />
    <Link from={[660, 460]} to={[1260, 460]} at={at("starts")} color={c.dim} label="starts it" />
    <Link from={[660, 570]} to={[1260, 570]} at={at("input")} color={c.mcp} label="standard input" />
    <Link from={[1260, 680]} to={[660, 680]} at={at("output")} color={c.tool} label="standard output" />
    <Node x={460} y={570} w={400} h={330} at={at("app")} color={c.app} label="AI app" icon={AppWindow} /><Node x={1460} y={570} w={400} h={330} at={at("server")} color={c.tool} label="MCP server" icon={Server} />
    {chip(at("npx"), 260, 660, "npx -y some-mcp-server", "JavaScript")}{chip(at("python"), 1000, 660, "python server.py", "Python")}</> },
  { scenes: ["lflow", "lflow2"], draw: (at) => <Flow head="Local control flow" zones={[{ from: "u", to: "f", label: "Everything on your PC", color: c.app }]} lanes={[{ id: "u", label: "You", icon: User, color: c.dim }, { id: "a", label: "AI app (client)", icon: AppWindow, color: c.app }, { id: "s", label: "Local MCP server", icon: Server, color: c.tool }, { id: "f", label: "Your files", icon: Folder, color: c.dim }]} steps={[
    { n: 1, at: at("lflow:one"), from: "u", to: "a", text: "Open the app", color: c.dim }, { n: 2, at: at("lflow:launches"), from: "a", to: "s", text: "Start: npx / python", color: c.app }, { n: 3, at: at("lflow:asks"), from: "a", to: "s", text: "Which tools?" }, { at: at("lflow:replies"), from: "s", to: "a", text: "list_events", color: c.tool }, { n: 4, at: at("lflow:ask"), from: "u", to: "a", text: "What’s on Friday?", color: c.dim },
    { n: 5, at: at("lflow2:writes"), from: "a", to: "s", text: "stdin: call tool" }, { n: 6, at: at("lflow2:reading"), from: "s", to: "f", text: "Read calendar file", color: c.dim }, { n: 7, at: at("lflow2:writes#2"), from: "s", to: "a", text: "stdout: 2 events", color: c.tool }, { at: at("lflow2:get"), from: "a", to: "u", text: "Your answer", color: c.app }]} /> },
  { scenes: ["remote"], draw: (at) => <>
    <Headline at={0.2}>Remote MCP server</Headline>
    <Zone x={120} y={270} w={600} h={400} label="Your PC" color={c.app} icon={Laptop} at={at("lives")} /><Zone x={1080} y={270} w={720} h={400} label="Cloud" color={c.mcp} icon={Cloud} at={at("cloud")} />
    <Link from={[610, 480]} to={[1130, 480]} at={at("connects")} color={c.mcp} label="HTTPS" /><Link from={[610, 850]} to={[1290, 548]} at={at("many")} color={c.dim} />
    <Node x={420} y={480} w={370} h={130} at={at("app")} color={c.app} label="AI app" icon={AppWindow} /><Node x={1290} y={480} w={310} h={130} at={at("server", 0.1)} color={c.tool} label="Server" icon={Server} />
    <Link from={[1445, 480]} to={[1520, 480]} at={at("cloud", 0.6)} color={c.tool} /><Node x={1645} y={480} w={240} h={130} at={at("cloud", 0.4)} color={c.dim} label="Data" icon={Calendar} />
    <Reveal at={at("address")} style={{ position: "absolute", left: 200, top: 585 }}><Mono color={c.mcp} size={32}>https://example.com/mcp</Mono></Reveal>
    <Node x={420} y={850} w={370} h={130} at={at("many")} color={c.dim} label="Other people" icon={Users} /></> },
  { scenes: ["rflow", "rflow2"], draw: (at) => <Flow head="Remote control flow" zones={[{ from: "u", to: "a", label: "Your PC", color: c.app }, { from: "k", to: "d", label: "Internet, over HTTPS", color: c.mcp }]} lanes={[{ id: "u", label: "You", icon: User, color: c.dim }, { id: "a", label: "AI app", icon: AppWindow, color: c.app }, { id: "k", label: "Sign-in", icon: KeyRound, color: c.mcp }, { id: "s", label: "MCP server", icon: Server, color: c.tool }, { id: "d", label: "Calendar", icon: Calendar, color: c.dim }]} steps={[
    { n: 1, at: at("rflow:sends"), from: "a", to: "s", text: "Request", color: c.app }, { n: 2, at: at("rflow:not"), from: "s", to: "a", text: "Please sign in first (401)", color: c.bad }, { n: 3, at: at("rflow:browser"), from: "u", to: "k", text: "Approve access in browser", color: c.dim }, { n: 4, at: at("rflow:receives"), from: "k", to: "a", text: "Token" },
    { n: 5, at: at("rflow2:sends"), from: "a", to: "s", text: "Request + token", color: c.app }, { n: 6, at: at("rflow2:checks"), from: "s", text: "Check token", color: c.tool }, { at: at("rflow2:calls"), from: "s", to: "d", text: "Get events", color: c.dim }, { n: 7, at: at("rflow2:travels"), from: "s", to: "a", text: "2 events", color: c.tool }, { at: at("rflow2:writes"), from: "a", to: "u", text: "Your answer", color: c.app }]} /> },
  { scenes: ["compare"], draw: (at) => <Table at={at} /> },
  { scenes: ["choose"], draw: (at) => <Cards head="Which should you choose?" cards={[{ at: at("local"), title: "Go local", body: <>Files and programs on your machine<br /><br />Learning and experimenting</>, icon: Laptop, color: c.app }, { at: at("remote"), title: "Go remote", body: <>A whole team needs the same server<br /><br />The data already lives online</>, icon: Globe, color: c.mcp }]} /> },
  { scenes: ["same"], draw: (at) => <>
    <Headline at={0.3}>Same server, different path</Headline>
    {[{ y: 430, l: "stdio", s: "local", col: c.app }, { y: 770, l: "HTTPS", s: "remote", col: c.mcp }].map((r) => <div key={r.l}><Link from={[525, 600]} to={[730, r.y]} at={at("path")} color={r.col} /><Link from={[1190, r.y]} to={[1390, 600]} at={at("path", 0.6)} color={r.col} /><Node x={960} y={r.y} w={450} at={at("path")} color={r.col} label={`${r.l} (${r.s})`} icon={r.s === "local" ? Laptop : Globe} /></div>)}
    <Node x={350} y={600} w={350} h={150} at={at("tools")} color={c.app} label="AI app" icon={AppWindow} /><Node x={1595} y={600} w={410} h={150} at={at("tools")} color={c.tool} label="MCP server" icon={Server} />
    <Reveal at={at("resources")} style={{ position: "absolute", left: 1390, width: 410, top: 700, textAlign: "center", fontSize: 38, color: c.dim, lineHeight: 1.35 }}>same tools, resources and prompts</Reveal></> },
  { scenes: ["wrap"], draw: (at) => <Cards head="Two homes for a server" focus={false} h={420} cards={[{ at: at("local"), title: "Local", body: "Beside you", icon: Laptop, color: c.app }, { at: at("remote"), title: "Remote", body: "Out in the cloud", icon: Cloud, color: c.mcp }]} /> },
];
