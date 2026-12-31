import { Audio } from "@remotion/media";
import { AppWindow, BookOpen, Calendar, Code, Database, Folder, Mail, MessageSquare, NotebookPen, Plug, Server, Sparkles, Wrench } from "lucide-react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import timing from "../../projects/mcp-pilot/timing.json";
import { c } from "../lib/theme";
import { ease, timeline, useT } from "../lib/timing";
import { Backdrop, Bubble, Headline, Mono, Node, Reveal, Scene, Wire, Wires } from "../lib/ui";

const tl = timeline(timing);
const { cue, scene } = tl;
export const pilotSeconds = tl.total + 1.5;

const Hook = () => {
  const t = useT();
  const cut = cue("hook", "connections");
  const tools = [{ y: 330, l: "Calendar", i: Calendar }, { y: 540, l: "Files", i: Folder }, { y: 750, l: "Database", i: Database }];
  const brain = cue("hook", "brain");
  return (
    <Scene length={scene("hook").length}>
      <div style={{ position: "absolute", left: 120, top: 250, width: 760, display: "flex", flexDirection: "column", gap: 34 }}>
        <Bubble at={cue("hook", "explain")} me>Explain black holes</Bubble>
        <Bubble at={cue("hook", "almost")}>A black hole is a region where gravity is so strong that light can’t escape.</Bubble>
        <Bubble at={cue("hook", "ask")} me>What’s on my calendar tomorrow?</Bubble>
        <Bubble at={cue("hook", "stuck")}><span style={{ color: c.bad }}>I can’t see your calendar.</span></Bubble>
      </div>
      <Wires>
        {tools.map((n) => { const p = ease(t, cut - 0.3, 0.7); return (
          <g key={n.l}>
            <Wire from={[1270, 540]} to={[1365, 540 + (n.y - 540) * 0.45]} p={p} color={c.app} />
            <Wire from={[1510, n.y]} to={[1435, 540 + (n.y - 540) * 0.68]} p={p} color={c.tool} />
          </g>); })}
      </Wires>
      <Node x={1110} y={540} w={320} h={150} at={cue("hook", "ai")} color={c.app} label="Assistant" icon={Sparkles} glow={ease(t, brain, 0.5) * (1 - ease(t, cut - 0.3, 0.6))} />
      {tools.map((n, i) => <Node key={n.l} x={1665} y={n.y} w={310} at={cut - 0.9 + i * 0.12} color={c.tool} label={n.l} icon={n.i} />)}
    </Scene>
  );
};

/** Problem and solution share one continuous diagram, so the mess visibly turns into MCP. */
const Graph = () => {
  const t = useT();
  const s2 = scene("solution").start - scene("problem").start;
  const P = (w: string, n = 1) => cue("problem", w, n);
  const S = (w: string, n = 1) => s2 + cue("solution", w, n);
  const apps = [{ y: 380, l: "Chat app", i: MessageSquare }, { y: 610, l: "Code editor", i: Code }, { y: 840, l: "Notes app", i: NotebookPen }];
  const tools = [{ y: 340, l: "Files", i: Folder }, { y: 520, l: "Database", i: Database }, { y: 700, l: "Calendar", i: Calendar }, { y: 880, l: "Email", i: Mail }];
  const L = 485, R = 1435, hub = S("mcp");
  const twelve = P("twelve"), gone = ease(t, S("replaces"), 0.9);
  const drawn = apps.flatMap((a, i) => tools.map((b, j) => ({ a, b, p: ease(t, i + j === 0 ? P("integration") + 0.4 : twelve + (i * 4 + j) * 0.12, 0.5) })));
  const count = t < S("seven") ? drawn.filter((d) => d.p > 0.05).length : 7;
  const after = t >= S("seven");
  return (
    <Scene length={s2 + scene("solution").length}>
      <div style={{ opacity: 1 - ease(t, s2 - 0.3, 0.3) }}><Headline at={P("custom")}>Custom code for every pair</Headline></div>
      <Headline at={S("model")}>Model Context Protocol</Headline>
      <Wires>
        {drawn.map((d, i) => <Wire key={i} from={[L, d.a.y]} to={[R, d.b.y]} p={d.p} color={c.bad} opacity={0.85 * (1 - gone)} />)}
        {apps.map((a, i) => <Wire key={a.l} from={[L, a.y]} to={[835, 610]} p={ease(t, S("app") + i * 0.2, 0.6)} color={c.app} width={6} />)}
        {tools.map((b, i) => <Wire key={b.l} from={[R, b.y]} to={[1085, 610]} p={ease(t, S("tool") + i * 0.18, 0.6)} color={c.tool} width={6} />)}
      </Wires>
      {apps.map((a, i) => <Node key={a.l} x={305} w={360} y={a.y} at={i === 0 ? P("integration") : P("apps") + i * 0.15} color={c.app} label={a.l} icon={a.i} />)}
      {tools.map((b, i) => <Node key={b.l} x={1600} y={b.y} at={i === 0 ? P("integration") + 0.2 : P("four") + i * 0.12} color={c.tool} label={b.l} icon={b.i} />)}
      <Node x={960} y={610} w={250} h={170} at={hub} color={c.mcp} label="MCP" icon={Plug} glow={ease(t, hub, 0.6)} />
      <Reveal at={twelve} style={{ position: "absolute", left: 660, width: 600, top: 905, textAlign: "center", fontSize: 48, fontWeight: 600, color: after ? c.mcp : c.bad }}>
        <span style={{ display: "inline-block", fontSize: 92, fontWeight: 700, fontVariantNumeric: "tabular-nums", scale: String(1 + 0.25 * ease(t, S("seven"), 0.15) * (1 - ease(t, S("seven") + 0.15, 0.5))) }}>{count}</span> integrations
      </Reveal>
    </Scene>
  );
};

const Architecture = () => {
  const t = useT();
  const A = (w: string, n = 1) => cue("architecture", w, n);
  const host = A("host"), conn = A("connection"), srv = A("server"), y = 600;
  const real = [{ y: 370, l: "Files", i: Folder, at: A("files") }, { y, l: "Database", i: Database, at: A("database") }, { y: 830, l: "Calendar", i: Calendar, at: A("calendar") }];
  const travel = (t - A("calendar") - 0.4) / 0.9;
  return (
    <Scene length={scene("architecture").length}>
      <Headline at={0.3}>Host, client, server</Headline>
      <Reveal at={host} style={{ position: "absolute", left: 120, top: 330, width: 620, height: 540, boxSizing: "border-box", border: `3px solid ${c.app}`, borderRadius: 32, background: "#161c29", padding: "34px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 48, fontWeight: 700 }}><AppWindow size={50} color={c.app} /> Host</div>
        <div style={{ fontSize: 38, color: c.dim, marginTop: 8 }}>the app you use</div>
      </Reveal>
      <Wires>
        <Wire from={[595, y]} to={[930, y]} p={ease(t, conn, 0.8)} color={c.mcp} width={7} />
        {real.map((r) => <Wire key={r.l} from={[1250, y]} to={[1490, r.y]} p={ease(t, r.at - 0.2, 0.5)} color={c.tool} width={5} />)}
        {travel > 0 && travel < 1 && <circle cx={595 + 335 * travel} cy={y} r={14} fill={c.text} />}
      </Wires>
      <Node x={430} y={y} at={A("client")} color={c.mcp} label="Client" icon={Plug} />
      <Reveal at={conn + 0.3} style={{ position: "absolute", left: 745, width: 190, top: 525, textAlign: "center" }}><Mono color={c.mcp} size={40}>MCP</Mono></Reveal>
      <Node x={1090} y={y} w={320} h={150} at={srv - 0.1} color={c.tool} label="Server" icon={Server} glow={ease(t, A("sits"), 0.6)} />
      {real.map((r) => <Node key={r.l} x={1650} y={r.y} w={320} at={r.at - 0.1} color={c.dim} label={r.l} icon={r.i} />)}
    </Scene>
  );
};

const Primitives = () => {
  const t = useT();
  const P = (w: string) => cue("primitives", w);
  const cols = [
    { l: "Tools", d: "Actions the model can take", ex: "create_event()", i: Wrench, col: c.mcp, at: P("tools"), end: P("resources") },
    { l: "Resources", d: "Data it can read", ex: "notes/today.md", i: BookOpen, col: c.tool, at: P("resources"), end: P("prompts") },
    { l: "Prompts", d: "Templates you can pick", ex: "/plan-my-day", i: MessageSquare, col: c.app, at: P("prompts"), end: 99 },
  ];
  return (
    <Scene length={scene("primitives").length}>
      <Headline at={P("server")}>What a server can offer</Headline>
      {cols.map((k, i) => { const on = ease(t, k.at, 0.5) * (1 - 0.45 * ease(t, k.end, 0.5)); return (
        <Reveal key={k.l} at={k.at - 0.1} style={{ position: "absolute", left: 120 + i * 575, top: 330, width: 530, height: 520, boxSizing: "border-box", padding: 46, borderRadius: 32, background: c.panel, border: `3px solid ${k.col}`, display: "flex", flexDirection: "column" }}>
          <div style={{ opacity: 0.4 + 0.6 * on, display: "flex", flexDirection: "column", height: "100%" }}>
            <k.i size={76} color={k.col} />
            <div style={{ fontSize: 68, fontWeight: 700, marginTop: 26 }}>{k.l}</div>
            <div style={{ fontSize: 42, color: c.dim, marginTop: 10, lineHeight: 1.25 }}>{k.d}</div>
            <div style={{ marginTop: "auto", padding: "20px 26px", borderRadius: 16, background: c.bg }}><Mono color={k.col} size={38}>{k.ex}</Mono></div>
          </div>
        </Reveal>); })}
    </Scene>
  );
};

const Outro = () => {
  const t = useT();
  const O = (w: string) => cue("outro", w);
  const swap = O("one");
  return (
    <Scene length={scene("outro").length + 1.5}>
      <div style={{ position: "absolute", left: 380, top: 230, width: 1160, display: "flex", flexDirection: "column", gap: 36, opacity: 1 - ease(t, swap - 0.35, 0.35) }}>
        <Bubble at={O("ask")} me>What’s on my calendar tomorrow?</Bubble>
        <Reveal at={O("calls")} style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 22, padding: "22px 32px", borderRadius: 18, border: `3px solid ${c.mcp}`, background: c.bg }}>
          <Calendar size={44} color={c.mcp} /><Mono size={38}>list_events("tomorrow")</Mono>
          <span style={{ opacity: ease(t, O("gets"), 0.3) }}><Mono size={38} color={c.tool}>→ 2 events</Mono></span>
        </Reveal>
        <Bubble at={O("tells")}>You have two: a design review at 10:00 and lunch with Priya at 1:00.</Bubble>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", fontWeight: 700, letterSpacing: "-0.02em" }}>
        <Reveal at={O("mcp")} style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 230, lineHeight: 1, color: c.mcp }}><Plug size={190} strokeWidth={2.2} />MCP</Reveal>
        <div style={{ display: "flex", gap: 34, fontSize: 92, marginTop: 50 }}><Reveal at={swap}>One protocol.</Reveal><Reveal at={O("any")}>Any tool.</Reveal></div>
      </AbsoluteFill>
    </Scene>
  );
};

export const McpPilot = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const show = (id: string, len: number, el: React.ReactNode) => <Sequence name={id} from={f(scene(id).start)} durationInFrames={f(len)}>{el}</Sequence>;
  return (
    <AbsoluteFill>
      <Backdrop />
      {show("hook", scene("hook").length, <Hook />)}
      {show("problem", scene("problem").length + scene("solution").length, <Graph />)}
      {show("architecture", scene("architecture").length, <Architecture />)}
      {show("primitives", scene("primitives").length, <Primitives />)}
      {show("outro", scene("outro").length + 1.5, <Outro />)}
      {tl.scenes.map((s) => <Audio key={s.id} name={`voice ${s.id}`} from={f(s.start)} src={staticFile(s.file)} />)}
      <Audio name="music" src={staticFile("mcp-pilot/music.wav")} volume={0.07} />
    </AbsoluteFill>
  );
};
