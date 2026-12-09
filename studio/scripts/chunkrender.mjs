// chunkrender.mjs <film dir> <outdir> [--chunk 30] [--workers 3] [--fps 24] [--size 1920x1080]
// Restart-safe render: the film is cut into chunks of N seconds; each finished chunk is kept (chunk_XXX.mp4), so a crash/restart
// only loses the chunks in progress. Run again to resume; when all chunks exist they are joined into <outdir>/video.mp4.
import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process';
const LIB = process.env.LEMO_OPUSCAR_HOME || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const args = process.argv.slice(2); const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args.splice(i, 2)[1] : d; };
const CH = +opt('--chunk', 30), WK = +opt('--workers', 3), FPS = +opt('--fps', 24); const [W, H] = opt('--size', '1920x1080').split('x').map(Number);
const [dir, outDir] = args; fs.mkdirSync(outDir, { recursive: true });
const probe = await openDemo(dir, { w: W, h: H }); const DUR = await probe.page.evaluate(() => window.DUR); await probe.browser.close();
const TOTAL = Math.round(DUR * FPS), per = CH * FPS, N = Math.ceil(TOTAL / per), t0 = Date.now();
const name = i => path.join(outDir, `chunk_${String(i).padStart(3, '0')}.mp4`);
const todo = [...Array(N).keys()].filter(i => !fs.existsSync(name(i)));
console.log(`${N} chunks, ${todo.length} to render`);
async function worker(w) {
  const { browser, page } = await openDemo(dir, { w: W, h: H });
  while (todo.length) {
    const i = todo.shift(), a = i * per, b = Math.min(TOTAL, a + per), tmp = name(i) + '.part.mp4';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise(r => ff.on('close', r));
    for (let f = a; f < b; f++) { await page.evaluate(t => window.render(t), f / FPS); const buf = await page.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); const code = await closed; if (code !== 0) throw new Error('ffmpeg failed chunk ' + i);
    fs.renameSync(tmp, name(i)); console.log(`w${w} chunk ${i} done ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await browser.close();
}
await Promise.all([...Array(WK)].map((_, w) => worker(w)));
fs.writeFileSync(path.join(outDir, 'chunks.txt'), [...Array(N).keys()].map(i => `file '${path.basename(name(i))}'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'chunks.txt', '-c', 'copy', 'video.mp4'], { cwd: outDir, stdio: 'inherit' });
console.log('done', path.join(outDir, 'video.mp4'), TOTAL, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's'); closeServer(); process.exit(0);
