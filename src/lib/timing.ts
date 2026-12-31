import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
export type Timing = { gap: number; scenes: { id: string; file: string; duration: number; words: { text: string; start: number; end: number }[] }[] };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
/** Start time and word lookup for each narrated scene. */
export const timeline = (t: Timing) => {
  let at = 0;
  const scenes = t.scenes.map((s) => { const start = at; at += s.duration + t.gap; return { ...s, start, length: s.duration + t.gap }; });
  const scene = (id: string) => scenes.find((s) => s.id === id)!;
  /** Seconds into the scene when the nth occurrence of a word is spoken. Throws if the script changed. */
  const cue = (id: string, word: string, nth = 1) => {
    const w = scene(id).words.filter((x) => norm(x.text) === word)[nth - 1];
    if (!w) throw new Error(`No word "${word}" #${nth} in scene "${id}"`);
    return w.start;
  };
  return { scenes, scene, cue, total: at };
};
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
export const ease = (t: number, start: number, dur = 0.5) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
