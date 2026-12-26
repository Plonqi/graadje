/** De Engelse tekst van how.js; test/taal.test.js let op dat hier geen toestel ontbreekt. */
const GUESS = 'Exactly where the memory and modem sit under the shields is an estimate.', CHIPS = 'Exactly where the chips sit under the covers is an estimate.';
const own = (brand) => `photos in ${brand} own repair guide`, IFIXIT = 'iFixit repair photos', opened = (name) => `photos of an opened ${name}`;
const COVERS = 'The wireless charger and cover plates are left out.', FRONT = 'This device opens from the front, so inside you look from the screen side.';
const S = 'The wireless charger is left out. Of the speaker cover you only see the part with the speaker, so the charging board stays visible.';
const PIXEL9 = 'The wireless charger, the cover plates and the wide cable across the battery are left out.', PIXEL8 = `${FRONT} The silver middle plate is left out.`;
const STRIPS = 'The plates with the light strips and antennas are left out.', NORD = 'The cover plates and the film over the battery are left out.', ANTENNAS = 'The wireless charger and the cover plates with the antennas are left out.';
/** Per binnenwerk: waarvan het is nagetekend, en wat er is weggelaten of bijzonder is. */
export const FROM_EN = {
  s24: [opened('S24'), S], s24plus: [opened('S24 and S24+'), S], s24ultra: [opened('S24 Ultra'), S], s23: [opened('S23'), S], s23ultra: [opened('S23 Ultra'), S],
  a56: [own('Samsung’s'), 'The black cover over the circuit board and the speaker housing are left out.'], a55: [own('Samsung’s'), 'The black covers are left out.'], a16: [own('Samsung’s'), 'The black covers are left out.'],
  pixel9proxl: [own('Google’s'), COVERS], pixel9pro: [IFIXIT, PIXEL9], pixel9: [IFIXIT, PIXEL9], pixel9a: [IFIXIT, 'The black middle plate with the wireless charger is left out.'],
  pixel8pro: [IFIXIT, PIXEL8], pixel8: [IFIXIT, PIXEL8],
  oneplus13: [own('OnePlus’'), ANTENNAS], oneplus12: ['repair photos on iFixit', ANTENNAS],
  fairphone5: [IFIXIT, 'The two plastic covers are left out. In reality the speaker sits in the lower cover; here it lies in its place.'],
  fairphone6: [IFIXIT, 'The upper plastic cover, with the wireless antennas, is left out. The lower one is in place: the speaker and USB port sit underneath.'],
  xiaomi15: [own('Xiaomi’s'), 'The cover plate with the wireless charger is left out. The speaker box is in place: the charging board and USB port sit underneath.'],
  xiaomi14: [opened('Xiaomi 14'), 'The cover plate with the wireless charger and the shields on the circuit board are left out, so you can see the chips. The processor and storage sit on the back of the board; their position comes from the same photos.'],
  findx10promax: [own('Oppo’s'), COVERS], findx10: [own('Oppo’s'), COVERS], findx9ultra: [own('Oppo’s'), COVERS], findx9pro: [own('Oppo’s'), COVERS], findx9: [own('Oppo’s'), COVERS],
  oneplus15: [own('OnePlus’'), COVERS], oneplus15r: ['a photo of an opened 15R on GSMArena', 'The cover plates are left out.'], oneplus13r: [own('OnePlus’'), 'The cover plates are left out.'],
  oneplusnord5: [own('OnePlus’'), NORD], oneplusnordce5: [own('OnePlus’'), NORD],
  nothing1: [IFIXIT, 'The plate with the light strips and the wireless charger, and the shields over the circuit board, are left out.'],
  nothing3: [own('Nothing’s'), 'The plate with the Glyph Matrix and the wireless charger is left out.'],
  nothing2: ['the (1), because no usable photos of the inside of the (2) could be found', 'So this inside is an estimate; the cameras are in their real positions.'],
  nothing2a: [IFIXIT, 'The plates with the light strips and antennas are left out; the wide ribbon cable across the battery is still in place.'],
  nothing2aplus: ['iFixit repair photos of the (2a)', `The Plus is built the same way inside. ${STRIPS}`],
  nothing3apro: [own('Nothing’s'), STRIPS],
  nothing3alite: ['the repair guide of its twin, the CMF Phone 2 Pro', 'There is no guide for the (3a) Lite itself: the two share their size, chip, battery and layout. The small macro camera is an estimate.'],
  nothing4a: [own('Nothing’s'), 'The plate with the lights is left out.'],
  nothing4apro: [own('Nothing’s'), 'The camera window with the Glyph Matrix is left out.'],
  nothing4b: ['the (3a) Lite, because no photos of the inside of this device could be found yet', 'So this inside is an estimate; the cameras are in their real positions.'],
  nothing3a: [own('Nothing’s'), STRIPS],
};

export function howEn({ inside, name, fold, front }) {
  if (!inside) return 'For this model, the position of the parts inside is drawn approximately.';
  const drawn = (from, outside = 'product photos') => `The ${name} was measured from ${outside}, and the inside was drawn from ${from}.`;
  const unfold = 'The Unfold button shows the inner screen. If you look inside while it is unfolded, you see both halves, each with its own battery.';
  const mine = FROM_EN[inside];
  if (mine) return `${drawn(mine[0])} ${mine[1]}${inside === 'xiaomi14' ? '' : ` ${/^(pixel|oneplus|find|fair|xiaomi|nothing)/.test(inside) ? CHIPS : GUESS}`}`;
  if (inside === 'a57') return `${drawn(opened('A57'))} Its speaker had already been removed: the label points to the opening where it sits. ${GUESS}`;
  if (inside.startsWith('s26')) return `${drawn(own('Samsung’s'))} The wireless charger is left out. Of the speaker cover you only see the ${inside === 's26ultra' ? 'right' : 'left'} part with the speaker, so the charging board stays visible. ${GUESS}`;
  if (inside === 's25ultra') return `${drawn('photos in Samsung’s repair guide and from iFixit', 'Samsung’s product photos')} The wireless charger is left out, and of the speaker cover you only see the right part. Where the processor, storage and modem sit under the shield comes from iFixit’s chip overview.`;
  if (inside.startsWith('zf')) return `${drawn(own('Samsung’s'), 'Samsung’s product photos')} ${COVERS} ${unfold} ${CHIPS}`;
  if (inside.startsWith('pixel10')) return `${drawn(inside === 'pixel10pro' ? 'photos in the repair guides from iFixit and Google' : own('Google’s'))} The wireless charger is left out. ${fold ? 'You see the device folded, with the half that holds the cameras inside. The other half has its own battery. ' : inside === 'pixel10proxl' ? 'The USB port sits under the metal plate. ' : ''}${CHIPS}`;
  if (inside.startsWith('iphone')) return `${drawn('photos in Apple’s repair guide', 'Apple’s own product photos')} ${front ? `${FRONT} ` : ''}${fold ? `${unfold} ` : ''}${CHIPS}`;
  return `The outside of the ${name} was measured from product photos. The inside was drawn from ${opened('S25+')}${inside === 's25' ? ' and scaled to fit the S25' : ''}. ${GUESS}`;
}
