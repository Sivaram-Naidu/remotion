import { Audio } from "@remotion/media";
import type { ReactNode } from "react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { c } from "./theme";
import { timeline, useT, type Timing } from "./timing";
import { Backdrop, Scene } from "./ui";

/** at("word"), at("word#2") for the 2nd occurrence, at("scene:word") for another scene in the same visual. */
export type At = (spec: string, offset?: number) => number;
/** One picture that stays on screen for one or more narrated scenes. */
export type Visual = { scenes: string[]; draw: (at: At, scene: ReturnType<ReturnType<typeof timeline>["scene"]>) => ReactNode };
const TAIL = 1.2;
export const chapterSeconds = (t: Timing) => timeline(t).total + TAIL;

const Progress = ({ index, total, count }: { index: number; total: number; count: number }) => {
  const p = Math.min(1, useT() / total);
  return (
    <div style={{ position: "absolute", left: 710, top: 1034, width: 500, display: "flex", gap: 12 }}>
      {Array.from({ length: count }, (_, k) => k + 1).map((i) => <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: c.line, overflow: "hidden" }}><div style={{ height: "100%", width: `${i < index ? 100 : i === index ? p * 100 : 0}%`, background: c.dim }} /></div>)}
    </div>
  );
};

export const Chapter = ({ id, index, timing, visuals, count = 5 }: { count?: number; id: string; index: number; timing: Timing; visuals: Visual[] }) => {
  const { fps } = useVideoConfig();
  const tl = timeline(timing);
  const covered = visuals.flatMap((v) => v.scenes).join();
  if (covered !== timing.scenes.map((s) => s.id).join()) throw new Error(`${id}: visuals (${covered}) do not match the script`);
  const f = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill>
      <Backdrop />
      {visuals.map((v, i) => {
        const start = tl.scene(v.scenes[0]).start;
        const len = v.scenes.reduce((a, s) => a + tl.scene(s).length, 0) + (i === visuals.length - 1 ? TAIL : 0);
        const at: At = (spec, offset = 0) => {
          const [a, b] = spec.split(":"); const scene = b ? a : v.scenes[0];
          const [word, nth] = (b ?? a).split("#");
          return tl.scene(scene).start - start + tl.cue(scene, word, Number(nth ?? 1)) + offset;
        };
        return <Sequence key={v.scenes[0]} name={v.scenes.join("+")} from={f(start)} durationInFrames={f(start + len) - f(start)}><Scene length={len}>{v.draw(at, tl.scene(v.scenes[0]))}</Scene></Sequence>;
      })}
      <Progress count={count} index={index} total={tl.total + TAIL} />
      {tl.scenes.map((s) => <Audio key={s.id} name={`voice ${s.id}`} from={f(s.start)} src={staticFile(s.file)} />)}
      <Audio name="music" src={staticFile(`${id}/music.wav`)} volume={0.1} />
    </AbsoluteFill>
  );
};
