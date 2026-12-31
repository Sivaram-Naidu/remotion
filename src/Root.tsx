import { Composition } from "remotion";
import { McpPilot, pilotSeconds } from "./mcp-pilot/Video";
import { McpChapters } from "./mcp-full";
export const Root = () => (
  <>
    <Composition id="mcp-pilot" component={McpPilot} fps={30} width={1920} height={1080} durationInFrames={Math.ceil(pilotSeconds * 30)} />
    <McpChapters />
  </>
);
