/*
 * De achtergrond waarmee de S26-serie uit de doos komt: een lint in de vorm van een S.
 * Getekend in mm van de gewone S26 (71,7 x 149,6). De onderkant is de bovenkant, een halve slag gedraaid.
 * Per kleur: het lint van boven naar beneden, het vlak rechtsboven, het vlak linksonder, en de hoeken.
 */
const TINTS = {
  violet: ['bea0f0 9264ce a27bd4 c3a4e0 e4c2dd ecc9dd e1c0dd b49bde 826dd4 634eda 796ed6', '9469d9 a683e1 bd9de6 d0b3e3 dabae1 dab8df', '6a58cf 7f6ed6 a891e0 caaee1 d8b8e1 dcbadf', 'c6a6ef cfadec b19ae8 af9ae9 827dd9 7d79d7 9799e6 827edc'],
  blue: ['b0ccd0 34adb0 69abb7 abbecc e8d4d3 f4dfda e9d7d7 acbbd1 6ba0c0 2994be 649ec3', '5ca3a0 7db2b8 a6bdcb cdc7d1 dcd0d4 ddd2d5', '4196bd 65a7ca a0bad3 cbc8d3 dbcfd3 e0d2d4', 'bcdadc bbdee2 a9cacf a5c6cd 76a6ca 70a4c9 9cc6df 82b4d4'],
  black: ['878488 3f4042 575355 817373 be9d8f d0ac9a b8988f 6a6470 3e4254 2a3043 4e546c', '565558 645f64 7e7170 95837e a18a85 a28b87', '363a4d 44475a 5e5c6c 7f737a 988383 a38b87', '8c8b8f 87858c 7f7e80 7b797d 4c5061 4a4d5f 5f657d 4d5268'],
  white: ['dbdcdf c0d3da d2d5da e6e1e5 f9e9e9 fdeded f7e9e9 dfdce6 c4c9e0 b0c8e8 bbc2df', 'bcbfc1 d3d4d8 e3dee2 ebe0e4 f0e1e4 f1e3e5', 'b4b8d3 c4c5dd d8d6e4 e8dde4 f0e1e4 f2e4e4', 'e0e0e0 e6e6e6 d5d6db d4d5da c7c8dd c6c6de d7d7ee d0d0e8'],
  silver: ['bcbcbe 808085 939297 b7afb2 e7d0ca f6d9d1 e1c8c7 9a94a9 6c6e87 565871 747593', '818287 a09fa4 bbb2b5 cfbfbf d9c5c4 d8c3c4', '505471 6d6e84 9993a0 c5b3b3 d5c0bd dac5c1', 'c3c3c5 c9c9cb b9b9bb b6b6b8 7f8198 7c7e95 9493b3 8586a5'],
  pink: ['e77e68 e87d62 e69377 e9b19d efccb9 f0d3c1 efcebd e6aca0 da817d d96876 e6a098', 'e79170 eca893 f1bdad f2c7b7 f0c6b6 efc5b3', 'df7c7f e1918a ebb5a9 f1c7bb f1cabb efc8b4', 'f1bba3 f2bfa4 f1b8a4 efb6a3 e39a93 e29792 edb2a4 e39f96'],
  mint: ['87d59b a7e3af e4f3d2 e7f0d1 d9efcb c0e9c7 aee2cb 9cdacb 8cd5cb 50aab3 b6dfda', 'c0ebb5 cae8c4 cee9cb cde9d0 c6e8d0 c1e7d2', '88d5cb 9cd9d2 acded5 bae2d7 bee3d5 c1e6d4', 'e3edd2 dfedd3 e3edd2 e0edd1 b8dfda b8dfda b8dfda b8dfda'],
  graphite: ['99959f ada7ae d2c9c7 d7cac5 cbbfba b0a7a8 99949b 828494 6d7992 4f6180 8997ae', 'bdb4b6 bfb6b8 c0b6b7 beb3b4 b5abac aba5ab', '68748d 76839b 848fa4 949cac 9fa1ad a9a5ab', 'd8cece d3c9c9 d8cece d5cbcb 8997ad 8997ad 8997ad 8997ad'],
};
const CALM = ['mint', 'graphite'];
const W = 71.7, H = 149.6;
const fan = (list) => list.split(' ').map((c) => `#${c}`);
/** Dieper en voller: elke kleur vermenigvuldigd met zichzelf. */
const rich = (hex, p) => `#${[1, 3, 5].map((i) => Math.round(255 * (parseInt(hex.slice(i, i + 2), 16) / 255) ** p).toString(16).padStart(2, '0')).join('')}`;
const fade = (hex, a) => hex + Math.round(a * 255).toString(16).padStart(2, '0');

export function s26Wall(g, width, height, tint) {
  const [band, up, down, back] = (TINTS[tint] ?? TINTS.violet).map(fan), calm = CALM.includes(tint); // de S26 FE heeft zachtere vouwen
  const lin = (x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
  const at = (ys, cols) => ys.map((y, i) => [y / H, cols[i]]);
  const turn = (draw) => { draw(0); g.save(); g.translate(W, H); g.rotate(Math.PI); draw(1); g.restore(); };
  g.save(); g.scale(width / W, height / H); g.lineJoin = 'round';

  g.fillStyle = lin(0, 0, 0, H, at([6, 22, 74.8, 127.6, 143.6], [back[0], back[1], up[5], back[6], back[7]])); g.fillRect(0, 0, W, H);
  turn((i) => { g.fillStyle = lin(24, 0, W, 6, [[0, fade(back[i ? 5 : 2], 0)], [1, back[i ? 5 : 2]]]); g.fillRect(24, 0, W, 30); });

  // De twee grote vlakken naast het lint, elk een deel van een schijf die uitloopt in de achtergrond
  const hook = () => { g.moveTo(28, 28); g.bezierCurveTo(28.2, 20, 34, 13.8, 42.7, 13.7); g.bezierCurveTo(53, 13.8, 63, 19.6, W, 28); };
  const spine = () => g.bezierCurveTo(28.6, 36, 33, 42.4, 40, 50.2), spine2 = () => g.bezierCurveTo(48.6, 59.4, 57, 67, 62.6, 77.4);
  turn((i) => {
    g.beginPath(); hook(); g.lineTo(W, 88); g.lineTo(66, 88); g.lineTo(28, 40); g.closePath();
    const far = i ? down : up; g.fillStyle = lin(0, 0, 0, H, [...at([13, 26, 38, 50, 62, 74], far), [87 / H, fade(far[5], 0)]]); g.fill();
    g.fillStyle = lin(48, 34, W, 22, [[0, fade(back[i ? 4 : 3], 0)], [1, fade(back[i ? 4 : 3], 0.9)]]); g.fill();
    // Zachte tweede rand in de schijf
    g.save(); g.clip(); g.lineWidth = 3; g.strokeStyle = lin(34, 10, 58, 24, [[0, 'rgba(255,255,255,.08)'], [1, 'rgba(255,255,255,0)']]); g.beginPath(); g.arc(37, 47, 32.8, Math.PI * 1.4, Math.PI * 1.85); g.stroke(); g.restore();
  });

  // Het lint
  const ribbon = new Path2D(`M36 12.4 C17 12.4 2.5 27.6 2.5 47 C2.5 61.6 10.6 75.4 20.6 87.4 C26 93.8 31.4 98.6 35.4 103.4 C40.6 109.8 43.6 114.6 43.7 121.6 C43.6 129.6 37.6 135.8 29 135.9 C24 135.9 17 134.6 10 130.4 C17 134.9 26 137.2 35.7 137.2 C54.7 137.2 69.2 122 69.2 102.6 C69.2 88 61.1 74.2 51.1 62.2 C45.7 55.8 40.3 51 36.3 46.2 C31.1 39.8 28.1 35 28 28 C28.1 20 34.1 13.8 42.7 13.7 C47.7 13.7 54.7 15 61.7 19.2 C54.7 14.7 45.7 12.4 36 12.4 Z`);
  g.fillStyle = lin(0, 0, 0, H, at([13, 24, 36, 48, 62, 74.8, 87.6, 101.6, 113.6, 125.6, 136], band)); g.fill(ribbon);
  g.save(); g.clip(ribbon);
  turn((i) => {
    const base = band[i ? 9 : 1], deep = rich(base, calm ? 1.5 : 2.1), full = rich(base, calm ? 1.2 : 1.45);
    // Buitenrand: smalle lichtere baan
    g.fillStyle = lin(0, 12, 0, 36, [[0, fade(full, 0.5)], [1, fade(full, 0)]]); g.fillRect(0, 8, 46, 30);
    g.lineWidth = 3.4; g.strokeStyle = lin(0, 12, 0, 70, [[0, 'rgba(255,255,255,.04)'], [0.25, 'rgba(255,255,255,.13)'], [0.6, 'rgba(255,255,255,.05)'], [1, 'rgba(255,255,255,0)']]); g.beginPath(); g.arc(37, 47, 32.8, Math.PI * 0.8, Math.PI * 1.55); g.stroke();
    // Het lint wordt naar de randen toe donkerder en voller van kleur
    g.strokeStyle = lin(0, 12, 0, 92, [[0, fade(deep, 0.1)], [0.3, fade(full, 0.085)], [0.6, fade(rich(band[4], 1.9), 0.075)], [1, fade(rich(band[5], 1.9), 0)]]);
    for (let w = 0.8; w < 13; w *= 1.32) { g.lineWidth = w; g.stroke(ribbon); }
    // Schaduw onder de krul en langs de vouw
    const q = g.createRadialGradient(31, 21, 1, 31, 21, 17); q.addColorStop(0, fade(deep, 0.85)); q.addColorStop(0.5, fade(full, 0.42)); q.addColorStop(1, fade(full, 0)); g.fillStyle = q; g.fillRect(0, 8, 46, 34);
    // Lichte schijf die over het lint ligt
    g.save(); g.beginPath(); g.arc(25, 62, 29.3, 0, 7); g.clip(); g.fillStyle = lin(0, 32, 0, 72, [[0, 'rgba(255,255,255,.17)'], [0.35, 'rgba(255,255,255,.1)'], [0.8, 'rgba(255,255,255,0)']]); g.fillRect(-6, 30, 62, 62); g.restore();
    // De vouw: een smal blad dat naar beneden oplost
    const leaf = new Path2D('M28 27 C28 32 26.3 35 26.4 39.4 C26.6 49 33 57 39.6 64.4 C44 69.2 48 74 51 79 L64 79 C58 68 50 60.4 42 52 C34.6 44.4 28.6 37.6 28 27 Z');
    g.fillStyle = lin(27, 28, 46, 72, [[0, deep], [0.14, fade(deep, 0.8)], [0.34, fade(full, 0.66)], [0.58, fade(full, 0.22)], [0.88, fade(full, 0)]]); g.fill(leaf);
  });
  g.restore();
  // Dunne schaduw waar het lint over het vlak valt
  turn((i) => { const deep = rich(band[i ? 9 : 1], calm ? 1 : 2.5); g.lineWidth = 0.5; g.strokeStyle = lin(0, 14, 0, 60, [[0, fade(deep, 0.75)], [0.4, fade(deep, 0.5)], [1, fade(deep, 0)]]); g.beginPath(); g.moveTo(42.7, 13.7); g.bezierCurveTo(34.1, 13.8, 28.1, 20, 28, 28); g.bezierCurveTo(28.1, 35, 31.1, 39.8, 36.3, 46.2); g.stroke(); });
  g.restore();
}
