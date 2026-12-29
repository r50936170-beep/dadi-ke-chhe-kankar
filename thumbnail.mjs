import { spawnSync } from 'child_process';
const r = spawnSync('node', ['engine/capture.mjs', 'thumb', 'preview/thumbnail.js', '0', 'out/thumbnail.jpg'], { stdio: 'inherit', env: process.env });
process.exit(r.status ?? 1);
