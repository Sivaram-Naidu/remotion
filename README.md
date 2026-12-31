# Video studio

Make narrated, animated tech explainer videos from a topic name. It also makes thumbnails, titles and descriptions for YouTube.

Everything runs on your own Mac. The writing uses **your own Claude Code sign-in**, so there are no API keys to set up or share.

## What you need

- A Mac with Apple silicon (M1 or newer), with about 5 GB free
- [Homebrew](https://brew.sh)
- [Claude Code](https://claude.com/claude-code), signed in with your own account

## Set up once

```bash
git clone https://github.com/Sivaram-Naidu/remotion.git video-studio
cd video-studio
./setup.sh
claude          # sign in if you have not already, then type /exit
```

Setup installs Node, FFmpeg and uv if they are missing, then downloads the animation tools and voices.

## Make a video

```bash
./youtube/start.command
```

This opens http://localhost:4321. You can also double-click `youtube/start.command` in Finder. Keep the Terminal window open while you work.

1. In the **Video** tab, enter a topic. Everything else is optional: a description, **your take** (your own opinion or experience), images, screen recordings and references.
2. Choose a length, a voice and a look (the dark blue **Midnight** unless you change it), then click **Write the script**.
3. The script is checked for you: a second fact check, a test run of any Python or JavaScript on screen, and a listen for words the voice gets wrong. Read it, accept or refuse the corrections, and edit what you like. Clear a scene to leave it out. **Check again** repeats the checks.
4. Click **Make the video**.
5. Click **Make its title and thumbnail** for the YouTube text and three thumbnails.
6. If you want one, click **Make a Short** for a vertical clip of under a minute.

Videos wait in **Finished videos** until you download them. After a download finishes, the video and its working files move to the Trash; the script, chapter times and subtitles stay until you start the next video. **Remove** clears everything belonging to a video, including its thumbnails. The checks do not catch everything, so read the script before you publish. Test code runs without internet, without your files, and for 10 seconds at most.

## Or ask Claude Code

Run `claude` in this folder:

- `/make-video How DNS works` for custom visuals and tested code
- `/make-thumbnail How DNS works` for thumbnails, titles and a description

## Rebuild the MCP example

```bash
./build_full.sh mcp 5      # writes out/mcp-full.mp4
```

## What leaves your computer

- Topics, descriptions, notes and scripts go to Claude through your account.
- Nine still frames from each screen recording go to Claude; the recording itself does not.
- Images added in the **Video** tab also go to Claude, so it can explain them. Images added in the **Thumbnail** tab do not.
- Voice, animation and video are made locally. The page only accepts connections from your own Mac.
- Your own videos, scripts and images are ignored by git, so they are not pushed.

## Licences

[Remotion](https://www.remotion.dev/docs/license) is free for individuals and for companies of up to 3 people. **Larger companies need a paid Remotion licence.** The Kokoro voice model is Apache 2.0.

## If something goes wrong

| Problem | Fix |
|---|---|
| "Claude Code was not found" | Install Claude Code, then start the page again |
| "Claude could not write the text" | Run `claude` in Terminal and check that you are signed in and within your plan's usage |
| The page does not open | Wait about 10 seconds, then open `start.command` again |
| Something is missing after an update | Run `./setup.sh` again |

## Next suggested improvement

Upload a finished video to YouTube as a private draft. It needs a Google sign-in and a one-time setup, so it is planned for later.

## Where things are

| Path | What it is |
|---|---|
| `youtube/` | The local page and its server |
| `src/auto/` | Scene types used by the page, and the Short |
| `src/lib/theme.ts` | The five looks |
| `youtube/checks.mjs` | Fact, code and voice checks |
| `src/lib/` | Shared colours, diagrams and timing |
| `src/mcp-full/`, `projects/mcp-*` | The hand-made MCP example |
| `voice/` | Narration, music, subtitles and sync checks |
| `.claude/skills/` | The `/make-video` and `/make-thumbnail` skills |
