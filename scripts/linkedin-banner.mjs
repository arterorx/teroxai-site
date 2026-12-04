/* LinkedIn profile banner, 1584×396. Counts and icons come from apps.json:
   apps first, then games, in full rows (two, or three when the count is odd) on the right. Keep x < 700 empty
   below y = 230: in the small profile card the photo covers that area. Run: node scripts/linkedin-banner.mjs */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const ROOT = new URL('../', import.meta.url).pathname;
const all = JSON.parse(await readFile(`${ROOT}src/data/apps.json`, 'utf8'))
  .filter((a) => a.status === 'live')
  .sort((a, b) => a.order - b.order);
const apps = all.filter((a) => a.kind !== 'game');
const games = all.filter((a) => a.kind === 'game');
const list = [...apps, ...games];

const W = 1584, H = 396;
const LEFT = 420, RIGHT = 1504, TOP = 160, GAP = 16;
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';
/* Two full rows when the count is even, three when it divides by 3. */
const rows = list.length % 2 === 0 ? 2 : list.length % 3 === 0 ? 3 : 0;
if (!rows) throw new Error(`${list.length} icons do not fill full rows`);
const size = rows === 2 ? 72 : 52;
const ROW = size + 22;
const cols = list.length / rows;
const startX = RIGHT - cols * size - (cols - 1) * GAP;
if (startX < 700) throw new Error('icons would run under the profile photo');
const xOf = (i) => startX + (i % cols) * (size + GAP);
const yOf = (i) => TOP + Math.floor(i / cols) * ROW;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#faf3ec"/><stop offset="1" stop-color="#f0edff"/></linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8894F"/><stop offset="1" stop-color="#7C5CFF"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <text x="${LEFT}" y="84" font-family="${SANS}" font-weight="500" font-size="42" fill="#111">Indie developer. ${apps.length} apps and ${games.length} games, built with AI.</text>
  <text x="${LEFT}" y="128" font-family="${SANS}" font-size="28" fill="#5c5c61">On the App Store for Mac, iPhone and iPad · teroxai.com</text>
  ${list.map((a, i) => `<rect x="${xOf(i)}" y="${yOf(i) + size + 8}" width="${size}" height="4" rx="2" fill="${a.accent}"/>`).join('')}
</svg>`;

const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}"/></svg>`);
const icons = await Promise.all(list.map(async (a, i) => ({
  input: await sharp(`${ROOT}src/assets/apps/${a.slug}/icon.png`).resize(size, size).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer(),
  left: xOf(i),
  top: yOf(i),
})));
/* The existing lockup, so the logo stays identical everywhere. */
const lockup = await sharp(`${ROOT}brand/teroxai-lockup.svg`, { density: 300 }).resize({ height: 88 }).png().toBuffer();

await sharp(Buffer.from(svg)).composite([{ input: lockup, left: 80, top: 44 }, ...icons]).png().toFile(`${ROOT}brand/linkedin-banner-1584x396.png`);
console.log(`banner: ${apps.length} apps, ${games.length} games, icons ${size}px`);
