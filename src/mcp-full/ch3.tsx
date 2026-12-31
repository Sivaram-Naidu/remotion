import { AppWindow, Blocks, BookOpen, CalendarPlus, FileText, Hotel, ListChecks, Mail, Map, MessageSquare, Plane, Search, Server, Sparkles, Table, Wrench } from "lucide-react";
import type { At, Visual } from "../lib/chapter";
import { Cards, Flow, List, Title } from "../lib/kit";
import { c } from "../lib/theme";
import { Bubble, Headline, Mono, Node, Reveal } from "../lib/ui";

const Anatomy = ({ at }: { at: At }) => {
  const row = (when: number, k: string, v: string) => <Reveal at={when} style={{ marginBottom: 38 }}><div style={{ fontSize: 34, color: c.dim, marginBottom: 6 }}>{k}</div><Mono size={36}>{v}</Mono></Reveal>;
  const card = (when: number, title: string, text: string, col: string, top: number) => <Reveal at={when} style={{ position: "absolute", left: 1090, top, width: 710, boxSizing: "border-box", padding: "34px 42px", borderRadius: 28, background: c.panel, border: `3px solid ${col}` }}><div style={{ fontSize: 40, fontWeight: 700, color: col }}>{title}</div><div style={{ fontSize: 44, marginTop: 12, lineHeight: 1.25 }}>{text}</div></Reveal>;
  return <>
    <Headline at={0.2}>What a tool looks like</Headline>
    <div style={{ position: "absolute", left: 120, top: 310, width: 900, height: 570, boxSizing: "border-box", padding: "50px 54px", borderRadius: 32, background: c.panel, border: `3px solid ${c.mcp}` }}>
      {row(at("name"), "Name", "list_events")}{row(at("description"), "Description", "List calendar events for a day.")}{row(at("inputs"), "Inputs", "day: text")}
    </div>
    {card(at("clear"), "Clear", "“List calendar events for a day.”", c.tool, 330)}{card(at("vague"), "Vague", "“Gets stuff.”", c.bad, 610)}
  </>;
};
export const ch3: Visual[] = [
  { scenes: ["title"], draw: () => <Title kicker="Chapter 3" title="Tools, resources, prompts" icon={Blocks} /> },
  { scenes: ["tools"], draw: (at) => <><List head="Tools are actions" items={[{ at: at("creating"), text: "Create an event", icon: CalendarPlus }, { at: at("sending"), text: "Send an email", icon: Mail }, { at: at("searching"), text: "Search a database", icon: Search }]} />
    <Reveal at={at("model")} style={{ position: "absolute", left: 120, top: 810, fontSize: 56, fontWeight: 700, color: c.mcp }}>The model decides when to use them</Reveal></> },
  { scenes: ["anatomy"], draw: (at) => <Anatomy at={at} /> },
  { scenes: ["resources"], draw: (at) => <><List head="Resources are information" items={[{ at: at("document"), text: "A document", icon: FileText, color: c.tool }, { at: at("log"), text: "A log file", icon: ListChecks, color: c.tool }, { at: at("table"), text: "A table layout", icon: Table, color: c.tool }]} />
    <Reveal at={at("application")} style={{ position: "absolute", left: 120, top: 810, fontSize: 56, fontWeight: 700, color: c.tool }}>The app decides what to include</Reveal>
    <Reveal at={at("menu")} style={{ position: "absolute", left: 1120, top: 330, width: 680, boxSizing: "border-box", padding: 38, borderRadius: 28, background: c.panel, border: `2px solid ${c.line}`, fontSize: 40 }}><div style={{ color: c.dim, marginBottom: 20 }}>Add to conversation</div><div style={{ padding: "16px 22px", borderRadius: 14, background: `${c.tool}26`, border: `2px solid ${c.tool}` }}>trip-notes.md</div><div style={{ padding: "16px 24px", marginTop: 10 }}>budget.csv</div></Reveal></> },
  { scenes: ["prompts"], draw: (at) => <><Headline at={at("prompt")}>Prompts are templates</Headline>
    <div style={{ position: "absolute", left: 280, top: 310, width: 1360, display: "flex", flexDirection: "column", gap: 40 }}><Bubble at={at("slash")} me>/plan-my-week</Bubble><Bubble at={at("fills")}>Look at my calendar for this week. List my three most important meetings, find two hours for focused work, and suggest what I could move.</Bubble></div>
    <Reveal at={at("you're")} style={{ position: "absolute", left: 120, top: 810, fontSize: 56, fontWeight: 700, color: c.app }}>You decide when it runs</Reveal></> },
  { scenes: ["side"], draw: (at) => <Cards head="Who decides?" cards={[{ at: at("tools"), title: "Tools", body: "Chosen by the model", ex: "list_events", icon: Wrench, color: c.mcp }, { at: at("resources"), title: "Resources", body: "Chosen by the app", ex: "trip-notes.md", icon: BookOpen, color: c.tool }, { at: at("prompts"), title: "Prompts", body: "Chosen by you", ex: "/plan-my-week", icon: MessageSquare, color: c.app }]} /> },
  { scenes: ["travel"], draw: (at) => <><Headline at={at("travel")}>Example: a travel server</Headline>
    {([["Tools", "tools", c.mcp, [["Search flights", "search", Plane], ["Book a hotel", "book", Hotel]]], ["Resources", "resources", c.tool, [["Itinerary", "itinerary", Map], ["Packing checklist", "packing", ListChecks]]], ["Prompts", "prompt", c.app, [["Plan a trip", "plan", Sparkles]]]] as const).map(([l, w, col, items], i) => <div key={l}>
      <Reveal at={at(w)} style={{ position: "absolute", left: 120 + i * 575, top: 320, width: 530, fontSize: 56, fontWeight: 700, color: col }}>{l}</Reveal>
      {items.map(([label, word, Icon], j) => <Node key={label} x={385 + i * 575} y={490 + j * 160} w={530} h={124} at={at(word)} color={col} label={label} icon={Icon} />)}</div>)}</> },
  { scenes: ["discover"], draw: (at) => <Flow head="How the app finds out" lanes={[{ id: "a", label: "App (client)", icon: AppWindow, color: c.app }, { id: "s", label: "Server", icon: Server, color: c.tool }]} steps={[{ at: at("sends"), from: "a", to: "s", text: "What tools do you have?", color: c.app }, { at: at("answers"), from: "s", to: "a", text: "list_events", color: c.tool }, { at: at("add"), from: "s", text: "New tool added: create_event" }, { at: at("discover"), from: "a", to: "s", text: "What tools do you have?", color: c.app }, { at: at("discover", 1.2), from: "s", to: "a", text: "list_events, create_event", color: c.tool }]} /> },
  { scenes: ["wrap"], draw: (at) => <Cards head="In short" focus={false} h={420} cards={[{ at: at("tools"), title: "Tools", body: "act", icon: Wrench, color: c.mcp }, { at: at("resources"), title: "Resources", body: "inform", icon: BookOpen, color: c.tool }, { at: at("prompts"), title: "Prompts", body: "guide", icon: MessageSquare, color: c.app }]} /> },
];
