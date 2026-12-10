// Converts originals in assets-original/ to WebP in public/img (two widths for srcset).
// Run: node scripts/optimize-images.mjs   (assets-original/ is git-ignored)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets-original';
const OUT = 'public/img';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'partners'), { recursive: true });

// widths per prefix: [large, small]
const sizes = (n) =>
  /^(slide|mem-|about-facade|home-|cls-main|cls-run|pt-banner|gym-skip|lab-hero|coach-team)/.test(n) ? [1920, 960]
  : /^ben-/.test(n) ? [1200, 600]
  : /^coach-/.test(n) ? [720, 400]
  : [1200, 640];

// Downloaded but not used on the page: not shipped to public/ (saves deploy storage).
const UNUSED = new Set(['cafe-hero', 'cafe-smoothie', 'home-lrd06578', 'home-lrd08964', 'home-wrong7', 'mem-2', 'mem-hero', 'rec-jacuzzi', 'rec-leaves', 'rec-pool', 'rec-steam', 'slide-unused']);
const SINGLE = new Set(['hero-poster']); // used at one size only

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'partners'), { recursive: true });

const manifest = {};
for (const f of fs.readdirSync(SRC)) {
  const p = path.join(SRC, f);
  if (!/\.(jpe?g|png|webp)$/i.test(f) || fs.statSync(p).isDirectory()) continue;
  const name = f.replace(/\.[^.]+$/, '');
  if (name === 'logo') {
    await sharp(p).trim({ threshold: 10 }).resize({ width: 480 }).png({ compressionLevel: 9, palette: true }).toFile(path.join(OUT, 'logo.png'));
    const mark = await sharp(p).trim({ threshold: 10 }).resize({ width: 200 }).png().toBuffer();
    await sharp({ create: { width: 256, height: 256, channels: 4, background: '#19191a' } }).composite([{ input: mark, gravity: 'center' }]).png().toFile('src/app/icon.png');
    continue;
  }
  if (name === 'logo-sm' || UNUSED.has(name)) continue;
  const meta = await sharp(p).metadata();
  const [lg, sm] = sizes(name);
  for (const [w, suffix] of SINGLE.has(name) ? [[lg, '']] : [[lg, ''], [sm, '-sm']]) {
    await sharp(p).resize({ width: Math.min(w, meta.width), withoutEnlargement: true })
      .webp({ quality: suffix ? 70 : 76, effort: 5 }).toFile(path.join(OUT, `${name}${suffix}.webp`));
  }
  manifest[name] = { w: meta.width, h: meta.height, lg: Math.min(lg, meta.width), sm: Math.min(sm, meta.width) };
}
for (const f of fs.readdirSync(path.join(SRC, 'partners'))) {
  const p = path.join(SRC, 'partners', f);
  const name = f.replace(/\.[^.]+$/, '');
  const meta = await sharp(p).trim().metadata().catch(() => null);
  await sharp(p).trim().resize({ height: 120, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, 'partners', `${name}.webp`));
  const m2 = await sharp(path.join(OUT, 'partners', `${name}.webp`)).metadata();
  manifest['partners/' + name] = { w: m2.width, h: m2.height };
}
fs.writeFileSync('src/lib/image-sizes.json', JSON.stringify(manifest, null, 1));
console.log('done', Object.keys(manifest).length);
