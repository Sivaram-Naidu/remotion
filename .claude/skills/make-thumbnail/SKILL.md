---
name: make-thumbnail
description: Make YouTube thumbnails, titles, a description and tags for a video, from a topic name, a finished video-studio series, or the user's images and references. Use when the user asks for a thumbnail, YouTube title, description or tags. Does not make the video itself (use make-video).
---
# Make a YouTube thumbnail, title and description

Work in the video-studio project folder: the one that holds this skill, with `finish.sh` and `youtube/` in it. If `node_modules` or `voice/.venv` is missing, run `./setup.sh` first. Free and local.

**If the user wants a form to fill in**, run `open youtube/start.command` and give them http://localhost:4321 (Thumbnail tab). Otherwise do it here:

1. **Source.** For a finished series read `projects/<series>-full/SCRIPT.md` and `out/<series>-youtube-chapters.txt`. Otherwise use the topic, notes, links and images given. Claim only what the source supports.
2. **Text.** Three titles with different angles, under 60 characters, keyword early. Description: two-sentence intro, chapter times copied exactly from the file, "What you'll learn" with 4-6 "•" lines, the user's links, up to 3 hashtags. No angle brackets, invented links or clickbait. Limits: title 100 characters, description 5000, tags 500.
3. **Thumbnails.** Three genuinely different ideas, each with its own layout and its own reason to click (question, comparison, surprising truth, clear result), not one idea reworded. Each is understood in a second, adds to the title, and is honest. 2-5 words over 1-3 lines, one highlighted word, and the short topic name on at least two. Layouts: `hub` (icon joined to four others), `versus` (two sides), `bold` (big words, one icon), `photo` (user's image beside the words), `code` (one real line: `code`), `steps` (2-3 short steps: `steps`), `strike` (a wrong belief crossed out: `wrong`). Add `theme` for the look: `midnight` unless the video or the user uses another (paper, forest, plum, sky). Icon names and props are in `src/youtube/Thumbnail.tsx`.
4. **Render.** Write props to a JSON file with the Write tool (not `echo`, which breaks `\n` in zsh), for example `{"layout":"hub","headline":"MCP\nmade simple","accent":"MCP","icon":"plug","around":["folder","database","calendar","mail"],"left":{"label":"Local","icon":"laptop"},"right":{"label":"Remote","icon":"cloud"}}`. For `photo`, add `image` as a base64 data URL. Then:
   `npx remotion still src/youtube/entry.tsx Thumbnail out/youtube-<name>/thumbnail-1.png --props=<file> --public-dir=youtube/empty --log=error`
5. **Check.** Look at every thumbnail, including at about 320 px wide. Keep the bottom-right corner clear for YouTube's time label. Files must be 1280x720 and under 2 MB.
6. **Hand over.** Save `title.txt`, `description.txt` and `tags.txt` beside the thumbnails, and recommend one title and one thumbnail.
