/* Pictures for the Rattle article, English and German. The `max` contract is
   from Anthropic's Rattle guide (Apache 2.0, Copyright 2026 Anthropic PBC).
   Run: node scripts/charts-rattle.mjs */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const OUT = new URL('../src/assets/blog/rattle/', import.meta.url).pathname;
await mkdir(OUT, { recursive: true });
const W = 1600;
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const MONO = 'Menlo, monospace';
const INK = '#111111', INK2 = '#3a3a3c', INK3 = '#6e6e73', MUTED = '#d6d6dc';
const GREEN = '#2f8f5b', RED = '#c0463d';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size ?? 28}" font-weight="${o.w ?? 400}" fill="${o.fill ?? INK2}" text-anchor="${o.a ?? 'start'}" xml:space="preserve">${esc(s)}</text>`;
const lines = (x, y, arr, o = {}) => arr.map((s, i) => t(x, y + i * (o.lh ?? 38), s, o)).join('');
const frame = (h, title, sub, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C8894F"/><stop offset="1" stop-color="#7C5CFF"/></linearGradient></defs>
  <rect width="${W}" height="${h}" rx="28" fill="#fafafb"/>${t(80, 104, title, { size: 46, w: 700, fill: INK })}${t(80, 154, sub, { size: 30, fill: INK3 })}${body}</svg>`;

const T = {
  en: {
    flow: ['From a promise to a program', 'Who does what when an AI writes the code'],
    steps: [['Contract', ['what the code', 'must do'], 'you read this'], ['Code', ['looks a lot', 'like Rust'], 'AI can write it'], ['Proof', ['why the code', 'keeps the promise'], 'AI can write it'], ['Checker', ['accepts the proof', 'or refuses it'], 'a program, no AI']],
    ok: 'Accepted: you get a program', no: 'Refused: the build fails',
    grid: ['Larger of two numbers, 0 to 255', 'Each side is every possible input: 65,536 pairs'],
    tests: 'Four tests', testsN: '4 pairs checked', proof: 'One proof', proofN: 'all 65,536 pairs covered',
    anat: ['A contract, line by line', 'Example from the Rattle guide by Anthropic'],
    notes: [['Never crashes,', 'always finishes'], ['Takes two small', 'numbers, returns one'], ['The promise: the result', 'is the larger of the two'], ['The code that has', 'to keep the promise']],
    cal: ['One month is not 30 days', 'Counting starts on 10 February 2027'], month: 'March 2027',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    right: ['One month', 'the real deadline'], wrong: ['30 days', 'two days too late'],
  },
  de: {
    flow: ['Vom Versprechen zum Programm', 'Wer macht was, wenn eine KI den Code schreibt'],
    steps: [['Vertrag', ['was der Code', 'tun muss'], 'den liest du'], ['Code', ['sieht fast aus', 'wie Rust'], 'kann die KI'], ['Beweis', ['warum der Code', 'das einhält'], 'kann die KI'], ['Prüfer', ['nimmt den Beweis', 'an oder lehnt ab'], 'Programm, keine KI']],
    ok: 'Angenommen: Programm wird gebaut', no: 'Abgelehnt: der Build bricht ab',
    grid: ['Die größere von zwei Zahlen, 0 bis 255', 'Jedes Feld steht für alle möglichen Eingaben: 65.536 Paare'],
    tests: 'Vier Tests', testsN: '4 Paare geprüft', proof: 'Ein Beweis', proofN: 'alle 65.536 Paare abgedeckt',
    anat: ['Ein Vertrag, Zeile für Zeile', 'Beispiel aus der Rattle-Anleitung von Anthropic'],
    notes: [['Stürzt nie ab,', 'wird immer fertig'], ['Nimmt zwei kleine', 'Zahlen, gibt eine zurück'], ['Das Versprechen: Ergebnis', 'ist die größere Zahl'], ['Der Code, der das', 'einhalten muss']],
    cal: ['Ein Monat ist nicht 30 Tage', 'Gezählt wird ab dem 10. Februar 2027'], month: 'März 2027',
    days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    right: ['Ein Monat', 'die echte Frist'], wrong: ['30 Tage', 'zwei Tage zu spät'],
  },
};
const save = (name, svg) => sharp(Buffer.from(svg)).png().toFile(`${OUT}${name}.png`);

for (const [lang, L] of Object.entries(T)) {
  // 1. flow
  const bw = 330, gap = 40;
  let b = L.steps.map(([h, d, who], i) => {
    const x = 80 + i * (bw + gap), hot = i === 0;
    return `<rect x="${x}" y="215" width="${bw}" height="290" rx="22" fill="#fff" stroke="${hot ? 'url(#g)' : MUTED}" stroke-width="${hot ? 5 : 2}"/>` +
      t(x + 28, 278, h, { size: 38, w: 700, fill: INK }) + lines(x + 28, 336, d, { size: 29 }) +
      `<rect x="${x + 20}" y="425" width="${bw - 40}" height="54" rx="27" fill="${hot ? 'url(#g)' : '#ededf1'}"/>` +
      t(x + bw / 2, 461, who, { size: 27, w: 600, fill: hot ? '#fff' : INK2, a: 'middle' }) +
      (i < 3 ? `<path d="M${x + bw + 10} 350 l20 12 l-20 12 z" fill="${INK3}"/>` : '');
  }).join('');
  b += [[L.ok, GREEN, 80], [L.no, RED, 820]].map(([s, c, x]) => `<rect x="${x}" y="555" width="700" height="80" rx="18" fill="${c}"/>` + t(x + 350, 606, s, { size: 31, w: 600, fill: '#fff', a: 'middle' })).join('');
  await save(`flow-${lang}`, frame(700, ...L.flow, b));

  // 2. tests vs proof
  const S = 480, box = (x, full) => `<rect x="${x}" y="280" width="${S}" height="${S}" rx="12" fill="${full ? 'url(#g)' : '#ededf1'}"/>` +
    Array.from({ length: 15 }, (_, i) => `<path d="M${x + (i + 1) * 30} 280 v${S} M${x} ${280 + (i + 1) * 30} h${S}" stroke="#fff" stroke-opacity="${full ? 0.35 : 0.9}" stroke-width="2"/>`).join('');
  const dots = [[0, 0], [90, 300], [330, 150], [465, 465]].map(([x, y]) => `<circle cx="${200 + x + 7}" cy="${280 + y + 7}" r="10" fill="${INK}"/>`).join('');
  b = t(200, 250, L.tests, { size: 36, w: 700, fill: INK }) + box(200, false) + dots + t(200, 810, L.testsN, { size: 30 }) +
    t(920, 250, L.proof, { size: 36, w: 700, fill: INK }) + box(920, true) + t(920, 810, L.proofN, { size: 30 });
  await save(`tests-vs-proof-${lang}`, frame(870, ...L.grid, b));

  // 3. contract anatomy
  const code = [['#[total]'], ['pub fn max(x: u8, y: u8) -> u8'], ['    ensures { result ≡ specs.larger x y }'], ['{', '    if x < y { y } else { x }', '}']];
  let y = 215; b = '';
  code.forEach((c, i) => {
    const h = Math.max(100, c.length * 46 + 44), hot = i === 2;
    b += `<rect x="80" y="${y}" width="1000" height="${h}" rx="14" fill="${hot ? '#2a2438' : '#16161a'}"/>` + (hot ? `<rect x="80" y="${y}" width="10" height="${h}" rx="5" fill="url(#g)"/>` : '') +
      lines(116, y + h / 2 - (c.length - 1) * 23 + 11, c, { mono: true, size: 34, lh: 46, fill: '#f2f2f4' }) +
      lines(1115, y + h / 2 - 8, L.notes[i], { size: 30, lh: 38, w: hot ? 700 : 400, fill: hot ? INK : INK2 });
    y += h + 16;
  });
  await save(`contract-${lang}`, frame(y + 44, ...L.anat, b));

  // 4. calendar week, 8 to 14 March 2027
  b = t(80, 250, L.month, { size: 34, w: 600, fill: INK });
  L.days.forEach((d, i) => {
    const x = 80 + i * 208, n = 8 + i, c = n === 10 ? GREEN : n === 12 ? RED : null;
    b += `<rect x="${x}" y="285" width="192" height="200" rx="20" fill="${c ?? '#fff'}" stroke="${c ?? MUTED}" stroke-width="2"/>` +
      t(x + 96, 335, d, { size: 28, a: 'middle', fill: c ? '#fff' : INK3 }) + t(x + 96, 430, n, { size: 76, w: 700, a: 'middle', fill: c ? '#fff' : INK });
    const lab = n === 10 ? L.right : n === 12 ? L.wrong : null;
    if (lab) b += t(x + 96, 545, lab[0], { size: 34, w: 700, a: 'middle', fill: c }) + t(x + 96, 588, lab[1], { size: 29, a: 'middle' });
  });
  await save(`month-vs-30-days-${lang}`, frame(640, ...L.cal, b));
}
console.log('rattle: 4 pictures × en, de');
