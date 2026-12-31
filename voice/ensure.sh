#!/bin/bash
# Records narration and music for a project if they are missing (sound files are not stored in git).
set -euo pipefail; cd "$(dirname "$0")/.."; [ -f "public/$1/music.wav" ] && exit 0
voice/.venv/bin/python voice/narrate.py "$1"; voice/.venv/bin/python voice/music.py "$1"
