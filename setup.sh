#!/bin/bash
# One-time setup for a Mac with Apple silicon. Safe to run again.
set -euo pipefail; cd "$(dirname "$0")"; export PATH="/opt/homebrew/bin:$HOME/.local/bin:/usr/local/bin:$PATH"
say() { printf '\n== %s\n' "$1"; }
[ "$(uname -s)-$(uname -m)" = "Darwin-arm64" ] || { echo "This setup is made for Macs with Apple silicon (M1 or newer)."; exit 1; }
need=(); command -v node >/dev/null || need+=(node); command -v ffmpeg >/dev/null || need+=(ffmpeg); command -v uv >/dev/null || need+=(uv)
if [ ${#need[@]} -gt 0 ]; then
  command -v brew >/dev/null || { echo "Install Homebrew from https://brew.sh first, then run this again. Missing: ${need[*]}"; exit 1; }
  say "Installing ${need[*]}"; brew install "${need[@]}"
fi
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ] || { echo "Node 20 or newer is needed. Run: brew upgrade node"; exit 1; }
say "Installing the animation tools"; npm ci --no-fund --no-audit; npx remotion browser ensure
say "Installing the voice tools"; [ -x voice/.venv/bin/python ] || uv venv --python 3.12 voice/.venv
uv pip install --python voice/.venv/bin/python -r voice/requirements.txt
say "Downloading the voices"
voice/.venv/bin/python - <<'P' 2>/dev/null
from kokoro import KPipeline
for v in ("am_michael", "af_heart", "bm_george", "bf_emma"):
    next(iter(KPipeline(lang_code=v[0], repo_id="hexgrad/Kokoro-82M")("Hello.", voice=v))); print("ready:", v)
P
say "Adding Remotion's Claude skills (used by /make-video)"; npx remotion skills add >/dev/null 2>&1 || echo "Skipped. You can run 'npx remotion skills add' later."
if command -v claude >/dev/null; then say "Setup finished"; else say "Setup finished, but Claude Code is missing. Install it from https://claude.com/claude-code"; fi
echo "If you have not signed in to Claude Code yet, run 'claude' once and sign in with your own account."
echo "Then start the page with: ./youtube/start.command"
