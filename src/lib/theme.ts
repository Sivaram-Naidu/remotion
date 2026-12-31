import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
export const sans = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }).fontFamily;
export const mono = loadMono("normal", { weights: ["400", "600"], subsets: ["latin"] }).fontFamily;
// app = things you use, tool = things it connects to, mcp = the protocol
export const c = { bg: "#11151d", panel: "#1b212d", line: "#364052", text: "#f4f0e6", dim: "#a3adbd", app: "#8fb4ff", tool: "#5fd6b4", mcp: "#ffb84d", bad: "#ff7a66" };
