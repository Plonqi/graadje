import { LANG } from './taal.js';
import { howEn } from './how-en.js';

/** Bij Gemeten of geschat: hoe precies is dit toestel nagemaakt, en waarvan is het nagetekend? De Engelse tekst staat in how-en.js. */
const GUESS = 'Waar het geheugen en het modem precies onder de afschermkappen zitten, is een inschatting.', CHIPS = 'Waar de chips precies onder de afdekking zitten, is een inschatting.';
const MANUAL = { samsung: 'foto’s uit Samsungs eigen reparatiehandleiding', ifixit: 'reparatiefoto’s van iFixit', google: 'foto’s uit Googles eigen reparatiehandleiding' };
/** Per binnenwerk: waarvan het is nagetekend, wat er is weggelaten en wat er verder bijzonder is. */
export const FROM = {
  s24: ['foto’s van een opengemaakte S24', 'S'], s24plus: ['foto’s van een opengemaakte S24 en S24+', 'S'], s24ultra: ['foto’s van een opengemaakte S24 Ultra', 'S'], s23: ['foto’s van een opengemaakte S23', 'S'], s23ultra: ['foto’s van een opengemaakte S23 Ultra', 'S'],
  a56: [MANUAL.samsung, 'De zwarte kap over de printplaat en het luidsprekerhuis zijn weggelaten.'], a55: [MANUAL.samsung, 'De zwarte kappen zijn weggelaten.'], a16: [MANUAL.samsung, 'De zwarte kappen zijn weggelaten.'],
  pixel9proxl: [MANUAL.google, 'De draadloze oplader en de afdekplaten zijn weggelaten.'], pixel9pro: [MANUAL.ifixit, 'De draadloze oplader, de afdekplaten en de brede kabel over de batterij zijn weggelaten.'], pixel9: [MANUAL.ifixit, 'De draadloze oplader, de afdekplaten en de brede kabel over de batterij zijn weggelaten.'], pixel9a: [MANUAL.ifixit, 'De zwarte tussenplaat met de draadloze oplader is weggelaten.'],
  pixel8pro: [MANUAL.ifixit, 'Dit toestel gaat van voren open, dus binnenin kijk je vanaf de kant van het scherm. De zilveren tussenplaat is weggelaten.'], pixel8: [MANUAL.ifixit, 'Dit toestel gaat van voren open, dus binnenin kijk je vanaf de kant van het scherm. De zilveren tussenplaat is weggelaten.'],
  oneplus13: ['foto’s uit OnePlus’ eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten met de antennes zijn weggelaten.'],
  oneplus12: ['reparatiefoto’s op iFixit', 'De draadloze oplader en de afdekplaten met de antennes zijn weggelaten.'],
  fairphone5: [MANUAL.ifixit, 'De twee kunststof deksels zijn weggelaten. In het echt zit de luidspreker in het onderste deksel; hier ligt hij op zijn plek.'],
  fairphone6: [MANUAL.ifixit, 'Het bovenste kunststof deksel, met de draadloze antennes, is weggelaten. Het onderste zit erop: daaronder zitten de luidspreker en de usb-poort.'],
  xiaomi15: ['foto’s uit Xiaomi’s eigen reparatiehandleiding', 'De afdekplaat met de draadloze oplader is weggelaten. De luidsprekerbak zit erop: daaronder zitten de laadprint en de usb-poort.'],
  xiaomi14: ['foto’s van een opengemaakte Xiaomi 14', 'De afdekplaat met de draadloze oplader en de kapjes van de printplaat zijn weggelaten, dus je ziet de chips. De processor en de opslag zitten aan de achterkant van de printplaat; hun plek komt van dezelfde foto’s.'],
  findx10promax: ['foto’s uit Oppo’s eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  findx10: ['foto’s uit Oppo’s eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  findx9ultra: ['foto’s uit Oppo’s eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  findx9pro: ['foto’s uit Oppo’s eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  findx9: ['foto’s uit Oppo’s eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  oneplus15: ['foto’s uit OnePlus’ eigen reparatiehandleiding', 'De draadloze oplader en de afdekplaten zijn weggelaten.'],
  oneplus15r: ['een foto van een opengemaakte 15R op GSMArena', 'De afdekplaten zijn weggelaten.'],
  oneplus13r: ['foto’s uit OnePlus’ eigen reparatiehandleiding', 'De afdekplaten zijn weggelaten.'],
  oneplusnord5: ['foto’s uit OnePlus’ eigen reparatiehandleiding', 'De afdekplaten en de folie over de batterij zijn weggelaten.'],
  oneplusnordce5: ['foto’s uit OnePlus’ eigen reparatiehandleiding', 'De afdekplaten en de folie over de batterij zijn weggelaten.'],
  nothing1: ['reparatiefoto’s van iFixit', 'De plaat met de lichtstrips en de draadloze oplader, en de kapjes over de printplaat, zijn weggelaten.'],
  nothing3: ['foto’s uit Nothings eigen reparatiehandleiding', 'De plaat met de Glyph Matrix en de draadloze oplader is weggelaten.'],
  nothing2: ['de (1), want van de (2) zijn geen bruikbare foto’s van binnen te vinden', 'Dit binnenwerk is dus een inschatting; de camera’s zitten wel op hun echte plek.'],
  nothing2a: ['reparatiefoto’s van iFixit', 'De platen met de lichtstrips en de antennes zijn weggelaten; de brede lintkabel over de batterij ligt nog op zijn plek.'],
  nothing2aplus: ['reparatiefoto’s van de (2a) van iFixit', 'De Plus is vanbinnen hetzelfde gebouwd. De platen met de lichtstrips en de antennes zijn weggelaten.'],
  nothing3apro: ['foto’s uit Nothings eigen reparatiehandleiding', 'De platen met de lichtstrips en de antennes zijn weggelaten.'],
  nothing3alite: ['de reparatiehandleiding van zijn tweelingbroer, de CMF Phone 2 Pro', 'Van de (3a) Lite zelf bestaat geen handleiding: de twee delen hun maat, chip, batterij en indeling. De kleine macrocamera is een inschatting.'],
  nothing4a: ['foto’s uit Nothings eigen reparatiehandleiding', 'De plaat met de lampjes is weggelaten.'],
  nothing4apro: ['foto’s uit Nothings eigen reparatiehandleiding', 'De camera-ruit met de Glyph Matrix is weggelaten.'],
  nothing4b: ['de (3a) Lite, want van binnen zijn van dit toestel nog geen foto’s te vinden', 'Dit binnenwerk is dus een inschatting; de camera’s zitten wel op hun echte plek.'],
  nothing3a: ['foto’s uit Nothings eigen reparatiehandleiding', 'De platen met de lichtstrips en de antennes zijn weggelaten.'],
};

export function how(phone) {
  if (LANG === 'en') return howEn(phone);
  const { inside, name } = phone;
  if (!inside) return 'Van dit model is de plek van de onderdelen binnenin bij benadering getekend.';
  const own = FROM[inside];
  if (own) return `De ${name} is nagemeten op productfoto’s, en het binnenwerk is nagetekend van ${own[0]}. ${own[1] === 'S' ? 'De draadloze oplader is weggelaten. Van de luidsprekerkap zie je alleen het deel met de luidspreker, zodat de laadprint zichtbaar blijft.' : own[1]}${inside === 'xiaomi14' ? '' : ` ${/^(pixel|oneplus|find|fair|xiaomi|nothing)/.test(inside) ? CHIPS : GUESS}`}`;
  if (inside === 'a57') return 'De Galaxy A57 is nagemeten op productfoto’s, en het binnenwerk is nagetekend van foto’s van een opengemaakte A57. Daar was de luidspreker al uit gehaald: het label wijst naar de opening waar hij zit. Waar het geheugen en het modem precies onder de afschermkappen zitten, is een inschatting.';
  if (inside.startsWith('s26')) return `De ${name} is nagemeten op productfoto’s, en het binnenwerk is nagetekend van foto’s uit Samsungs eigen reparatiehandleiding. De draadloze oplader is weggelaten. Van de luidsprekerkap zie je alleen het ${inside === 's26ultra' ? 'rechter' : 'linker'}deel met de luidspreker, zodat de laadprint zichtbaar blijft. Waar het geheugen en het modem precies onder de afschermkap zitten, is een inschatting.`;
  if (inside === 's25ultra') return 'De Galaxy S25 Ultra is nagemeten op Samsungs productfoto’s. Het binnenwerk is nagetekend van foto’s uit Samsungs reparatiehandleiding en van iFixit. De draadloze oplader is weggelaten, en van de luidsprekerkap zie je alleen het rechterdeel. Waar de processor, de opslag en het modem onder de afschermkap zitten, komt uit het chipoverzicht van iFixit.';
  if (inside.startsWith('zf')) return `De ${name} is nagemeten op Samsungs productfoto’s, en het binnenwerk is nagetekend van foto’s uit Samsungs eigen reparatiehandleiding. De draadloze oplader en de afdekplaten zijn weggelaten. Met de knop Openklappen zie je het binnenscherm. Kijk je opengeklapt binnenin, dan zie je beide helften, elk met een eigen batterij. Waar de chips precies onder de afschermkap zitten, is een inschatting.`;
  if (inside.startsWith('pixel10')) return `De ${name} is nagemeten op productfoto’s, en het binnenwerk is nagetekend van foto’s uit ${inside === 'pixel10pro' ? 'de reparatiehandleidingen van iFixit en Google' : 'Googles eigen reparatiehandleiding'}. De draadloze oplader is weggelaten. ${phone.fold ? 'Je ziet het toestel dichtgeklapt, met binnenin de helft waar de camera’s zitten. De andere helft heeft een eigen batterij. ' : inside === 'pixel10proxl' ? 'De usb-poort zit onder de metalen plaat. ' : ''}${CHIPS}`;
  if (inside.startsWith('iphone')) return `De ${name} is nagemeten op Apples eigen productfoto’s, en het binnenwerk is nagetekend van foto’s uit Apples reparatiehandleiding. ${phone.front ? 'Dit toestel gaat van voren open, dus binnenin kijk je vanaf de kant van het scherm. ' : ''}${phone.fold ? 'Met de knop Openklappen zie je het binnenscherm. Kijk je opengeklapt binnenin, dan zie je beide helften, elk met een eigen batterij. ' : ''}${CHIPS}`;
  return `De buitenkant van de ${name} is nagemeten op productfoto’s. Het binnenwerk is nagetekend van foto’s van een opengemaakte S25+${inside === 's25' ? ' en op maat gemaakt voor de S25' : ''}. Waar het geheugen en het modem precies onder de afschermkap zitten, is een inschatting.`;
}
