---
name: make-video
description: Make a narrated, animated tech explainer video (chapters plus one merged video) from a topic name and optional images, using the free local pipeline in video-studio. Use when the user asks for a video on a topic. For thumbnails, titles or descriptions use make-thumbnail.
---
# Make a video

Work in the video-studio project folder: the one that holds this skill, with `finish.sh` and `youtube/` in it. If `node_modules` or `voice/.venv` is missing, run `./setup.sh` first. Everything runs locally and free. Worked example: `projects/mcp-full/build_scripts.py` and `src/mcp-full/`.

1. **Inputs.** Topic, target length, images in `public/images/`. Default: 5 chapters of 2-4 minutes, same voice as the MCP video. Ask for the user's own take (opinion or experience) and work it in; never invent one.
   **Variety.** Choose a shape that fits (story, problem and solution, step by step, comparison, myths and facts, timeline, data story, build it) different from the last videos (`out/.recent.json`). Keep the `midnight` look, which the owner prefers, unless the user asks for another from `src/lib/theme.ts`. Mix scene types; charts only with real, sourced numbers.
2. **Research.** Check current official docs; do not write technical facts from memory. Run any code or command that will appear on screen. Before animating, read the finished script once more as a sceptical fact checker, against sources.
3. **Script.** Copy `projects/mcp-full/build_scripts.py` to `projects/<topic>-full/`, change the text and ids (`<topic>-1` ...), run it. Plain words, short sentences, one idea per scene, about 130 spoken words per minute. Show the user the script before animating unless they said to go ahead.
4. **Voice and music.** For each chapter, in parallel: `voice/.venv/bin/python voice/narrate.py <id>`, `voice/music.py <id>`, `voice/check.py <id>`. Compare "heard" with "script" and reword anything misheard. Never add plucks, bells or beeps: they distract viewers.
5. **Visuals.** Create `src/<topic>/chN.tsx` and an index like `src/mcp-full/index.tsx`, and register it in `src/Root.tsx`. Use `src/lib/kit.tsx` (Title, List, Cards, Flow for control flows, CodeView, Zone, Link, Statement) and `at("word")` cues so visuals follow the voice. Show user images with Remotion's `CanvasImage` and `staticFile`. Keep motion slow, with no flashing.
6. **Check layouts.** `./sheet.sh <id>` per chapter, then look at `out/sheet-<id>.png` for clipping, wraps, faint items and empty screens.
7. **Render.** `./build_full.sh <topic> <chapters>` in the background. It levels all audio equally, merges, and writes subtitles and YouTube chapter times to `out/`.
8. **Verify.** `voice/.venv/bin/python voice/verify.py <topic> <chapter>` for sync, plus loudness and sampled frames, before handing over.

Progress has five segments in `src/lib/chapter.tsx`; change it if the chapter count differs. Remotion is free only for individuals and companies of up to 3 people.

**If the user prefers a form**, run `open youtube/start.command` and give them http://localhost:4321 (Video tab). It writes a script to edit, then makes the video from the ready-made scene types in `src/auto/draw.tsx`; the server code is `youtube/video.mjs`. Use the steps above instead when they want custom visuals or tested code.

**Short.** Only when asked: use Make a Short on the page.

This skill stops at the finished video. For the thumbnail, title, description and tags, use the `make-thumbnail` skill.
