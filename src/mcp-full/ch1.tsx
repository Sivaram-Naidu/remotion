import { AppWindow, Blocks, Calendar, Camera, Code, Database, Folder, Hammer, Keyboard, Laptop, Mail, MapPin, MessageSquare, NotebookPen, Plug, Printer, Sparkles } from "lucide-react";
import type { At, Visual } from "../lib/chapter";
import { Link, List, Statement, Title } from "../lib/kit";
import { c } from "../lib/theme";
import { ease, useT } from "../lib/timing";
import { Bubble, Headline, Node, Reveal, Wire, Wires } from "../lib/ui";

/** The tangle turns into MCP in one continuous picture across three scenes. */
const Graph = ({ at }: { at: At }) => {
  const t = useT();
  const apps = [{ y: 380, l: "Chat app", i: MessageSquare }, { y: 610, l: "Code editor", i: Code }, { y: 840, l: "Notes app", i: NotebookPen }];
  const tools = [{ y: 340, l: "Files", i: Folder }, { y: 520, l: "Database", i: Database }, { y: 700, l: "Calendar", i: Calendar }, { y: 880, l: "Email", i: Mail }];
  const L = 485, R = 1435, link = at("twelve:link"), seven = at("shared:seven"), turn = at("shared:different"), hub = at("shared:one");
  const gone = ease(t, turn, 1.2);
  const wires = apps.flatMap((a, i) => tools.map((b, j) => ({ a, b, p: ease(t, i + j === 0 ? at("custom:code") : i === 0 && j === 1 ? at("custom:somebody#2") : link + (i * 4 + j) * 0.24, 0.8) })));
  const drawn = wires.filter((d) => d.p > 0.05).length, after = t >= seven;
  return <>
    <div style={{ opacity: 1 - ease(t, turn - 0.6, 0.4) }}><Headline at={at("custom:custom")}>Custom code for every pair</Headline></div>
    <Headline at={turn}>One shared way to talk</Headline>
    <Wires>
      {wires.map((d, i) => <Wire key={i} from={[L, d.a.y]} to={[R, d.b.y]} p={d.p} color={c.bad} opacity={0.85 * (1 - gone)} />)}
      {apps.map((a, i) => <Wire key={a.l} from={[L, a.y]} to={[835, 610]} p={ease(t, at("shared:app") + i * 0.25, 0.9)} color={c.app} width={6} />)}
      {tools.map((b, i) => <Wire key={b.l} from={[R, b.y]} to={[1085, 610]} p={ease(t, at("shared:tool") + i * 0.22, 0.9)} color={c.tool} width={6} />)}
    </Wires>
    {apps.map((a, i) => <Node key={a.l} x={305} w={360} y={a.y} at={i === 0 ? at("custom:chat") : at("twelve:three") + i * 0.2} color={c.app} label={a.l} icon={a.i} />)}
    {tools.map((b, i) => <Node key={b.l} x={1600} y={b.y} at={i === 0 ? at("custom:files") : i === 1 ? at("custom:database") : at("twelve:four") + i * 0.2} color={c.tool} label={b.l} icon={b.i} />)}
    <Node x={960} y={610} w={250} h={170} at={hub} color={c.mcp} label="MCP" icon={Plug} glow={0.7 * ease(t, hub, 1.2)} />
    <Reveal at={link} style={{ position: "absolute", left: 660, width: 600, top: 895, textAlign: "center", fontSize: 48, fontWeight: 600, color: after ? c.mcp : c.bad }}>
      <span style={{ fontSize: 92, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{after ? 7 : drawn}</span> integrations
    </Reveal>
  </>;
};
const Outside = ({ at }: { at: At }) => <>
  <Headline at={0.2}>What the model can see</Headline>
  <Reveal at={at("model")} style={{ position: "absolute", left: 170, top: 270, width: 700, height: 700, borderRadius: 350, boxSizing: "border-box", border: `3px solid ${c.app}`, background: `${c.app}12` }}>{null}</Reveal>
  <Node x={520} y={420} w={300} at={at("model")} color={c.app} label="AI model" icon={Sparkles} />
  <Node x={520} y={610} w={480} at={at("training")} color={c.dim} label="Its training" icon={Blocks} />
  <Node x={520} y={770} w={480} at={at("conversation")} color={c.dim} label="This conversation" icon={MessageSquare} />
  <Node x={1400} y={430} w={420} at={at("calendar")} color={c.tool} label="Your calendar" icon={Calendar} />
  <Node x={1400} y={620} w={420} at={at("files")} color={c.tool} label="Your files" icon={Folder} />
  <Node x={1400} y={810} w={420} at={at("database")} color={c.tool} label="Your database" icon={Database} />
  <Reveal at={at("outside")} style={{ position: "absolute", left: 1190, width: 420, top: 900, textAlign: "center", fontSize: 44, fontWeight: 600, color: c.bad }}>Out of reach</Reveal>
</>;
export const ch1: Visual[] = [
  { scenes: ["title"], draw: (at) => <Title kicker="From the ground up" title="Model Context Protocol" at={at("welcome")} icon={Plug} /> },
  { scenes: ["roadmap"], draw: (at) => <List head="Five short chapters" items={[
    { at: at("first"), text: "Why MCP exists", icon: Plug }, { at: at("parts"), text: "Host, client, server", icon: AppWindow }, { at: at("offer"), text: "Tools, resources, prompts", icon: Blocks }, { at: at("local"), text: "Local and remote servers", icon: MapPin }, { at: at("build"), text: "Build one, safely", icon: Hammer }]} /> },
  { scenes: ["hook"], draw: (at) => <div style={{ position: "absolute", left: 360, top: 210, width: 1200, display: "flex", flexDirection: "column", gap: 40 }}>
    <Bubble at={at("explain")} me>Why is the sky blue?</Bubble>
    <Bubble at={at("answers")}>Air scatters blue light more than red light, so blue reaches you from every direction.</Bubble>
    <Bubble at={at("what's")} me>What’s on my calendar this Friday?</Bubble>
    <Bubble at={at("sorry")}>Sorry, I can’t see your calendar.</Bubble></div> },
  { scenes: ["why"], draw: (at) => <Outside at={at} /> },
  { scenes: ["custom", "twelve", "shared"], draw: (at) => <Graph at={at} /> },
  { scenes: ["usb"], draw: (at) => <>
    <Headline at={at("usb")}>A bit like USB</Headline>
    {[{ l: "Printer", i: Printer, w: "printers", y: 390 }, { l: "Keyboard", i: Keyboard, w: "keyboards", y: 610 }, { l: "Camera", i: Camera, w: "cameras", y: 830 }].map((d) => <div key={d.l}>
      <Link from={[485, d.y]} to={[830, 610]} at={at("one")} color={c.mcp} /><Node x={320} y={d.y} at={at(d.w)} color={c.tool} label={d.l} icon={d.i} /></div>)}
    <Link from={[1090, 610]} to={[1430, 610]} at={at("worked")} color={c.mcp} />
    <Node x={960} y={610} w={260} h={150} at={at("one", -0.3)} color={c.mcp} label="USB" icon={Plug} />
    <Node x={1600} y={610} w={340} h={150} at={at("port")} color={c.app} label="Computer" icon={Laptop} /></> },
  { scenes: ["open"], draw: (at) => <Statement lines={[{ at: at("open"), text: "An open standard" }, { at: at("supported"), text: "Supported by many AI apps", color: c.app }, { at: at("write"), text: "Write once, use in many places", color: c.mcp }]} /> },
  { scenes: ["wrap"], draw: (at) => <><Headline at={0.2}>One common way out</Headline>
    <Link from={[565, 600]} to={[830, 600]} at={at("one")} color={c.mcp} /><Link from={[1090, 600]} to={[1350, 600]} at={at("reach")} color={c.mcp} />
    <Node x={390} y={600} w={350} h={150} at={at("ai")} color={c.app} label="AI apps" icon={Sparkles} /><Node x={960} y={600} w={260} h={150} at={at("mcp")} color={c.mcp} label="MCP" icon={Plug} /><Node x={1540} y={600} w={380} h={150} at={at("outside")} color={c.tool} label="Your tools" icon={Blocks} /></> },
];
