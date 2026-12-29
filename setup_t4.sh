#!/usr/bin/env bash
# Setup & GPU verification script for Muse AI / Linux NVIDIA Tesla T4 GPU
# Set ALLOW_SWIFTSHADER=1 to permit slow CPU fallback if no hardware GPU WebGL is present.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$REPO_ROOT"

echo "=== 1. Checking NVIDIA Tesla T4 GPU & Container Capabilities ==="
if command -v nvidia-smi >/dev/null 2>&1; then
  nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader || true
else
  echo "WARNING: nvidia-smi not found! Hardware GPU acceleration may be unavailable."
fi
echo "NVIDIA_DRIVER_CAPABILITIES=${NVIDIA_DRIVER_CAPABILITIES:-unset}"
ls -la /dev/nvidia* /dev/dri/* 2>/dev/null || echo "Note: /dev/nvidia* or /dev/dri/* not visible."
ls -la /usr/share/vulkan/icd.d/ /usr/share/glvnd/egl_vendor.d/ 2>/dev/null || echo "Note: Vulkan/EGL ICD directories missing (will install mesa/vulkan packages if sudo available)."

SUDO=""
if [ "$(id -u)" -ne 0 ] && command -v sudo >/dev/null 2>&1; then SUDO="sudo"; fi

echo "=== 2. Installing Dependencies (Node 22+, FFmpeg, Python libs, Chrome, EGL/Vulkan) ==="
export DEBIAN_FRONTEND=noninteractive
if command -v apt-get >/dev/null 2>&1; then
  $SUDO apt-get update -qq
  $SUDO apt-get install -y -qq curl ca-certificates ffmpeg python3 python3-pip libegl1 libgl1 libvulkan1 libgbm1 libasound2t64 || \
  $SUDO apt-get install -y -qq curl ca-certificates ffmpeg python3 python3-pip libegl1 libgl1 libvulkan1 libgbm1 libasound2 || true
  if ! command -v node >/dev/null 2>&1 || [ "$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)" -lt 22 ]; then
    curl -fsSL https://deb.nodesource.com/setup_22.x | $SUDO -E bash -
    $SUDO apt-get install -y -qq nodejs
  fi
  if ! command -v google-chrome >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && ! command -v chromium-browser >/dev/null 2>&1; then
    curl -fsSL https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb -o /tmp/chrome.deb
    $SUDO apt-get install -y -qq /tmp/chrome.deb || $SUDO apt-get -f install -y -qq
    rm -f /tmp/chrome.deb
  fi
fi
python3 -m pip install --quiet --disable-pip-version-check numpy scipy pillow || \
python3 -m pip install --break-system-packages --quiet --disable-pip-version-check numpy scipy pillow

echo "=== 3. Probing Headless Chrome WebGL Backend (EGL -> Vulkan -> SwiftShader) ==="
CHOSEN=""
for gm in egl vulkan; do
  echo "Trying GPU_MODE=$gm ..."
  OUT="$(GPU_MODE=$gm node engine/capture.mjs probe 2>&1 || true)"
  echo "  -> ${OUT:-failed}"
  if [ -n "$OUT" ] && echo "$OUT" | grep -q '"isSoftware":false'; then
    CHOSEN="$gm"
    break
  fi
done

if [ -z "$CHOSEN" ]; then
  echo ""
  echo "ERROR: No hardware NVIDIA WebGL backend detected (EGL and Vulkan both failed or returned software rendering)."
  echo "Check:"
  echo "  1. Container exposes graphics libs: NVIDIA_DRIVER_CAPABILITIES=graphics,compute,utility"
  echo "  2. EGL/Vulkan ICD JSONs mounted under /usr/share/glvnd/egl_vendor.d/ or /usr/share/vulkan/icd.d/"
  echo "  3. Override manually if testing CPU-only: ALLOW_SWIFTSHADER=1 bash setup_t4.sh"
  if [ "${ALLOW_SWIFTSHADER:-0}" != "1" ]; then
    rm -f .gpu_mode
    exit 1
  fi
  echo "WARNING: ALLOW_SWIFTSHADER=1 set — configuring slow CPU fallback (GPU_MODE=swiftshader)."
  CHOSEN="swiftshader"
fi

echo "SUCCESS: Selected GPU_MODE=$CHOSEN"
echo "GPU_MODE=$CHOSEN" > .gpu_mode

echo "=== 4. Quick 1-Still Benchmark ==="
T0=$(date +%s)
GPU_MODE="$CHOSEN" PROJECT_DIR="preview" node engine/capture.mjs stills cast.js review/probe 1
T1=$(date +%s)
echo "Initial frame + compile time: $((T1 - T0))s"
echo "Setup complete! Next: place voice.mp3 in chapters/ch1..ch5/audio/ and run: bash render_t4.sh all"
