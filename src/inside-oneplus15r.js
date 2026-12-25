/*
 * Het binnenwerk van de OnePlus 15R, nagetekend van een teardown-foto op GSMArena (OnePlus heeft er geen handleiding van).
 * De afdekplaten zijn eraf. Twee cellen naast elkaar in een zwarte zak.
 */
import { oppo, box, TIN, MIX } from './inside-oppo-kit.js';

/** De opdruk van de cel, zoals op de foto: van boven naar onder gelezen, met de doorzichtige trekjes eroverheen. */
function print(k, px, ink) {
  const { T, D, O, path } = k, R = { rot: Math.PI / 2, align: 'left', weight: 500 };
  const col = (x, y, list, len) => list.forEach(([dx, t]) => T(t, x + dx, y, 1.15, ink, { ...R, max: len }));
  for (const x of [24.8, 55.4]) { T('7250mAh Min.', x, 58, 1.75, ink, { weight: 600, max: 14 }); T('7400mAh Typ.', x, 60.4, 1.75, ink, { weight: 600, max: 14 }); }
  T('SUPERVOOC™', 66, 63.6, 3, ink, { ...R, weight: 800, max: 24 });
  col(0, 63.6, [[62.6, '锂离子电池组/二次鋰電池組/Rechargeable Li-ion Battery'], [60.6, '型号/Model: BLPD33    1ICP6/35/97-2'], [58.6, '充电限制电压/Limited Charge Voltage: 4.55Vdc'], [56.6, '额定容量/Rated Capacity: 7250mAh'], [54.6, '额定能量: 27.41Wh'], [52.7, '电池典型容量/Typical Capacity: 7400mAh/27.98Wh'], [50.8, '标称电压/Nominal Voltage: 3.78Vdc']], 38);
  col(0, 63.6, [[29.2, '警告/Warning'], [27.4, '建议使用满足SUPERVOOC协议要求的充电器。禁止拆解、刺破、撞击、挤'], [25.7, '压或投入火中。若出现鼓胀或浸水后禁止使用。请勿置于高温环境中。'], [24, '建議使用滿足SUPERVOOC協議要求的充電器。禁止拆解、刺破、擠壓、加'], [22.1, 'Suggest using specified SUPERVOOC charger.'], [20.2, 'Do not disassemble, puncture, crush, heat, or burn.']], 44);
  col(0, 63.6, [[14.6, '生产厂/制造商: 中国制造'], [12.6, 'Manufacturer: 中国制造'], [10.6, 'MADE IN CHINA']], 30);
  // Keurmerken en de twee vierkante codes
  T('CE', 62.8, 95.6, 3.8, ink, { ...R, max: 10 }); T('c UL us', 55.6, 102, 4.6, ink, { ...R, weight: 800, max: 14 }); T('MH47612', 51.2, 102, 2, ink, { ...R, weight: 700, max: 13 });
  T('Li-ion 00', 51.6, 117, 2.1, ink, { ...R, weight: 700, max: 9 });
  for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3, z = (t, r) => [55.8 + Math.cos(a + t) * r, 120.6 + Math.sin(a + t) * r]; path([z(0.2, 2.4), z(1.3, 2.3), z(1.9, 1.5)], ink, 0.4); }
  path([[59, 118.4], [63.4, 121], [59, 123.6], [59, 118.4]], ink, 0.35);
  px.qr(58, 126.4, 6.4, ink, 37, 25);
  const q = 0.82, z = (a, b) => [19 + b * q, 124.2 - a * q];
  path([z(-5, -5), z(5, -5)], ink, 0.6); path([z(-4, -4.6), z(-3, 5.4), z(2.4, 5.4)], ink, 0.45); path([z(4, -4.6), z(3.2, 3.6)], ink, 0.45); path([z(-6.6, -7), z(6.6, 7)], ink, 0.4); path([z(6.6, -7), z(-6.6, 7)], ink, 0.4); O(...z(2.8, 5.2), 1.2, ink, 0.45);
  // De doorzichtige lipjes om de batterij eruit te tillen
  const w = 'rgba(232,234,240,.88)';
  for (const x of [12.6, 66]) {
    path([[x - 5.4, 105.6], [x + 5.4, 105.6], [x + 5.4, 112.8], [x - 5.4, 112.8], [x - 5.4, 105.6]], w, 0.3);
    path([[x - 2.8, 107.4], [x + 0.6, 111.2], [x + 3.2, 109.6], [x, 106.4], [x - 2.8, 107.4]], w, 0.3);
    T('由此拉起电池', x, 116, 1.6, w, { weight: 600, max: 12 }); T('Pull up the battery', x, 118.4, 1.25, w, { weight: 600, max: 12 });
  }
}

export const oneplus15r = oppo({
  places: { camera: [16.5, 26, 20, 34], soc: [52, 28, 24, 18], memory: [34, 34, 9, 8], modem: [69, 24, 6, 14], battery: [39, 94, 62, 90], port: [38.5, 156, 9, 4], speaker: [16, 151, 16, 13], subboard: [50, 151, 20, 12] },
  // De hoofdcamera boven en de groothoek daaronder
  tubes: [[0, 6.2, 2.3, 0.9, 4.4, 0.3, 0.1], [1, 3.6, 2.3, 0.6, 2.6, 0.4, -0.7]],
  well: [[4, 9], [5.4, 5.6], [8.4, 3.4], [12, 2.6], [65, 2.6], [70, 3.6], [73.2, 6.4], [74.4, 10], [75, 20], [75, 153.6], [73.6, 158.2], [70, 160.8], [8, 160.8], [4.4, 158.2], [3.4, 153.6], [3.4, 20]],
  pcb: ['#222120', 'rgba(164,156,138,.24)', 'rgba(0,0,0,.45)'],
  board: [[[3.8, 10], [8, 4.4], [34, 3.8], [35, 4.8], [44, 4], [70, 4.4], [73.6, 9], [74.2, 18], [74, 38], [73.4, 43], [70.4, 45], [46, 45], [6, 44.6], [4, 40], [3.8, 20]]],
  battery: { box: [5.6, 46.2, 72.4, 142], white: false, split: 39.2, tape: 6, foot: 3, cap: ['7250mAh Min.', '7400mAh Typ.'], model: 'BLPD33', volt: '3.78V', patch: [54.6, 63], print },
  parts: [
    // Camera's in hun zilveren huizen
    ['housing', [[9.4, 8.8], [25, 8.8], [25, 24.4], [9.4, 24.4]], { z: ['floor', 2.2], tone: 'silver', hole: [16.6, 16, 6.2], collar: '#24252a' }],
    ['cam', [12.4, 31.2, 21, 40], { hole: [16.7, 35.7, 3], round: 2.2 }],
    ['copper', [[24.4, 13.6], [26.4, 13.6], [26.4, 20.6], [24.4, 20.6]], { z: [1.35, 1.5], seed: 21 }],
    // Kleine metalen lipjes links
    ['can', [5, 12.4, 8.4, 19], { tone: 'silver' }],
    ['can', [[12.2, 26], [16, 25.6], [18.6, 26.4], [18.6, 31], [12.6, 30.6]], { tone: 'silver' }],
    ['can', [12.6, 41.2, 23, 44], { tone: 'silver' }],
    ['can', [26.4, 4.8, 31.6, 11], { tone: 'white' }],
    ['conn', [22.6, 33.6, 26, 40.6], { tone: 'silver' }],
    // De lichte afschermkap naast de hoofdcamera en de zwarte folie over de processor
    ['can', [[26.8, 13], [33, 12.6], [35, 25], [41, 25], [41, 36], [34.4, 36], [34.4, 34.6], [28, 34], [28, 31.4], [22.4, 31.4], [22.4, 29], [27.6, 28.6], [28, 25], [26.8, 18]], { tone: 'silver', qr: [28.2, 27.6, 3.4] }],
    ['can', [[41, 17.4], [68.4, 17.6], [69, 25], [68, 35.4], [66, 36], [66, 39.6], [36, 39.6], [36, 30], [41, 26]], { tone: 'silver' }],
    ['black', [[42, 18], [55, 18], [56.4, 17.2], [68, 18.4], [68, 24], [67, 34.6], [65, 35.2], [65, 38.6], [37, 38.6], [37, 30.6], [42, 26.4]], { z: [1.35, 1.5] }],
    ['can', [65.4, 19.6, 68.2, 22.8], { tone: 'white', mat: 'steel', z: [1.5, 1.66] }],
    ['black', [[30.6, 5], [43, 4.2], [43, 12], [40, 12], [40, 25], [35.2, 25], [34, 11.4], [30.6, 10]], { z: [1.5, 1.7] }],
    // Oorspeaker rechtsboven met zijn gouden kabeltje
    ['film', [59.8, 7.4, 62.4, 15.6], { z: [0.4, 1.4], col: '#b47a14', col2: '#e5aa3a' }],
    ['frame', [48, 5.6, 61, 16.2], { z: ['floor', 1.8], tone: 'dark' }],
    ['can', [49, 6.4, 60, 15.2], { tone: 'white', mat: 'steel', z: [1.8, 1.95], qr: [52.6, 8.8, 3.6] }],
    // Stekkers boven de batterij en de gele folie
    ['conn', [38.4, 40.6, 46.4, 44], { tone: 'silver' }],
    ['film', [47.6, 40.2, 55, 44], { z: [1, 1.3], col: '#c8a40f', col2: '#f0d22c' }],
    ['film', [59, 40.2, 63.6, 44], { z: [1, 1.3], col: '#c8a40f', col2: '#f0d22c' }],
    ['black', [[28.6, 32], [34.6, 32], [34.6, 43], [32.8, 43], [32.8, 50], [29.4, 50], [29.4, 43], [28.6, 43]], { z: [2, 2.14] }],
    ['black', [[55.4, 29.6], [61, 29.6], [61, 41], [59.4, 41], [59.4, 50], [55.8, 50], [55.8, 41], [55.4, 41]], { z: [2, 2.14] }],
    // Rood rubber rechts
    ['gasket', [72.6, 31, 74.4, 36.4], { z: ['floor', 1.5] }],
    // Onderkant: luidspreker links, trilmotor rechts onder zwarte tape
    ['plastic', [[4.4, 144], [8, 143], [73, 143.2], [74.6, 146], [74.4, 157.4], [70.8, 160.4], [48, 159.8], [45, 157.2], [32, 157.2], [29, 160.4], [7, 160.4], [4.4, 156.6]], { z: ['floor', 1.6] }],
    ['steel', [8.6, 145.6, 24.6, 158], { tone: 'silver', z: [1.6, 1.95] }],
    ['can', [[44.4, 147], [54, 146.4], [54, 154], [50, 154.4], [50, 156.4], [44.4, 156.4]], { tone: 'silver', mat: 'steel', z: [1.6, 1.76] }],
    ['black', [[55.4, 146], [70.4, 146.4], [71.6, 150], [70, 155.6], [66, 157], [56, 156.4], [54.8, 151]], { z: [1.76, 2], col: '#141417' }],
    ['frame', box(34.2, 156.4, 42.8, 161.2, 0.6), { z: ['floor', 1.4], tone: 'silver' }],
    // De brede zwarte lintkabel van het moederbord naar de onderkant
    ['black', [[18, 129], [55, 129], [55, 141], [46.4, 141.4], [46.4, 156], [38, 156], [38, 145], [33, 145], [33, 150], [18, 152], [14.4, 148], [18, 143]], { z: [2.05, 2.2] }],
  ],
  over(k) {
    k.D(35.4, 145.4, 1.3, '#b9bab6'); k.O(35.4, 145.4, 0.75, '#4a4b4e', 0.3);
  },
  posts: [[6.6, 9], [25.4, 7.4], [45.2, 9.6], [68.2, 7.2], [71.4, 23.6], [6.8, 29.4], [23.8, 26.8], [10, 42.2], [37.4, 42.2], [66.8, 42.2]],
  screws: [[21.2, 26.2, 1.1], [44, 155.4, 1], [71.4, 145.2, 1.2], [67.4, 158.4, 1], [6.4, 158.6, 1]],
  gold: [[23, 42, 24.4, 43.4], [25, 42, 26.4, 43.4], [27, 42, 28.4, 43.4], [24, 40, 25.4, 41.4], [26, 40, 27.4, 41.4], [3.6, 58, 4.4, 61], [3.6, 72, 4.4, 75], [73.8, 70, 74.6, 73]],
  cables: [[[[70, 29], [71, 34], [68.8, 39], [69.6, 42.6], [72.6, 45], [73.6, 50], [73.8, 60], [73.8, 136], [72.8, 144], [70.6, 147.4]], '#e8e6e0'], [[[69, 33], [68, 38], [68.4, 42], [70, 45.6]], '#8f9096', 0.55]],
  chips: [[14, 5.2, 16.4, 7.4, 'top', '#e4e1da', 0.8], [65, 12, 68.6, 15.4, 'top', '#d9d5ca', 0.6], [10.4, 33.4, 12, 35.4, 'top', '#8fc0cc', 0.6], [5.8, 22, 7.6, 24, 'top', '#d9d5ca', 0.6], [66, 15.8, 71, 18.8, 'top', '#8f8c84', 0.6]],
  fields: [[17, 4.8, 24, 8, 8, 3, 'top', 0.42, TIN], [5.4, 32.6, 10, 40, 3, 4, 'top', 0.6, TIN], [63, 9, 66, 14, 3, 5, 'top', 0.42, MIX], [70, 14, 73, 32, 3, 14, 'top', 0.42, TIN], [4.8, 20, 8, 27, 3, 5, 'top', 0.42, MIX], [44, 11, 47.6, 16, 4, 4, 'top', 0.4, TIN]],
});
