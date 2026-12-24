/*
 * De achtergronden waarmee de Pixel 10-serie uit de doos komt: bij elke kleur hoort een eigen tekening
 * van gladde keien en golven. Vormen in mm, kleuren afgelezen van Googles productfoto's.
 * Van Obsidian (Pro en 10a) en Fog (10a) is geen rechte schermfoto gevonden; die zijn afgeleid van de andere kleuren.
 */
const hexes = (s) => s.split(' ').map((c) => (c.startsWith('rgba') ? c : `#${c}`));

/** Tekenhulp: vormen met een verloop, met eventueel een lichte rand of een zachte schaduw. */
export function kit(g) {
  const stops = (q, s) => { const l = hexes(s); l.forEach((c, i) => q.addColorStop(i / (l.length - 1), c)); return q; };
  const d = {
    lin: (x0, y0, x1, y1, s) => stops(g.createLinearGradient(x0, y0, x1, y1), s),
    rad: (x, y, r0, r1, s) => stops(g.createRadialGradient(x, y, r0, x, y, r1), s),
    all: (paint) => { g.fillStyle = paint; g.fillRect(-10, -10, 100, 190); },
    /** paint: vulling. rim: [kleur, breedte] licht langs de binnenrand. drop: [kleur, vaagheid] schaduw eromheen. */
    shape(path, paint, { rim, drop } = {}) {
      const p = new Path2D(path);
      if (drop) { g.save(); g.shadowColor = drop[0]; g.shadowBlur = drop[1] * 12; g.fillStyle = paint; g.fill(p); g.restore(); }
      g.fillStyle = paint; g.fill(p);
      if (rim) { g.save(); g.clip(p); g.strokeStyle = rim[0]; for (let w = rim[1] * 2; w > 0.15; w *= 0.62) { g.lineWidth = w; g.stroke(p); } g.restore(); }
    },
    glow(x, y, r, c, sx = 1, sy = 1, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(sx, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(0.45, `rgba(${c},.72)`); q.addColorStop(0.75, `rgba(${c},.22)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); },
    within(path, draw) { g.save(); g.clip(new Path2D(path)); draw(); g.restore(); },
  };
  return d;
}

/* Vlakken die bij meer kleuren terugkomen */
const PRO = { // Pixel 10 Pro, Moonstone
  big: 'M0 12.2 C14 13.4 29 24 42 38.6 C52 50 57.2 62 57 74 C56.7 84 52 93 43 100.4 C33 108 16 115.4 0 118 Z',
  top: 'M10 0 C15 11.6 25 23.4 37.4 33 C48 41 60 46.6 74 49.4 L74 0 Z',
  low: 'M74 86 C62 90.6 46 98.4 32.6 107.6 C19.6 117.4 11.4 129 11.2 141 C11.2 146 12.2 150 13 154 L74 154 Z',
};
const pebbles = (bg, big, top, streak, low) => (d) => {
  d.all(d.lin(8, 0, 60, 152, bg));
  d.shape(PRO.top, d.lin(40, 40, 62, 8, top), { rim: ['rgba(255,255,255,.13)', 0.7] });
  d.within(PRO.top, () => { d.shape('M44 0 C52 10 62 19.6 74 28 L74 21 C63 13 55 6 50 0 Z', d.lin(46, 16, 62, 0, streak)); });
  d.shape(PRO.big, d.lin(12, 14, 26, 112, big), { rim: ['rgba(255,255,255,.1)', 1.6], drop: ['rgba(20,30,50,.25)', 1.4] });
  d.shape(PRO.low, d.lin(31, 106, 64, 150, low), { rim: ['rgba(10,14,18,.22)', 1.4] });
};

const BERRY = { slab: 'M-2 -2 L24.6 -2 C29.6 12 31.4 24 29.4 38 C26 56 14 70 -2 86 Z', wave: 'M74 62 C62 88 34 122 -2 133 L-2 156 L74 156 Z' };
const waves = (slab, body, wave) => (d) => {
  d.all(d.lin(41, 2, 24, 132, body)); d.shape(BERRY.slab, d.lin(20, -2, 4, 80, slab));
  d.shape(BERRY.wave, d.lin(41, 104, 64, 150, wave));
};

const DRAW = {
  /* Pixel 10 */
  indigo(d) {
    d.all(d.lin(24, 74, 8, 152, '0164f5 078cfe 0b8eff 0b8eff 0b8eff 0a8dff 0075f8 0246db 0238c8'));
    d.shape('M69 98.6 C56 104 43 114 36.4 124 C32 131 30.6 140 31.6 154 L74 154 L74 97 Z', d.lin(37, 112, 62, 147, '4b9fff 5ca7ff 2c9ce0 0096c7 01653d 025319 005420 005d31 03674b'), { rim: ['rgba(120,184,255,.2)', 1.6] });
    d.shape('M-2 77.6 C16 79 34 76 48 71.4 C58 67.6 66 62.4 74 57 L74 -2 L-2 -2 Z', d.rad(9.6, -30.2, 30, 108, 'ff7a90 ff8598 fe889c fe92a6 ff99b3 fea2c9 ffa8e4 dda9f4 ada8fc 83a8ff 76b1fd b8cbfd fde1f0 ffdcc4'), { drop: ['rgba(0,40,150,.5)', 1.2] });
    d.within('M-2 77.6 C16 79 34 76 48 71.4 C58 67.6 66 62.4 74 57 L74 -2 L-2 -2 Z', () => d.glow(2, 2, 40, '255,104,132', 1, 0.7));
  },
  frost(d) {
    d.all('#bbc6f6'); d.shape('M-2 48 C14 58 30 72 44 84 C54 92 64 98.6 74 103 L74 131 C52 120 30 110 -2 90 Z', d.lin(46, 78, 28, 114, 'bac6f8 97aaef 5877df 4d6fdd 4c70db 4c70db 506edb 5f7ee2 a4b1f4 bbc6f6'));
    d.shape('M1 -2 C-1 14 8 40 20 58 C33 77 50 93 74 103.6 L74 -2 Z', d.rad(119.4, -7.4, 60, 119.6, 'd2cbff c4c2ff b4baff 8dacfe 679efb 3c98f9 0198f3 009bde 0298b8 008f8f 008062 01672f 005007 0b46d8'));
    d.shape('M14 126 C11 116 13.4 108.4 22 108 C32 108 52 118 74 129.6 L74 154 L26.6 154 C20 144 16 135 14 126 Z', d.lin(30, 107, 42, 152, 'fcbbe0 f8acf0 baa3ff ad9afe bb94ff d18ff9 ec8bf0 fc7ccb'), { rim: ['rgba(255,124,196,.3)', 2.4] });
  },
  lemon(d) {
    d.all('#ccf350'); d.shape('M16 117 C30 124 44 138 54 154 L-2 154 L-2 114 Z', d.lin(8, 118, 14, 134, 'a7e4ba 01a2f1 0095fb 0095fb'));
    d.shape('M74 43.4 C60 45 44 55 34 68 C29 78 24.6 98 25.4 110 C28 122 44 141 66 149 L74 149 Z', d.lin(68, 46, 42, 140, 'cea0ee dcc8d7 dbe7ba daf99c e7fb82 fce86f fdc469 ff9b60 ff7355 fd704e fb7a52 b8d868'), { rim: ['rgba(190,240,90,.2)', 2.6] });
    d.shape('M-2 -2 L-2 44 C10 52 24 58 36 57 C52 54.6 66 42 71 22 L74 -2 Z', d.lin(6, 8, 57, 44, 'fbfca4 f8fa9d fae777 fbcf54 f7b63b ef9943 dc7c6b c95e92 b43fb2 b227bc bc07b0 c9008e d52268'));
    for (let i = 0; i < 2; i++) { d.glow(2, 78, 50, '232,255,167', 0.62, 1); d.glow(6, 60, 32, '232,255,167', 0.8, 0.85); }
  },
  obsidian10(d) {
    d.all('#545e5f'); d.glow(48, 30, 60, '157,154,161', 0.72, 0.68); d.glow(46, 10, 50, '157,154,161', 0.66, 0.7);
    d.shape('M-2 110 C14 124 36 138 62 154 L-2 154 Z', d.lin(23, 122, 8, 150, 'f4eef4 cc9dbd c0d4fd ae9efb fe82ab ff6d5b ff5242 fe3953 d7286e'));
    d.shape('M-2 25 C8 23.6 17 29 24 38 C36 52 60 74 74 100 L74 130 C70 137 58 139 47 135.6 C30 130 12 122 -2 104 Z', d.lin(42, 46, 18, 126, '0098f0 00a2e6 00a6f4 00b9e8 00ccd4 01d6c0 1cd5ab 50be99 6b9c87 7d807f 868486 a4a2a4'), { rim: ['rgba(214,204,210,.12)', 1.4] });
    d.within('M-2 25 C8 23.6 17 29 24 38 C36 52 60 74 74 100 L-2 100 Z', () => d.glow(12, 34, 26, '0,166,250', 0.8, 1));
  },
  /* Pixel 10 Pro en Pro XL */
  moonstone: pebbles('2c383e 424751 5a626d 757d88 85909c 9299a6 a9b2c1 aeb4c4', '9cc4d6 8fb8cd 7ca5bf 5583a4 47779d 4b7ba1 5989af 6999bf 7fadd1 90bcdf a5cde8 bbdfef', '4975a1 83b1d3 aed7ed bde1f2 c2e3f4 afd1dd 8fafc9 7ba3c0', '9bc3d4 677d89 1a2024 141a1e 677d89 8fafc9', 'd0e6e8 7f8c90 1c2124 24292c 597075 8eb1bd b4d6e2 c1e4f3 bfe3f3 bbdfef b3dcef add5ef a1cde7 93c0e1 87b2d6'),
  obsidian: pebbles('17191a 26292a 3b3f40 4d5253 5a5f60 666b6c 787d7e 828788', 'b9bdbe a2a6a7 7f8485 595d5e 474b4c 4b4f50 5d6162 727677 8b8f90 a3a7a8 babebf d2d5d6', '505455 85898a b3b7b8 cbcfd0 d4d8d9 b9bdbe 9a9e9f 85898a', 'a6aaab 6b6f70 191b1c 121415 6b6f70 9a9e9f', 'd8dbdc 86898a 1c1e1f 232526 5b5f60 8f9394 b6babb ced1d2 d0d3d4 c8cbcc bec2c3 b2b6b7 a2a6a7 919596 828687'),
  jade(d) {
    d.all(d.lin(60, 6, 34, 130, '94a291 9aa997 a7b5a4 bcc8ba c4cec1 ccd5ca d2dad1')); const s = 'M44 -2 C56 8 64 26 64 42 C64 58 50 72 38 81 C28 88 14 90 -2 88 L-2 -2 Z';
    d.shape('M74 104 C58 110 42 120 34 132 C28 142 27 150 26 160 L78 164 L78 102 Z', d.lin(42, 114, 58, 150, 'dfe8df cbd5ca dde7de cfd9ce a6bca7 97ad98 9bb19c a2b8a3'), { rim: ['rgba(255,255,255,.1)', 1] });
    d.shape('M-2 91 C10 89.6 19 95 24 104 C29 114 30 126 29 140 C28 150 25 158 23 166 L-2 166 Z', d.lin(3, 128, 30, 130, 'a2b8a8 a7bcad bcccbf cadacd d4e1d7 dce6de e0eae2 dee9e1 c1cfc2 aebfaf'), { rim: ['rgba(160,180,162,.16)', 1.2] });
    d.shape('M78 42 C62 56 44 76 34 98 C28 112 29 122 40 122 C54 120 68 108 78 96 Z', d.lin(43, 70, 64, 108, 'e9f0e8 dfe9e0 dee8df dfe9e0 d8e5db cadbcf b6c8ba 8da28f 536a56 213a25 a2b5a2'), { rim: ['rgba(255,255,255,.12)', 1] });
    d.shape(s, d.lin(8, 6, 54, 72, 'e5efe6 dee8df d7e4da cfddd2 c1d3c5 b3c5b7 9fb4a1 879e8a 6e8670 4c644e 28412b 203c26 889d8a b9cbbc'), { rim: ['rgba(220,234,222,.13)', 1.8] });
  },
  porcelain(d) {
    d.all(d.lin(10, 60, 60, 150, 'd9dad9 cfd2cc c6c8c0 d9d4cd cbc3ba b4aba1')); d.shape('M74 6 C62 24 48 42 36 56 L74 68 Z', d.lin(46, 40, 66, 60, 'd9dad9 e6e3df d9d2cb c7b9ae'));
    d.shape('M74 22 C54 44 32 66 8 84 C-2 92 -2 92 -2 96 L-2 110 C20 104 50 88 74 62 Z', d.lin(33, 46, 52, 82, 'e2ddd6 d8cfc6 e0d8cf cab9af 8c8077 3b3a32 2a2a24 4a4840 8a8578 bdb8ac dad5cb'), { rim: ['rgba(255,255,255,.08)', 1] });
    d.shape('M74 78 C50 98 22 112 -2 120 L-2 154 L74 154 Z', d.lin(28, 104, 54, 152, 'e7e0d8 d4c9be bfb3a6 8b7f70 4a4133 2f281c 443b2c 7e7462'), { rim: ['rgba(255,255,255,.1)', 1.2] });
    d.shape('M2 -2 C0 24 0 48 3 66 C6 71 12 71 20 67 C40 56 60 28 68 -2 Z', d.lin(2, 20, 66, 20, 'c9d0d6 a5a09f 6b574f 41281f 342719 493431 6a4d50 7a696f a3939a bca9ac ccbdb8 d6cdc6'), { rim: ['rgba(255,250,244,.12)', 1.2] });
  },
  /* Pixel 10 Pro Fold: het buitenscherm */
  foldmoonstone(d) {
    d.all(d.lin(60, 54, 44, 146, '6d788a 7b87a0 92a1b8 8995ad 8f9cb6 92a0ba'));
    d.shape('M-2 70 C22 84 44 118 52 150 L-2 150 Z', d.lin(2, 142, 44, 118, '4c525e 383f49 262d35 1b2024 151a1e 181d21 272c32 3d444e 5d6677 99a7c1'), { rim: ['rgba(180,194,220,.08)', 1] });
    d.shape('M72 66 C50 68 30 74 26 88 C26 100 40 124 72 136 Z', d.lin(47, 67, 51, 128, '3a404a 535967 464c58 98a1b3 bbc7df a8b7ce 8c99ac 707b8f 596273 424854 2f343d'), { rim: ['rgba(190,204,230,.08)', 1] });
    d.shape('M-2 -2 L-2 70 C16 75 34 75 46 70 C58 64 66 54 72 40 L72 -2 Z', d.lin(4, 8, 57, 58, '141418 141519 1a1f23 2a2f37 3f4650 565d6d 71788a 8794a7 9da9bf abbad1 aebcd6 96a3b6 616976 383f49'), { rim: ['rgba(190,204,230,.08)', 1] });
  },
  foldjade(d) {
    d.all(d.lin(20, 20, 40, 96, '9cad99 8fa08e a1b3a0 afc0ad a8baa6')); d.shape('M-2 -2 L30 -2 C26 12 26 26 28 44 C20 38 8 32 -2 29 Z', d.lin(4, 20, 27, 22, 'c4d6c2 bbccb9 a1b29f 93a491'));
    d.shape('M-2 30 C14 36 30 50 37 62 C40 70 34 80 24 87 C16 91 6 92 -2 92 Z', d.lin(12, 34, 24, 91, '56684f 5f715f 768975 8fa590 a8bea7 c4d5c2 d4e5d2 cddecb adc0ac 9fb59e 91a790'), { rim: ['rgba(214,230,212,.12)', 1.2] });
    d.shape('M30 -2 C24 18 25 42 36 60 C44 72 56 78 72 79 L72 -2 Z', d.lin(46, 6, 53, 78, 'c4d5c2 bccdba a6b7a5 8f9e8f 738172 576556 3a483b 223023 172518 212f22 4c5d4d 819983 a7b6a3'), { rim: ['rgba(190,208,188,.1)', 1.2] });
    d.shape('M72 78 C44 78 16 86 -2 104 L-2 150 L72 150 Z', d.lin(0, 128, 66, 132, '101e11 152315 19271a 2b392c 455344 627061 829081 9eaf9d b8c9b6 ccddca d7e6d3'), { rim: ['rgba(206,224,204,.14)', 1.4] });
  },
  /* Pixel 10a */
  berry: waves('ff6072 ff6072 ff6474', '6a0210 a60213 cb0114 ea0021 f4012b fd0333 fb2245 fc445a fe6770 fd8b83 ffa296 ffbeac ffd0bc', 'fda3a1 fea0ba fc99ce fe79bc ff4096 fb136f fb005d fd0764 fc3277 ff81a6 ff9ab5'),
  fog: waves('dfe8e2 d6e2db cddad3', '16382f 235246 33705f 4b8d7a 66a591 83b9a7 9fcaba b9d8cb cde4da dbece4 e4f0ea ecf4ef', 'e6efe9 d6e6de b9d6ca 8fbcab 5f9a86 3f7f6b 35735f 45836f 78ad9b b4d2c6 d4e5dd'),
  obsidian10a: waves('585d5c 4f5453 464b4a', '070808 101211 1a1d1c 262a29 343938 454b49 5a605e 727876 8b918f a4a9a7 b9bdbb c9ccca', 'bfc3c1 a8adab 888e8c 5f6563 3a3f3e 232726 1b1e1d 262a29 4a504e 7d8381 a0a5a3'),
  lavender(d) {
    d.all(d.lin(6, 10, 76, 0, '3f8fe6 2f7be6 1f5ce0 3a49dc 5b4fe0 2a22b8 0a0a52 06062e 0b1a86 0c43c8 0a74dc 1a90e4 0a4ec8')); d.shape('M12 -2 C40 26 62 70 74 110 L74 60 C62 34 48 14 40 -2 Z', d.lin(28, 44, 62, 26, '2f7be6 3350e0 6a55e4 4a30d8 140c80 05052c 08105c 0a2fae 0a63d4'));
    d.shape('M50 -2 C62 20 70 42 74 58 L74 -2 Z', d.lin(56, 22, 74, 12, '0a2fae 0a4ecc 0a82e0 129ae8 0a66d2 0a48c0'));
    d.shape('M-2 6 C14 10 24 22 34 40 C48 66 62 96 74 116 L74 156 L-2 156 Z', d.lin(10, 8, 44, 134, '7ed4e6 5cc6ec 24b2f0 0aa2f4 0a8cf4 0a72f0 1259ea 1a45de 1a34cc 1b26b4 1c1c9c'));
    d.shape('M-2 78 C18 98 46 122 74 140 L74 156 L-2 156 Z', d.lin(6, 84, 30, 150, '2458dc 2a55de 2c50da 2a48d0 2742c6'));
  },
};
const BASE = { jade: [76.6, 162.8], foldmoonstone: [76.3, 155.2], foldjade: [76.3, 155.2] };

export function pixel10Wall(g, W, H, name) {
  const draw = DRAW[name] ?? DRAW.moonstone, [w, h] = BASE[name] ?? [72, 152.8];
  g.save(); g.scale(W / w, H / h); if (name.startsWith('fold')) g.translate(5.1, 3.6);
  draw(kit(g)); g.restore();
}
/** Lichte achtergronden krijgen een donkere klok. */
export const darkClock = (name) => ['lemon', 'fog'].includes(name);
