#!/usr/bin/env bash
set -euo pipefail
mkdir -p out
: > out/concat.txt
for f in out/scenes/scene-{1..7}.mp4; do test -f "$f" || { echo "Missing scene: $f"; exit 1; }; printf "file '%s'\n" "$(realpath "$f")" >> out/concat.txt; done
ffmpeg -y -f concat -safe 0 -i out/concat.txt -c copy out/the-invisible-waves-picture.mp4