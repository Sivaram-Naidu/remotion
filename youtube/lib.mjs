// Shared helpers: running programs and asking Claude through your own login.
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
export const root = dirname(dirname(fileURLToPath(import.meta.url)));
export const remotion = join(root, "node_modules", ".bin", "remotion");
// Names must match src/lib/icons.ts
export const ICONS = "app blocks bot bug calendar chart check cloud code cpu database document folder globe key laptop layers lock mail chat network plug rocket search server shield phone sparkles terminal user users workflow tools cross bolt".split(" ");
// Names must match src/lib/theme.ts
export const THEMES = ["midnight", "paper", "forest", "plum", "sky"];
/** `track` receives the process so it can be stopped; `onText` receives output as it arrives. */
export const run = (cmd, args, { input, cwd = root, env = process.env, ms = 180000, track, onText } = {}) => new Promise((ok, no) => {
  const p = spawn(cmd, args, { cwd, env, detached: true }); let out = "", err = ""; track?.add(p);
  const timer = setTimeout(() => { stop(p); no(new Error("This took too long and was stopped. Please try again.")); }, ms);
  p.stdout.on("data", (d) => { out += d; onText?.(String(d)); }); p.stderr.on("data", (d) => { err += d; onText?.(String(d)); });
  const end = () => { clearTimeout(timer); track?.delete(p); };
  p.on("error", (e) => { end(); no(e); });
  p.on("close", (code) => { end(); code === 0 ? ok(out) : no(Object.assign(new Error((err || out).slice(-600)), { full: err || out })); });
  p.stdin.on("error", () => {}); p.stdin.end(input ?? "");
});
export const stop = (p) => { try { process.kill(-p.pid, "SIGTERM"); } catch {} };
export const links = (text) => [...new Set(String(text ?? "").match(/https:\/\/[^\s<>"']+/g) ?? [])].slice(0, 6);
/** Claude gets only the tools listed, and page reading only on the sites the user listed. */
export const askClaude = async ({ system, schema, input, urls = [], tools = [], cwd, model, ms, track }) => {
  const names = [...tools, ...(urls.length ? ["WebFetch"] : [])], allow = [...tools, ...new Set(urls.map((u) => `WebFetch(domain:${new URL(u).hostname})`))];
  const env = { ...process.env }; delete env.CLAUDECODE; let raw;
  try {
    raw = await run("claude", ["-p", "--safe-mode", "--strict-mcp-config", "--no-session-persistence", "--model", model, "--output-format", "json", "--system-prompt", system, "--json-schema", JSON.stringify(schema), "--tools", names.join(",") || "", ...(allow.length ? ["--allowedTools", ...allow] : [])], { cwd, env, input, ms, track });
  } catch (e) { throw new Error(e.code === "ENOENT" ? "Claude Code was not found. Install it, then try again." : `Claude could not write the text. ${e.message}`); }
  const res = JSON.parse(raw);
  if (res.is_error || !res.structured_output) throw new Error(`Claude could not write the text. ${String(res.result ?? "").slice(0, 300)}`);
  return res.structured_output;
};
