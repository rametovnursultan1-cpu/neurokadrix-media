// thumbs.mjs <film dir> <outdir> — render thumbnail variants A/B/C via window.THUMBF → 1280x720 jpg
import path from 'path'; const LIB = process.env.LEMO_OPUSCAR_HOME || path.join(process.env.HOME, 'lemo-opuscar');
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const [dir, out] = process.argv.slice(2); const { browser, page } = await openDemo(dir, { w: 1920, h: 1080 });
for (const k of ['A', 'B', 'C', 'D']) { await page.evaluate(k => window.THUMBF(k), k); await page.screenshot({ path: `${out}/thumb_${k}_full.png` }); }
await browser.close(); closeServer(); process.exit(0);
