import { loadFont as archivo } from "@remotion/google-fonts/Archivo";
import { loadFont as bricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as figtree } from "@remotion/google-fonts/Figtree";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as outfit } from "@remotion/google-fonts/Outfit";
const o = { weights: ["400", "600", "700", "800"] as ("400" | "600" | "700" | "800")[], subsets: ["latin"] as "latin"[] };
const fonts = { bricolage: bricolage("normal", o), archivo: archivo("normal", o), figtree: figtree("normal", o), outfit: outfit("normal", o) };
export const mono = loadMono("normal", { weights: ["400", "600"], subsets: ["latin"] }).fontFamily;
export const fontsReady = () => Promise.all(Object.values(fonts).map((f) => f.waitUntilDone()));
// app = things you use, tool = things it connects to, mcp = main accent. Accents are readable as text on bg and panel.
const midnight = { bg: "#11151d", panel: "#1b212d", line: "#364052", text: "#f4f0e6", dim: "#a3adbd", app: "#8fb4ff", tool: "#5fd6b4", mcp: "#ffb84d", bad: "#ff7a66", sans: fonts.bricolage.fontFamily, pattern: "dots" };
export type Theme = typeof midnight;
// Names must match THEMES in youtube/lib.mjs
export const themes: Record<string, Theme> = {
  midnight,
  paper: { bg: "#f6f2e9", panel: "#ffffff", line: "#d3cbbb", text: "#1f2430", dim: "#5d6472", app: "#1f5fbf", tool: "#0b7355", mcp: "#b04c08", bad: "#b8321f", sans: fonts.outfit.fontFamily, pattern: "none" },
  forest: { bg: "#0f1f1a", panel: "#182c25", line: "#365247", text: "#f3f1e4", dim: "#a5b8ac", app: "#f3ab91", tool: "#9bd770", mcp: "#f7c948", bad: "#ff8a75", sans: fonts.figtree.fontFamily, pattern: "rows" },
  plum: { bg: "#1d1426", panel: "#2a1e36", line: "#4c3a60", text: "#f7f0f5", dim: "#b8a8c4", app: "#7fd0ee", tool: "#f2c063", mcp: "#ff8fb8", bad: "#ff7f6b", sans: fonts.outfit.fontFamily, pattern: "dots" },
  sky: { bg: "#e9f1f8", panel: "#ffffff", line: "#bccddd", text: "#12263a", dim: "#4c6378", app: "#0b5cad", tool: "#7a3fb0", mcp: "#b93c0a", bad: "#b4232a", sans: fonts.archivo.fontFamily, pattern: "grid" },
};
/** Current colours and font. One look is used per render, chosen with applyTheme before drawing. */
export const c: Theme = { ...midnight };
export const applyTheme = (name?: string) => Object.assign(c, themes[name ?? ""] ?? midnight);
