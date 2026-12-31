#!/bin/bash
# Double-click to open the YouTube kit. Close this window to stop it.
cd "$(dirname "$0")/.."; export PATH="/opt/homebrew/bin:$HOME/.local/bin:/usr/local/bin:$PATH"
if [ ! -d node_modules ] || [ ! -x voice/.venv/bin/python ]; then echo "First-time setup is needed. Starting it now."; ./setup.sh || { echo "Setup did not finish. See the message above."; read -r -p "Press Return to close."; exit 1; }; fi
if curl -s -o /dev/null http://localhost:4321/; then open http://localhost:4321; exit 0; fi
(until curl -s -o /dev/null http://localhost:4321/; do sleep 0.5; done; open http://localhost:4321) &
node youtube/server.mjs
