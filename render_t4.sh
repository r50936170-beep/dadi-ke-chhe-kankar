#!/usr/bin/env bash
# Resumable chapter/full-film renderer for Dadi Ke Chhe Kankar (1920x1080, 16:9)
# Usage:
#   bash render_t4.sh all                  # renders ch1..ch5 + joins full 15-min MP4 + thumbnail
#   bash render_t4.sh ch1                  # renders only chapter 1
#   bash render_t4.sh all --silent-preview # renders without ElevenLabs MP3s (testing)
#   bash render_t4.sh ch2 --force          # re-renders chapter 2 ignoring cache
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$REPO_ROOT"

TARGET="all"
SILENT=0
FORCE_FLAG=0
for arg in "$@"; do
  case "$arg" in
    --silent-preview) SILENT=1 ;;
    --force) FORCE_FLAG=1 ;;
    all|ch1|ch2|ch3|ch4|ch5) TARGET="$arg" ;;
    *) echo "Unknown argument: $arg"; exit 2 ;;
  esac
done

# Respect caller-supplied GPU_MODE before falling back to saved .gpu_mode
if [ -z "${GPU_MODE:-}" ] && [ -f .gpu_mode ]; then
  source .gpu_mode
fi
GPU_MODE="${GPU_MODE:-auto}"
export GPU_MODE
export WORKERS="${WORKERS:-$([ "$GPU_MODE" = "swiftshader" ] && echo 1 || echo 2)}"
export FORCE="$FORCE_FLAG"

mkdir -p out

is_valid_chapter_mp4() {
  local f="$1"
  [ -s "$f" ] || return 1
  local v a d
  v="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$f" 2>/dev/null || true)"
  a="$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$f" 2>/dev/null || true)"
  d="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" 2>/dev/null || true)"
  [ "$v" = "1920,1080" ] && [ -n "$a" ] && [ -n "$d" ] && awk "BEGIN{exit !($d > 1)}"
}

render_chapter() {
  local ch="$1"
  local dir="chapters/$ch"
  local final_ch="out/${ch}.mp4"
  local sidecar="out/${ch}.silent"
  local voice="$dir/audio/voice.mp3"

  if [ "$FORCE_FLAG" -eq 0 ] && is_valid_chapter_mp4 "$final_ch"; then
    if [ "$SILENT" -eq 1 ] || [ ! -f "$sidecar" ]; then
      echo "=== [$ch] already complete at $final_ch (skipping; pass --force to re-render) ==="
      return 0
    fi
    echo "=== [$ch] cached file was a silent preview; re-muxing with real voice ==="
  fi

  if [ "$SILENT" -eq 0 ] && [ ! -f "$voice" ]; then
    echo "ERROR: Missing ElevenLabs voiceover file: $voice"
    echo "       Check VOICE_SCRIPTS.md, download the MP3, and save it at $voice"
    echo "       (Or run with --silent-preview to test visuals without voice.)"
    exit 2
  fi

  echo "=== [$ch] 1/4 Timeline alignment ==="
  if [ "$SILENT" -eq 0 ]; then
    (cd "$dir" && python3 ../../engine/timeline.py --voice audio/voice.mp3)
  else
    (cd "$dir" && python3 ../../engine/timeline.py)
  fi

  echo "=== [$ch] 2/4 Rendering 1920x1080 shots (GPU_MODE=$GPU_MODE WORKERS=$WORKERS) ==="
  PROJECT_DIR="$dir" node engine/capture.mjs video

  echo "=== [$ch] 3/4 Horror SFX & score mix ==="
  PROJECT_DIR="$dir" node engine/capture.mjs cues
  if [ "$SILENT" -eq 0 ]; then
    (cd "$dir" && python3 ../../engine/mix.py)
    (cd "$dir" && python3 ../../engine/levels.py)
  else
    (cd "$dir" && python3 ../../engine/mix.py --no-voice)
  fi

  echo "=== [$ch] 4/4 Muxing $final_ch ==="
  local tmp="out/${ch}.part.mp4"
  local range_in
  range_in="$(ffprobe -v error -select_streams v:0 -show_entries stream=color_range -of csv=p=0 "$dir/renders/video.mp4" 2>/dev/null || echo unknown)"
  local vf="format=yuv420p"
  if [ "$range_in" = "pc" ]; then
    vf="scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p"
  fi
  ffmpeg -v error -y -i "$dir/renders/video.mp4" -i "$dir/data/mix.wav" \
    -map 0:v -map 1:a \
    -vf "$vf" \
    -c:v libx264 -preset veryfast -crf 19 -maxrate 12M -bufsize 24M \
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:a aac -b:a 192k -movflags +faststart -shortest "$tmp"
  mv -f "$tmp" "$final_ch"
  if [ "$SILENT" -eq 1 ]; then touch "$sidecar"; else rm -f "$sidecar"; fi
  ffprobe -v error -show_entries format=duration,size -of compact "$final_ch"
}

if [ "$TARGET" = "all" ]; then
  if [ "$SILENT" -eq 0 ]; then
    for ch in ch1 ch2 ch3 ch4 ch5; do
      if [ ! -f "chapters/$ch/audio/voice.mp3" ]; then
        echo "ERROR: Missing ElevenLabs voiceover file: chapters/$ch/audio/voice.mp3"
        exit 2
      fi
    done
  fi
  for ch in ch1 ch2 ch3 ch4 ch5; do
    render_chapter "$ch"
  done
  echo "=== Generating YouTube Thumbnail ==="
  node thumbnail.mjs
  echo "=== Concatenating Full 15-Minute Master MP4 ==="
  LIST="out/concat_list.txt"
  : > "$LIST"
  for ch in ch1 ch2 ch3 ch4 ch5; do
    echo "file '${REPO_ROOT}/out/${ch}.mp4'" >> "$LIST"
  done
  OUT_FULL="out/Dadi-Ke-Chhe-Kankar-Full-1080p.mp4"
  ffmpeg -v error -y -f concat -safe 0 -i "$LIST" -c copy -movflags +faststart "$OUT_FULL"
  echo ""
  echo "DONE! Master film ready: $OUT_FULL"
  echo "Thumbnail ready: out/thumbnail.jpg"
  ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height -of compact "$OUT_FULL"
else
  render_chapter "$TARGET"
fi
