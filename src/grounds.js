/*
 * De achtergronden waar je uit kiest.
 *  color  effen kleur tot de foto er is
 *  glow   wat het frame van de telefoon weerkaatst
 *  drop   schaduw onder de telefoon, en deep hoe diep die is: een lichte ondergrond kaatst zelf licht terug
 *  shade  schaduw onder het glas, en van de lamp die verderop zwakker wordt (rood, groen, blauw)
 *  dim    hoe donker het verst van de lamp is
 *  grain  hoeveel fijne korrel eroverheen gaat; op de siliconen mat 1
 *  dark   zo donker dat de klok van Android wit moet zijn
 * De foto's komen uit src/mat/: de blauwe mat zit in app.js, de rest wordt pas geladen als je hem kiest.
 */
import { t } from './taal.js';

export const GROUNDS = [
  { id: 'blauw', name: t('Blauwe mat', 'Blue mat'), color: '#229cdf', glow: '#2297d7', drop: '#03254a', shade: [0, 38, 84], dim: 0.3 },
  { id: 'eiken', name: t('Eikenhout', 'Oak'), color: '#cda06a', glow: '#c59a66', drop: '#2a1607', deep: 0.8, shade: [44, 24, 8], dim: 0.2, grain: 0.6 },
  { id: 'marmer', name: t('Marmer', 'Marble'), color: '#eceded', glow: '#e4e6e8', drop: '#1a2130', deep: 0.66, shade: [30, 38, 54], dim: 0.08, grain: 0.25 },
  { id: 'snijmat', name: t('Snijmat', 'Cutting mat'), color: '#3d8067', glow: '#387a61', drop: '#04241a', shade: [2, 34, 24], dim: 0.32 },
  { id: 'leisteen', name: t('Leisteen', 'Slate'), color: '#525964', glow: '#4d545e', drop: '#04060a', shade: [6, 9, 14], dim: 0.34, dark: true },
  { id: 'leer', name: t('Leer', 'Leather'), color: '#ad6a43', glow: '#a8653f', drop: '#240e04', shade: [48, 18, 4], dim: 0.32 },
];
export const groundById = (id) => GROUNDS.find((g) => g.id === id) ?? GROUNDS[0];
