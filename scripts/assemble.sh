#!/usr/bin/env bash
set -euo pipefail
mkdir -p out
: > out/concat.txt
for f in out/scenes/scene-{1..7}.mp4; do test -f "$f" || { echo "Missing scene: $f"; exit 1; }; printf "file '%s'\n" "$(realpath "$f")" >> out/concat.txt; done
ffmpeg -y -f concat -safe 0 -i out/concat.txt -c copy out/picture-only.mp4
test -f out/audio/narration.mp3 || { echo "Missing narration audio"; exit 1; }
DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 out/picture-only.mp4)
ffmpeg -y -i out/picture-only.mp4 -i out/audio/narration.mp3 \
  -filter_complex "[1:a]volume=1.0,apad,atrim=duration=${DURATION}[voice]" \
  -map 0:v:0 -map "[voice]" -c:v copy -c:a aac -b:a 192k -movflags +faststart \
  out/the-invisible-waves-narrated.mp4
