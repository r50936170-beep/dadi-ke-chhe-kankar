# Dadi Ke Chhe Kankar — 15-Min 3D Horror Film (Tesla T4 GPU)

Native **`1920×1080` (16:9, 30 fps)** Hindi village folk-horror film — **5 chapters (~3 min each)** with Three.js stitched-cloth 3D visuals, Devanagari lip-sync, synthesized horror sound (`pebble`, `crickets`, rain, thunder, heartbeat, whispers, screams), resumable shot caching, and YouTube thumbnail generator.

## 3-Step Run on Muse AI (NVIDIA Tesla T4 GPU)

### 1. Clone & Setup GPU
*(For a private repo, authenticate with `gh auth login` or a GitHub token once.)*
```bash
git clone https://github.com/r50936170-beep/dadi-ke-chhe-kankar.git
cd dadi-ke-chhe-kankar
bash setup_t4.sh
```
`setup_t4.sh` verifies your NVIDIA T4 driver, EGL/Vulkan ICDs, installs Node 22 / Chrome / FFmpeg / Python libs, and runs a quick WebGL GPU probe.

### 2. Add the 5 ElevenLabs Voiceovers
Open **`VOICE_SCRIPTS.md`**, generate the 5 Hindi MP3 blocks in ElevenLabs (**same voice for all 5!**), and place them at:
- `chapters/ch1/audio/voice.mp3`
- `chapters/ch2/audio/voice.mp3`
- `chapters/ch3/audio/voice.mp3`
- `chapters/ch4/audio/voice.mp3`
- `chapters/ch5/audio/voice.mp3`

### 3. Render the Full 15-Min Film + Thumbnail
```bash
bash render_t4.sh all
```
- **Resumable:** If a session disconnects, re-run the exact same command — finished shots & chapters are automatically skipped.
- **Test visuals first without voice:** `bash render_t4.sh ch1 --silent-preview`
- **Outputs:**
  - `out/Dadi-Ke-Chhe-Kankar-Full-1080p.mp4` *(full 15-min master)*
  - `out/ch1.mp4` .. `out/ch5.mp4` *(individual chapters)*
  - `out/thumbnail.jpg` *(1280×720 YouTube thumbnail)*
  - `YOUTUBE_META.md` *(titles, description, tags)*
