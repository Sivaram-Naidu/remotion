import { Composition, registerRoot } from "remotion";
import { Chapter, chapterSeconds } from "../lib/chapter";
import { applyTheme } from "../lib/theme";
import type { Timing } from "../lib/timing";
import { draw, type Spec } from "./draw";
import { Short, shortSeconds, type ShortProps } from "./short";
type Props = { id: string; index: number; count: number; timing: Timing; specs: Spec[]; theme?: string };
const Auto = ({ id, index, count, timing, specs, theme }: Props) => { applyTheme(theme); return <Chapter id={id} index={index} count={count} timing={timing} visuals={timing.scenes.map((s, i) => ({ scenes: [s.id], draw: (_at, sc) => draw(specs[i], sc.words, sc.length, count > 1 ? `Chapter ${index}` : "Explained simply") }))} />; };
registerRoot(() => <><Composition id="Short" component={Short} fps={30} width={1080} height={1920} durationInFrames={30} defaultProps={{ id: "", timing: { gap: 0, scenes: [] }, specs: [] } as ShortProps}
  calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil(shortSeconds(props.timing) * 30) })} /><Composition id="Auto" component={Auto} fps={30} width={1920} height={1080} durationInFrames={30} defaultProps={{ id: "", index: 1, count: 1, timing: { gap: 0, scenes: [] }, specs: [] } as Props}
  calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil(chapterSeconds(props.timing) * 30) })} /></>);
