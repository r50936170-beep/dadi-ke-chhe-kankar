// Resumable GPU-aware headless Chrome capturer for Dadi Ke Chhe Kankar (1920x1080, 16:9)
// Usage (run from repo root):
//   node engine/capture.mjs probe
//   PROJECT_DIR=chapters/ch1 node engine/capture.mjs stills [shots.js] [review/board] [1,2,5]
//   PROJECT_DIR=chapters/ch1 node engine/capture.mjs cues
//   PROJECT_DIR=chapters/ch1 node engine/capture.mjs video [1,2,5]
//   PROJECT_DIR=chapters/ch1 node engine/capture.mjs strip 1.0,2.0 review/strip.jpg
//   node engine/capture.mjs thumb preview/thumbnail.js 0 out/thumbnail.jpg
// Env: GPU_MODE=auto|egl|vulkan|swiftshader  WORKERS=2  SAFE=1  FORCE=1
import http from 'http';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { spawn, spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const eng = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.dirname(eng);
const projRel = (process.env.PROJECT_DIR || '.').replace(/^\/+|\/+$/g, '') || '.';
const projDir = path.resolve(repoRoot, projRel);
const [mode = 'stills', ...A] = process.argv.slice(2);
const hasNvidia = fs.existsSync('/dev/nvidia0') || fs.existsSync('/dev/dri/renderD128');
const GPU_MODE = (process.env.GPU_MODE || 'auto').toLowerCase();
const WORKERS = +(process.env.WORKERS || (hasNvidia ? 2 : 1));
const FORCE = process.env.FORCE === '1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CH = [
  process.env.CHROME,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'
].find((p) => p && fs.existsSync(p));
if (!CH) { console.error('No Chrome or Chromium found'); process.exit(1); }

const gpuArgs = (gm) => {
  if (gm === 'egl') return ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu-rasterization', '--enable-webgl', '--ignore-gpu-blocklist'];
  if (gm === 'vulkan') return ['--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', '--enable-gpu-rasterization', '--enable-webgl', '--ignore-gpu-blocklist'];
  if (gm === 'swiftshader') return ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
  if (fs.existsSync('/dev/nvidia0')) return ['--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu-rasterization', '--enable-webgl', '--ignore-gpu-blocklist'];
  return ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
};

const ty = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => {
  if (q.method === 'POST') {
    const n = path.basename(q.url.split('?')[0]);
    if (!/^\d+\.h264$/.test(n)) { r.writeHead(400); return r.end(); }
    const outDir = path.join(projDir, 'renders/shots');
    fs.mkdirSync(outDir, { recursive: true });
    const w = fs.createWriteStream(path.join(outDir, n));
    return q.pipe(w).on('finish', () => { r.writeHead(200); r.end(); });
  }
  const f = path.resolve(repoRoot, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, ''));
  if (!f.startsWith(repoRoot) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    r.writeHead(404); return r.end();
  }
  r.writeHead(200, { 'content-type': ty[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));

const live = [];
async function page(modPath, dirRel = projRel, gm = GPU_MODE) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'dkck-'));
  const mQ = encodeURIComponent(modPath);
  const dQ = encodeURIComponent(dirRel);
  const ch = spawn(CH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    ...gpuArgs(gm),
    '--remote-debugging-port=0',
    '--user-data-dir=' + prof,
    '--no-first-run',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    `http://127.0.0.1:${srv.address().port}/engine/index.html?m=${mQ}&dir=${dQ}`
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  live.push([ch, prof]);
  const port = await new Promise((r, j) => {
    let b = '', settled = false;
    const fail = (err) => { if (!settled) { settled = true; j(err); } };
    ch.on('exit', (code, sig) => fail(new Error(`browser exited early (code=${code}, sig=${sig}): ${b.slice(-400)}`)));
    ch.stderr.on('data', (d) => {
      b += d;
      const k = b.match(/127\.0\.0\.1:(\d+)\/devtools/);
      if (k && !settled) { settled = true; r(k[1]); }
    });
    setTimeout(() => fail(new Error(`browser did not start within 25s: ${b.slice(-400)}`)), 25000);
  });
  let pg;
  for (let i = 0; i < 100 && !pg; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      pg = list.find((p) => p.url.includes('index.html'));
    } catch {}
    if (!pg) await sleep(100);
  }
  const ws = new WebSocket(pg.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const pend = {};
  ws.onmessage = (e) => { const d = JSON.parse(e.data); if (d.id) { pend[d.id](d); delete pend[d.id]; } };
  const send = (method, params = {}) => new Promise((r) => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const ev = async (x) => {
    const r = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'page error');
    return r.result?.result?.value;
  };
  for (let i = 0; !(await ev('window.ready||false')); i++) {
    const er = await ev('window.bootError||""');
    if (er) throw new Error(er);
    if (i > 250) throw new Error(`page did not load for ${modPath}`);
    await sleep(100);
  }
  return { ev, info: await ev('info'), gpu: await ev('gpuInfo()') };
}

const done = (c) => {
  for (const [ch] of live) { try { ch.kill(); } catch {} }
  srv.close();
  setTimeout(() => { for (const [, p] of live) try { fs.rmSync(p, { recursive: true, force: true }); } catch {} process.exit(c); }, 400);
};
const buf = (d) => Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
const nn = (i) => String(i + 1).padStart(2, '0');
const pick = (s, n) => (s ? s.split(',').map((q) => +q - 1) : [...Array(n).keys()]);
const modJoin = (file) => (file.includes('/') ? file : (projRel === '.' ? file : `${projRel}/${file}`));
const isValidShotMp4 = (f, expectedSec) => {
  if (!fs.existsSync(f) || fs.statSync(f).size < 2048) return false;
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration,width,height', '-of', 'csv=p=0', f], { encoding: 'utf8' });
  if (r.status !== 0) return false;
  const parts = r.stdout.trim().split(',');
  if (parts.length < 3) return false;
  const dur = parseFloat(parts[2]);
  return Number.isFinite(dur) && Math.abs(dur - expectedSec) <= 0.35 && +parts[0] === 1920 && +parts[1] === 1080;
};
const encPipe = (f) => spawn('ffmpeg', [
  '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '30', '-i', '-',
  '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-threads', '3',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-video_track_timescale', '15360', f
], { stdio: ['pipe', 'inherit', 'inherit'] });
async function pipeFrames(P, i, f0, f1, ff) {
  for (let f = f0; f < f1; f++) {
    const b = buf(await P.ev(`jpg(${i},${f / 30},false,0.92)`));
    if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r));
  }
}
const finPipe = (ff) => new Promise((r, j) => { ff.on('close', (c) => (c ? j(new Error('ffmpeg pipe failed')) : r())); ff.stdin.end(); });

try {
  if (mode === 'probe') {
    const mod = fs.existsSync(path.join(repoRoot, 'preview/cast.js')) ? 'preview/cast.js' : 'chapters/ch1/shots.js';
    const P = await page(mod, path.dirname(mod), GPU_MODE);
    console.log(JSON.stringify({ chrome: CH, gpuMode: GPU_MODE, ...P.gpu, width: P.info.width, height: P.info.height }));
  } else if (mode === 'stills') {
    const [mArg = 'shots.js', out = 'review/board', only] = A;
    const m = modJoin(mArg);
    const od = path.resolve(projDir, out);
    fs.mkdirSync(od, { recursive: true });
    const first = await page(m);
    const L = pick(only, first.info.shots.length), Q = [...L];
    const one = async (P) => {
      while (Q.length) {
        const i = Q.shift(), s = P.info.shots[i], t0 = Date.now();
        fs.writeFileSync(path.join(od, nn(i) + '.jpg'), buf(await P.ev(`jpg(${i},${s.t0 + (s.t1 - s.t0) * 0.55},true,0.92)`)));
        console.log(nn(i), s.name, `${s.t0.toFixed(1)}-${s.t1.toFixed(1)}s`, Date.now() - t0 + 'ms');
      }
    };
    await Promise.all([one(first), ...(L.length > 4 && WORKERS > 1 ? [page(m).then(one)] : [])]);
  } else if (mode === 'thumb') {
    const [mArg = 'preview/thumbnail.js', idxStr = '0', outFile = 'out/thumbnail.jpg'] = A;
    const m = modJoin(mArg), idx = +idxStr, tmp = path.join(os.tmpdir(), 'dkck-thumb-' + process.pid + '.jpg');
    const P = await page(m, path.dirname(m));
    fs.writeFileSync(tmp, buf(await P.ev(`jpg(${idx},0.5,true,0.95)`)));
    fs.mkdirSync(path.dirname(path.resolve(repoRoot, outFile)), { recursive: true });
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', 'scale=1280:720', '-q:v', '2', path.resolve(repoRoot, outFile)], { stdio: 'inherit' });
    fs.rmSync(tmp, { force: true });
    if (r.status) throw new Error('thumbnail resize failed');
    console.log(outFile);
  } else if (mode === 'cues') {
    const m = modJoin(A[0] || 'shots.js');
    const P = await page(m);
    fs.mkdirSync(path.join(projDir, 'data'), { recursive: true });
    fs.writeFileSync(path.join(projDir, 'data/cues.json'), JSON.stringify({ cues: P.info.cues, shots: P.info.shots }, null, 1));
    console.log(`${projRel}: ${P.info.cues.length} cues, ${P.info.shots.length} shots`);
  } else if (mode === 'strip') {
    const [list, o = 'review/strip.jpg'] = A;
    const P = await page(modJoin('shots.js'));
    const d = path.join(projDir, 'review/_strip' + process.pid);
    fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true });
    const T = list.split(',').map(Number);
    for (const [k, t] of T.entries()) {
      const i = P.info.shots.findIndex((q) => t >= q.t0 && t < q.t1);
      const u = await P.ev(`jpg(${Math.max(0, i)},${t},false,.9)`);
      fs.writeFileSync(path.join(d, String(k).padStart(3, '0') + '.jpg'), Buffer.from(u.split(',')[1], 'base64'));
    }
    const c = Math.min(4, T.length);
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(d, '%03d.jpg'), '-vf', `scale=480:-1,tile=${c}x${Math.ceil(T.length / c)}`, '-frames:v', '1', path.resolve(projDir, o)], { stdio: 'inherit' });
    fs.rmSync(d, { recursive: true, force: true });
    console.log(o);
  } else if (mode === 'video') {
    const m = modJoin('shots.js');
    const dir = path.join(projDir, 'renders/shots');
    fs.mkdirSync(dir, { recursive: true });
    const P0 = await page(m);
    console.log(`renderer: ${P0.gpu.renderer} (software=${P0.gpu.isSoftware}) workers=${WORKERS}`);
    const info = P0.info, L = pick(A[0], info.shots.length), T0 = Date.now();
    const len = (i) => Math.round(info.shots[i].t1 * 30) - Math.round(info.shots[i].t0 * 30);
    const tot = L.reduce((a, i) => a + len(i), 0);
    let dn = 0;
    const Q = [];
    for (const i of L) {
      const f = path.join(dir, nn(i) + '.mp4'), s = info.shots[i];
      if (!FORCE && isValidShotMp4(f, s.t1 - s.t0)) {
        dn += len(i);
        console.log(`shot ${i + 1} ${s.name} skipped (cached)  ${dn}/${tot} frames`);
      } else {
        fs.rmSync(f, { force: true });
        Q.push(i);
      }
    }
    Q.sort((a, b) => len(b) - len(a));
    const work = async (P) => {
      while (Q.length) {
        const i = Q.shift(), s = info.shots[i], f = path.join(dir, nn(i) + '.mp4');
        const a = Math.round(s.t0 * 30), b = Math.round(s.t1 * 30);
        const raw = path.join(dir, nn(i) + '.h264');
        let ok = false;
        if (!process.env.SAFE) {
          try {
            ok = Boolean(await P.ev(`encodeShot(${i},${a},${b},'/${nn(i)}.h264')`));
          } catch (err) {
            console.warn(`WebCodecs encode failed for shot ${i + 1}, falling back to SAFE pipe: ${err.message}`);
            fs.rmSync(raw, { force: true });
            ok = false;
          }
        }
        if (ok) {
          const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'h264', '-r', '30', '-i', raw, '-c', 'copy', '-video_track_timescale', '15360', f + '.part.mp4'], { stdio: 'inherit' });
          fs.rmSync(raw, { force: true });
          if (r.status) {
            console.warn(`ffmpeg remux failed for shot ${i + 1}, falling back to SAFE pipe`);
            ok = false;
          }
        }
        if (!ok) {
          const ff = encPipe(f + '.part.mp4');
          await pipeFrames(P, i, a, b, ff);
          await finPipe(ff);
        }
        fs.renameSync(f + '.part.mp4', f);
        dn += len(i);
        console.log(`shot ${i + 1} ${s.name} done  ${dn}/${tot} frames  ${((Date.now() - T0) / 1000).toFixed(0)}s`);
      }
    };
    if (Q.length) {
      await Promise.all([work(P0), ...Array.from({ length: Math.min(WORKERS - 1, Math.max(0, Q.length - 1)) }, () => page(m).then(work))]);
    }
    const list = info.shots.map((_, i) => path.join(dir, nn(i) + '.mp4'));
    const miss = list.filter((f) => !fs.existsSync(f));
    if (miss.length) console.log('not joined yet, missing: ' + miss.map((f) => path.basename(f)).join(' '));
    else {
      const t = path.join(dir, 'list.txt');
      fs.writeFileSync(t, list.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
      const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', t, '-c', 'copy', path.join(projDir, 'renders/video.mp4')], { stdio: 'inherit' });
      if (r.status) throw new Error('join failed');
      console.log(`${projRel}/renders/video.mp4`);
    }
  } else {
    throw new Error('unknown mode ' + mode);
  }
  done(0);
} catch (e) {
  console.error(e.message);
  done(1);
}
