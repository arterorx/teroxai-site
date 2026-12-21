/* Blog covers, 1200×630, dark ground in the site's style. One per translation
   pair, keyed by the `cover` field in the post frontmatter. Each card carries a
   small data-driven visual so the covers are not three copies of one template.
   Run: npm run assets:covers */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const ROOT = new URL('../', import.meta.url).pathname;
const OUT = `${ROOT}public/og/blog/`;
await mkdir(OUT, { recursive: true });

const W = 1200;
const H = 630;
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const SERIF = 'Georgia, Times New Roman, serif';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const MARK = `<g transform="translate(80,506)">
  <rect width="64" height="64" rx="15" fill="#ffffff"/>
  <rect x="15" y="17" width="30" height="8" rx="3" fill="#111"/>
  <rect x="26" y="17" width="12" height="30" rx="3" fill="#111"/>
  <path d="M49 10 L51.2 16.8 L58 19 L51.2 21.2 L49 28 L46.8 21.2 L40 19 L46.8 16.8 Z" fill="url(#g)"/>
</g>
<text x="160" y="533" font-family="${SANS}" font-weight="700" font-size="26" fill="#fff">TeroxAI</text>
<text x="160" y="562" font-family="${SANS}" font-size="20" fill="#9a9aa2">teroxai.com/blog</text>`;

/* `h` is the canvas height. The 630 px layout is centred vertically on taller
   canvases, so one design serves the share card and the three ratios Google
   asks for in Article markup (16:9, 4:3, 1:1). */
const frame = (kicker, titleLines, visual, h = H) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8894F"/><stop offset="1" stop-color="#7C5CFF"/></linearGradient></defs>
  <rect width="${W}" height="${h}" fill="#111114"/>
  <rect width="${W}" height="8" fill="url(#g)"/>
  <g transform="translate(0,${Math.round((h - H) / 2)})">
  <text x="80" y="118" font-family="${SANS}" font-weight="600" font-size="22" fill="#9a9aa2" letter-spacing="3">${esc(kicker)}</text>
  ${titleLines.map((l, i) => `<text x="80" y="${200 + i * 66}" font-family="${SERIF}" font-size="56" fill="#fff">${esc(l)}</text>`).join('')}
  ${visual}
  ${MARK}
  </g>
</svg>`;

/* ASO: two bars, Vietnam vs US, positions for the head query. */
const asoVisual = `
  <g transform="translate(760,120)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">HEAD QUERY, 22 SEP 2026</text>
    <text x="0" y="60" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">Vietnam</text>
    <rect x="0" y="76" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="76" width="330" height="18" rx="9" fill="url(#g)"/>
    <text x="0" y="128" font-family="${SANS}" font-size="22" fill="#c9c9d1">#3 with 17 ratings</text>
    <text x="0" y="200" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">United States</text>
    <rect x="0" y="216" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="216" width="14" height="18" rx="7" fill="#7C5CFF"/>
    <text x="0" y="268" font-family="${SANS}" font-size="22" fill="#c9c9d1">#88 with 75 ratings</text>
  </g>`;

/* App Review: five rounds, four red, one green. */
const reviewVisual = `
  <g transform="translate(760,150)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">5 SUBMISSIONS, 15 DAYS</text>
    ${[0, 1, 2, 3].map((i) => `<rect x="${i * 74}" y="30" width="60" height="60" rx="14" fill="#3a1f1f" stroke="#c0564f" stroke-width="2"/>
      <path d="M${i * 74 + 20} 50 L${i * 74 + 40} 70 M${i * 74 + 40} 50 L${i * 74 + 20} 70" stroke="#e0685f" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <rect x="296" y="30" width="60" height="60" rx="14" fill="#1d3226" stroke="#4fae76" stroke-width="2"/>
    <path d="M312 60 L324 72 L344 48" fill="none" stroke="#6fd396" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="0" y="140" font-family="${SANS}" font-size="22" fill="#c9c9d1">2.4.5(iii) · 5.1.1(iv) · 2.1 · 2.1(a)</text>
  </g>`;

/* Money: downloads vs earnings per download, as two pairs of bars. */
const moneyVisual = `
  <g transform="translate(760,120)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">PER FIRST DOWNLOAD</text>
    <text x="0" y="60" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">Sleep Timer, $2.99 once</text>
    <rect x="0" y="76" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="76" width="340" height="18" rx="9" fill="url(#g)"/>
    <text x="0" y="128" font-family="${SANS}" font-size="22" fill="#c9c9d1">14× the photo app</text>
    <text x="0" y="200" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">AI Photo Generator</text>
    <rect x="0" y="216" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="216" width="24" height="18" rx="9" fill="#C8894F"/>
    <text x="0" y="268" font-family="${SANS}" font-size="22" fill="#c9c9d1">40× the downloads</text>
  </g>`;


/* App site: where downloads came from in one month, five bars. */
const siteVisual = `
  <g transform="translate(760,110)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">DOWNLOADS BY SOURCE, ONE MONTH</text>
    ${[['App Store search',27],['Our website',9],['Other apps',9],['App Store browse',7]].map(([l,v],i)=>`
      <text x="0" y="${52+i*74}" font-family="${SANS}" font-weight="600" font-size="24" fill="#fff">${l}</text>
      <rect x="0" y="${64+i*74}" width="340" height="16" rx="8" fill="#26262b"/>
      <rect x="0" y="${64+i*74}" width="${Math.round(340*v/27)}" height="16" rx="8" fill="${i===1?'url(#g)':'#4a4a52'}"/>`).join('')}
  </g>`;


/* Review time: how long submissions waited in the queue, six buckets. */
const reviewTimeVisual = (() => {
  const b = [['under 6 h', 9], ['6-12 h', 5], ['12-24 h', 20], ['1-2 days', 11], ['2-4 days', 10], ['over 4 days', 6]];
  const max = 20;
  return `
  <g transform="translate(760,110)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">TIME IN QUEUE, 61 SUBMISSIONS</text>
    ${b.map(([l, v], i) => `
      <text x="0" y="${46 + i * 50}" font-family="${SANS}" font-size="20" fill="#c9c9d1">${l}</text>
      <rect x="110" y="${30 + i * 50}" width="230" height="20" rx="10" fill="#26262b"/>
      <rect x="110" y="${30 + i * 50}" width="${Math.round(230 * v / max)}" height="20" rx="10" fill="${i === 2 ? 'url(#g)' : '#4a4a52'}"/>`).join('')}
  </g>`;
})();


/* Postklar: deadlines found, on-device vs cloud. */
const postklarVisual = `
  <g transform="translate(760,120)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">DEADLINES FOUND, 50 LETTERS</text>
    <text x="0" y="60" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">On the iPhone</text>
    <rect x="0" y="76" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="76" width="136" height="18" rx="9" fill="#4a4a52"/>
    <text x="0" y="128" font-family="${SANS}" font-size="22" fill="#c9c9d1">40 %</text>
    <text x="0" y="200" font-family="${SANS}" font-weight="600" font-size="26" fill="#fff">In the cloud</text>
    <rect x="0" y="216" width="340" height="18" rx="9" fill="#26262b"/>
    <rect x="0" y="216" width="296" height="18" rx="9" fill="url(#g)"/>
    <text x="0" y="268" font-family="${SANS}" font-size="22" fill="#c9c9d1">87 %</text>
  </g>`;

/* Creative assets: the two new shapes with their pixel sizes. */
const creativeVisual = `
  <g transform="translate(760,110)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">NEW SINCE 5 OCTOBER 2026</text>
    <rect x="0" y="28" width="340" height="146" rx="14" fill="url(#g)"/>
    <text x="170" y="96" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="28" fill="#fff">3840 × 1646</text>
    <text x="170" y="128" text-anchor="middle" font-family="${SANS}" font-size="20" fill="#fff">page header</text>
    <rect x="0" y="194" width="300" height="200" rx="14" fill="#26262b" stroke="#4a4a52" stroke-width="2"/>
    <text x="150" y="288" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="28" fill="#fff">3840 × 2560</text>
    <text x="150" y="320" text-anchor="middle" font-family="${SANS}" font-size="20" fill="#c9c9d1">search results</text>
  </g>`;

/* Mac sleep timer: the one Terminal line, and a moon. */
const sleepVisual = `
  <g transform="translate(760,140)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">WHAT I TYPED EVERY NIGHT</text>
    <rect x="0" y="30" width="360" height="150" rx="16" fill="#1c1c22" stroke="#33333b" stroke-width="2"/>
    <circle cx="26" cy="54" r="6" fill="#ff5f57"/><circle cx="46" cy="54" r="6" fill="#febc2e"/><circle cx="66" cy="54" r="6" fill="#28c840"/>
    <text x="22" y="110" font-family="Menlo, monospace" font-size="21" fill="#c9c9d1">sleep 3600 &amp;&amp;</text>
    <text x="22" y="146" font-family="Menlo, monospace" font-size="21" fill="#fff">pmset sleepnow</text>
    <path d="M318 230 a48 48 0 1 0 40 74 a38 38 0 1 1 -40 -74 z" fill="url(#g)"/>
    <text x="0" y="262" font-family="${SANS}" font-size="22" fill="#c9c9d1">2.1 in 2024, 4.6 today</text>
  </g>`;

/* Roblox: the game icon resting on a tilted Roblox-style tile. The icon is
   composited after rendering (see `image` below). */
const robloxVisual = `
  <g transform="translate(985,395) rotate(15)">
    <rect x="-135" y="-135" width="270" height="270" rx="26" fill="#f2f2f5"/>
    <rect x="-34" y="-34" width="68" height="68" rx="6" fill="#111114"/>
  </g>
  <text x="760" y="118" font-family="${SANS}" font-size="20" fill="#9a9aa2">12,700 VISITS IN FIVE DAYS</text>`;

/* Monster: the final render as an image overlay, see `image` below. */
const monsterVisual = `
  <text x="760" y="118" font-family="${SANS}" font-size="20" fill="#9a9aa2">ONE PROMPT, 45 MINUTES</text>`;

const mocapVisual = `
  <text x="760" y="118" font-family="${SANS}" font-size="20" fill="#9a9aa2">VIDEO IN, ANIMATION OUT</text>`;

/* Rattle: a contract, two attempts, one refused and one accepted. */
const rattleVisual = `
  <g transform="translate(760,120)">
    <text x="0" y="0" font-family="${SANS}" font-size="20" fill="#9a9aa2">ONE CONTRACT, TWO ATTEMPTS</text>
    <rect x="0" y="28" width="360" height="104" rx="16" fill="#1c1c22" stroke="#33333b" stroke-width="2"/>
    <text x="22" y="72" font-family="Menlo, monospace" font-size="21" fill="#c9c9d1">ensures {</text>
    <text x="22" y="106" font-family="Menlo, monospace" font-size="21" fill="#fff">  one month later }</text>
    <rect x="0" y="156" width="360" height="84" rx="16" fill="#3a1f1f" stroke="#c0564f" stroke-width="2"/>
    <text x="22" y="207" font-family="${SANS}" font-size="26" fill="#fff">plus 30 days</text>
    <path d="M304 186 l24 24 m0 -24 l-24 24" stroke="#e0685f" stroke-width="5" stroke-linecap="round"/>
    <rect x="0" y="260" width="360" height="84" rx="16" fill="#1d3226" stroke="#4fae76" stroke-width="2"/>
    <text x="22" y="311" font-family="${SANS}" font-size="26" fill="#fff">same day next month</text>
    <path d="M304 302 l10 12 l18 -24" fill="none" stroke="#6fd396" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

/* Opus 5.6 monster: the face render as an image overlay, see `image` below. */
const opus56Visual = `
  <text x="760" y="118" font-family="${SANS}" font-size="20" fill="#9a9aa2">SAME PROMPT, ABOUT 50 MINUTES</text>`;

const covers = [
  { id: 'opus-5-6', kicker: 'OPUS 5.6 VS FABLE 5.2', title: ['Opus 5.6 vs', 'Fable 5.2: the same', 'monster in 3D'], visual: opus56Visual, image: { file: 'scripts/cover-assets/opus-5-6.jpg', size: 330, left: 760, top: 140 } },
  { id: 'rattle', kicker: 'A NEW LANGUAGE BY ANTHROPIC', title: ['Rattle, explained', 'for people who', 'ship with AI'], visual: rattleVisual },
  { id: 'mocapdial', kicker: 'BUILDING A MAC APP', title: ['A motion capture', 'app for Blender', 'in five days'], visual: mocapVisual, image: { file: 'scripts/cover-assets/mocapdial.jpg', size: 330, left: 760, top: 140 } },
  { id: 'monster', kicker: 'OPUS 5.5 VS FABLE 5.2', title: ['One horror monster', 'in 3D: Opus 5.5', 'vs Fable 5.2'], visual: monsterVisual, image: { file: 'scripts/cover-assets/monster.jpg', size: 330, left: 760, top: 140 } },
  { id: 'roblox', kicker: 'ROBLOX, 2026', title: ['How I made a', 'Roblox game with AI', 'in two days'], visual: robloxVisual, image: { file: 'scripts/cover-assets/roblox-icon.png', size: 230, left: 800, top: 150 } },
  { id: 'mac-sleep-timer', kicker: 'MY FIRST APP', title: ['No sleep timer on', 'my Mac, so I', 'built one'], visual: sleepVisual },
  { id: 'creative-assets', kicker: 'APP STORE CONNECT, 2026', title: ['App Store creative', 'assets: sizes, review', 'time and API upload'], visual: creativeVisual },
  { id: 'aso', kicker: 'APP STORE OPTIMIZATION', title: ['App Store keywords:', 'what moved rankings', 'and what did not'], visual: asoVisual },
  { id: 'app-review', kicker: 'MAC APP STORE · APP REVIEW', title: ['Four rejections', 'in 15 days: a Mac app', 'post-mortem'], visual: reviewVisual },
  { id: 'postklar', kicker: 'BUILDING AN AI APP', title: ['The model understands,', 'the code counts'], visual: postklarVisual },
  { id: 'review-time', kicker: 'APP STORE CONNECT, 2026', title: ['How long App Store', 'review takes: 91', 'submissions measured'], visual: reviewTimeVisual },
  { id: 'app-site', kicker: 'ONE MAC APP, ONE WEBSITE', title: ['One evening of', 'website: what it did', 'for a small Mac app'], visual: siteVisual },
  { id: 'money', kicker: 'TWO YEARS OF SHIPPING SOLO', title: ['Seven apps: what', 'made money and', 'what did not'], visual: moneyVisual },
];

const RATIOS = { '16x9': 675, '4x3': 900, '1x1': 1200 };
/* Optional raster on top of the SVG, with rounded corners, kept in place on
   taller canvases by the same vertical offset the frame uses. */
const render = async (c, h) => {
  let img = sharp(Buffer.from(frame(c.kicker, c.title, c.visual, h))).png();
  if (c.image) {
    const { file, size, left, top } = c.image;
    const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}"/></svg>`);
    const icon = await sharp(`${ROOT}${file}`).resize(size, size).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    img = sharp(await img.toBuffer()).composite([{ input: icon, left, top: top + Math.round((h - H) / 2) }]).png();
  }
  return img;
};
for (const c of covers) {
  await (await render(c, H)).toFile(`${OUT}${c.id}.png`);
  for (const [name, h] of Object.entries(RATIOS)) {
    await (await render(c, h)).toFile(`${OUT}${c.id}-${name}.png`);
  }
}
console.log(`covers: ${covers.map((c) => c.id).join(', ')}`);
