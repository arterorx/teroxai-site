/* Pictures for the Opus 5.6 monster article. Renders come from the test
   folder of 21 December 2026 (Opus 5.6) and the November article (Opus 5.5,
   Fable 5.2). Run: node scripts/images-opus56.mjs /path/to/monstr2 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = process.argv[2];
const ROOT = new URL('../', import.meta.url).pathname;
const OLD = `${ROOT}src/assets/blog/monster/`;
const OUT = `${ROOT}src/assets/blog/opus-5-6-monster/`;
await mkdir(OUT, { recursive: true });
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';

const panel = async (file, w, h, label, pos = 'centre') => {
  const img = await sharp(file).resize(w, h, { fit: 'cover', position: pos }).toBuffer();
  const tag = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect x="20" y="${h - 76}" width="${label.length * 17 + 40}" height="56" rx="28" fill="#111114" fill-opacity="0.85"/>
    <text x="40" y="${h - 38}" font-family="${SANS}" font-weight="700" font-size="28" fill="#fff">${label}</text></svg>`);
  return sharp(img).composite([{ input: tag }]).toBuffer();
};
const row = async (name, items, w, h) => {
  const gap = 12;
  const bufs = await Promise.all(items.map(([f, l, p]) => panel(f, w, h, l, p)));
  await sharp({ create: { width: w * items.length + gap * (items.length - 1), height: h, channels: 3, background: '#fafafb' } })
    .composite(bufs.map((input, i) => ({ input, left: i * (w + gap), top: 0 }))).jpeg({ quality: 86 }).toFile(`${OUT}${name}.jpg`);
};

await row('three-bodies', [[`${OLD}opus-body.jpg`, 'Opus 5.5'], [`${OLD}fable-final.jpg`, 'Fable 5.2'], [`${SRC}/renders/01_front.jpg`, 'Opus 5.6']], 600, 600);
await row('three-faces', [[`${OLD}opus-face.jpg`, 'Opus 5.5'], [`${OLD}fable-face.jpg`, 'Fable 5.2'], [`${SRC}/renders/03_face.jpg`, 'Opus 5.6']], 600, 600);
await row('sculpt-to-texture-en', [[`${SRC}/work/p_hero.png`, 'Sculpt'], [`${SRC}/work/t_hero.png`, 'Textured']], 794, 600);
await row('sculpt-to-texture-de', [[`${SRC}/work/p_hero.png`, 'Skulptur'], [`${SRC}/work/t_hero.png`, 'Mit Texturen']], 794, 600);

const copy = (from, to, w = 1600) => sharp(from).resize({ width: w, withoutEnlargement: true }).jpeg({ quality: 86 }).toFile(`${OUT}${to}.jpg`);
await copy(`${SRC}/renders/03_face.jpg`, 'face');
await copy(`${SRC}/renders/02_side.jpg`, 'side');
await copy(`${SRC}/work/t_hand.png`, 'hand', 1200);
for (const a of ['05_anim_Walk', '07_anim_AttackSwipe', '09_anim_Scream', '12_anim_Death']) await copy(`${SRC}/renders/${a}.jpg`, a.slice(8).toLowerCase());
await sharp(`${SRC}/renders/03_face.jpg`).extract({ left: 380, top: 80, width: 840, height: 840 }).resize(720, 720).jpeg({ quality: 88 }).toFile(`${ROOT}scripts/cover-assets/opus-5-6.jpg`);
console.log('opus 5.6 monster pictures done');
