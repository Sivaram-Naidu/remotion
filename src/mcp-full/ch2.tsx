import { AppWindow, Armchair, Calendar, ChefHat, Code, Database, Folder, HandPlatter, MessageSquare, Plug, Server, Sparkles, User } from "lucide-react";
import type { At, Visual } from "../lib/chapter";
import { Cards, CodeView, Flow, Link, Title, Zone } from "../lib/kit";
import { c } from "../lib/theme";
import { ease, useT } from "../lib/timing";
import { Headline, Node, Reveal, Wires } from "../lib/ui";

const Parts = ({ at }: { at: At }) => {
  const rows = [{ y: 460, l: "Files", i: Folder, w: "files" }, { y: 610, l: "Database", i: Database, w: "database" }, { y: 760, l: "Calendar", i: Calendar, w: "calendar" }];
  return <>
    <Headline at={0.2}>The three parts</Headline>
    <Zone x={120} y={290} w={780} h={690} label="Host" color={c.app} icon={AppWindow} at={at("host:host")} />
    <Node x={325} y={520} w={340} at={at("host:chat")} color={c.dim} label="Chat app" icon={MessageSquare} />
    <Node x={325} y={680} w={340} at={at("host:code")} color={c.dim} label="Code editor" icon={Code} />
    <Reveal at={at("host:talks")} style={{ position: "absolute", left: 155, width: 720, top: 865, fontSize: 38, color: c.dim, lineHeight: 1.3 }}>Talks to you and the model.<br />Decides what’s allowed.</Reveal>
    {rows.map((r, i) => <div key={r.l}>
      <Link from={[850, r.y]} to={[1020, r.y]} at={i === 0 ? at("client:connection") : at("client:clients")} color={c.mcp} />
      <Link from={[1330, r.y]} to={[1500, r.y]} at={at(`server:${r.w}`)} color={c.tool} />
      <Node x={715} y={r.y} w={260} h={104} at={i === 0 ? at("client:client") : at("client:clients", i * 0.2)} color={c.mcp} label="Client" icon={Plug} />
      <Node x={1180} y={r.y} w={290} h={104} at={i === 0 ? at("client:server") : at("client:servers", i * 0.2)} color={c.tool} label="Server" icon={Server} />
      <Node x={1660} y={r.y} w={300} h={104} at={at(`server:${r.w}`)} color={c.dim} label={r.l} icon={r.i} /></div>)}
  </>;
};
const Asks = ({ at }: { at: At }) => {
  const p = ease(useT(), at("never"), 1.2);
  return <>
    <Headline at={0.3}>The model asks. The host acts.</Headline>
    <Wires><path d="M290,550 C290,300 1630,300 1630,550" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={c.bad} strokeWidth={5} opacity={0.8} />
      <g opacity={ease(useT(), at("directly"), 0.6)}><circle cx={960} cy={363} r={42} fill={c.bg} stroke={c.bad} strokeWidth={5} /><path d="M943,346 L977,380 M977,346 L943,380" stroke={c.bad} strokeWidth={7} strokeLinecap="round" /></g></Wires>
    <Link from={[430, 630]} to={[590, 630]} at={at("asks")} color={c.app} label="asks" /><Link from={[870, 630]} to={[1040, 630]} at={at("passes")} color={c.mcp} label="passes" /><Link from={[1320, 630]} to={[1490, 630]} at={at("through")} color={c.mcp} label="sends" />
    <Node x={290} y={630} w={280} h={150} at={at("model")} color={c.app} label="Model" icon={Sparkles} /><Node x={730} y={630} w={280} h={150} at={at("host")} color={c.app} label="Host" icon={AppWindow} />
    <Node x={1180} y={630} w={280} h={150} at={at("client")} color={c.mcp} label="Client" icon={Plug} /><Node x={1630} y={630} w={280} h={150} at={at("server")} color={c.tool} label="Server" icon={Server} />
    <Reveal at={at("checks")} style={{ position: "absolute", left: 480, width: 500, top: 740, textAlign: "center", fontSize: 40, color: c.dim }}>reads and checks it first</Reveal>
  </>;
};
export const ch2: Visual[] = [
  { scenes: ["title"], draw: () => <Title kicker="Chapter 2" title="Host, client, server" icon={AppWindow} /> },
  { scenes: ["host", "client", "server"], draw: (at) => <Parts at={at} /> },
  { scenes: ["restaurant"], draw: (at) => <Cards head="Think of a restaurant" headAt={at("restaurant")} cards={[
    { at: at("host"), title: "Host", body: "The dining room. You sit here and order.", icon: Armchair, color: c.app }, { at: at("client"), title: "Client", body: "The waiter. Carries messages back and forth.", icon: HandPlatter, color: c.mcp }, { at: at("server"), title: "Server", body: "The kitchen. The work gets done here.", icon: ChefHat, color: c.tool }]} /> },
  { scenes: ["model"], draw: (at) => <Asks at={at} /> },
  { scenes: ["flow", "back"], draw: (at) => <Flow head="One question, all the way through" lanes={[{ id: "u", label: "You", icon: User, color: c.dim }, { id: "h", label: "Host + client", icon: AppWindow, color: c.app }, { id: "m", label: "Model", icon: Sparkles, color: c.app }, { id: "s", label: "Server", icon: Server, color: c.tool }]} steps={[
    { at: at("flow:what's"), from: "u", to: "h", text: "What’s on Friday?", color: c.dim }, { at: at("flow:sends"), from: "h", to: "m", text: "Question + tool list", color: c.app }, { at: at("flow:replies"), from: "m", to: "h", text: "Use list_events", color: c.app }, { at: at("flow:checks"), from: "h", to: "u", text: "OK to run this?", color: c.dim }, { at: at("flow:sends#2"), from: "h", to: "s", text: "Call list_events" },
    { at: at("back:looks"), from: "s", text: "Look up calendar", color: c.tool }, { at: at("back:returns"), from: "s", to: "h", text: "2 events" }, { at: at("back:hands"), from: "h", to: "m", text: "Here’s the result", color: c.app }, { at: at("back:turns"), from: "m", to: "h", text: "Friendly answer", color: c.app }, { at: at("back:design"), from: "h", to: "u", text: "Review at 10, lunch at 1", color: c.dim }]} /> },
  { scenes: ["json"], draw: (at) => <CodeView head="What the message looks like" file="simplified request" size={44} code={`{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "list_events",
    "arguments": { "day": "friday" }
  }
}`} focus={[{ at: at("call"), lines: [3], note: "Call a tool" }, { at: at("named"), lines: [5], note: "Which tool" }, { at: at("day"), lines: [6], note: "With this input" }, { at: at("it's"), lines: [0, 1, 2, 3, 4, 5, 6, 7, 8] }]} /> },
  { scenes: ["wrap"], draw: (at) => <Cards head="Three parts, three jobs" focus={false} h={420} cards={[{ at: at("host"), title: "Host", body: "The app", icon: AppWindow, color: c.app }, { at: at("client"), title: "Client", body: "The connection", icon: Plug, color: c.mcp }, { at: at("server"), title: "Server", body: "The worker", icon: Server, color: c.tool }]} /> },
];
