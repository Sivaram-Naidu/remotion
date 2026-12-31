import { Composition, registerRoot } from "remotion";
import { Chapter, chapterSeconds } from "../lib/chapter";
import type { Timing } from "../lib/timing";
import { draw, type Spec } from "./draw";
type Props = { id: string; index: number; count: number; timing: Timing; specs: Spec[] };
const Auto = ({ id, index, count, timing, specs }: Props) => <Chapter id={id} index={index} count={count} timing={timing} visuals={timing.scenes.map((s, i) => ({ scenes: [s.id], draw: (_at, sc) => draw(specs[i], sc.words, sc.length, count > 1 ? `Chapter ${index}` : "Explained simply") }))} />;
registerRoot(() => <Composition id="Auto" component={Auto} fps={30} width={1920} height={1080} durationInFrames={30} defaultProps={{ id: "", index: 1, count: 1, timing: { gap: 0, scenes: [] }, specs: [] } as Props}
  calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil(chapterSeconds(props.timing) * 30) })} />);
