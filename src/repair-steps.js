/*
 * De stappen van de reparatiemodus: elk handelingetje dat je zelf doet, in de volgorde van het echte werk.
 * Terugzetten gaat in omgekeerde volgorde. Dit is geen handleiding voor een echte reparatie.
 *
 * Per toestel (het id uit src/phones.js) een lijst stappen: { id, title, acts, source, guess }.
 *   title   hooguit 28 tekens
 *   source  waar de stap vandaan komt: namen uit SOURCES, of 'tekening' (afgelezen uit het binnenwerk)
 *   guess   wat hieraan een gok is; ontbreekt als er niets gegokt is
 *   acts    groepjes handelingen. Binnen een groepje mag je zelf de volgorde kiezen:
 *     do      wat je doet, zie DOES
 *     items   waarop: de naam van een onderdeel uit `loose` (hier src/loose-s26.js), een schroefje ('screw-5' is nummer 5
 *             in de lijst `screws`, vanaf 0), 'power', of onderdeel@plek zoals 'back@links'
 *     text    wat er op de kaart staat, hooguit 90 tekens
 *     tool    naam uit TOOLS; ontbreekt als je het met je vingers doet
 *     back    de groepjes om het terug te doen; ontbreekt bij wat je niet terug hoeft te doen
 *
 * Een nieuw toestel: zet er een lijst bij onder zijn eigen id. test/repair-steps.test.js kijkt hem na.
 */
export const TOOLS = ['zuignap', 'schroevendraaier', 'spudger', 'pincet', 'lijmverwarmer', 'warmtemeter', 'plectrum', 'lijmrol'];

/**
 * knop: ingedrukt houden. warm: verwarmen tot de meter goed aangeeft. zuig: zuignap opzetten. trek: omhoog trekken.
 * snij, veeg, plak: langs een rand schuiven. til: van de telefoon op de mat slepen. draai: ingedrukt houden tot het los is, dan weghalen.
 * wip: omhoog wippen. lipje: omhoog trekken. leg: terug op de telefoon slepen. vast: in zijn gaatje zetten en vastdraaien. klik, druk: ingedrukt houden.
 */
export const DOES = ['knop', 'warm', 'zuig', 'trek', 'snij', 'veeg', 'plak', 'til', 'draai', 'wip', 'lipje', 'leg', 'vast', 'klik', 'druk'];

/** Warm genoeg is de lijm tussen deze twee (graden Celsius); daaronder plakt het plectrum vast. */
export const GLUE = { min: 75, max: 95, stick: 55 };

const SIDES = ['onder', 'rechts', 'boven', 'links'];
const sides = (part) => SIDES.map((q) => `${part}@${q}`);
const screws = (...n) => n.map((i) => `screw-${i}`);
const act = (does, items, text, tool, back) => ({ do: does, items: [items].flat(), text, ...(tool && { tool }), ...(back && { back }) });
/** Schroefjes eruit; terug draai je ze er weer in. */
const undo = (n, text, again) => act('draai', screws(...n), text, 'schroevendraaier', [act('vast', screws(...n), again, 'schroevendraaier')]);
/** Een onderdeel eruit tillen; terug leg je het er weer in. */
const lift = (part, text, again, tool, back = []) => act('til', part, text, tool, [act('leg', part, again, tool), ...back]);
/** Een stekker loswippen; terug druk je hem vast tot hij klikt. */
const pry = (item, text, again) => act('wip', item, text, 'spudger', [act('klik', item, again)]);

export const SOURCES = {
  // Galaxy S26 Ultra, Samsungs eigen reparatiehandleiding (maart 2026). De bestandsnaam zegt S942, maar er staat SM-S948 in: het is de Ultra
  s26ultra: 'https://2repair.parts/uploads/SM_S942_X_Repair_Guide_EU_Eng_Rev_1_0_260306_7ba26711aa.pdf',
  // Galaxy S25, het model ervoor: van achterkant tot en met batterij
  s25: 'https://www.ifixit.com/Guide/-/206387',
  // Galaxy S26: samenvatting van een video waarin hij opengaat (treklipjes aan de batterij, luidspreker met schroeven)
  s26video: 'https://marvelof.com/gadgets/samsung-galaxy-s26-teardown-easy-to-repair-improved-cooling-inside',
  // Galaxy S21 Ultra, van Samsung zelf: eerst de stekkers los, dan de schroeven, dan de laadprint met een pincet eruit
  s21: 'https://www.samsung.com/uk/support/mobile-devices/how-to-self-repair-your-charging-port/',
};

export const REPAIR = {
  /*
   * Negen schroefjes zitten in het gewone beeld (0 tot en met 6, 17 en 18). De andere twaalf zie je alleen in de reparatiemodus,
   * omdat de oplader en een deel van de luidsprekerkap in het gewone beeld al weg zijn. Gaatjes 9, 10 en 11 blijven leeg:
   * onbekend waarvoor ze zijn.
   */
  s26: [
    { id: 'achterkant', title: 'Achterkant eraf', source: ['s26ultra', 's25'], guess: 'De temperatuur: 75 tot 95 graden is wat reparatiegidsen ongeveer aanhouden, niet iets van Samsung zelf.', acts: [
      act('knop', 'power', 'Zet eerst de telefoon uit: houd de aan-uitknop ingedrukt.', null, [act('knop', 'power', 'Zet de telefoon weer aan: houd de aan-uitknop ingedrukt.')]),
      act('warm', 'back', 'Verwarm de achterkant en meet met de warmtemeter. Goed is 75 tot 95 °C.', 'lijmverwarmer'),
      act('zuig', 'back', 'Zet de zuignap onder op de achterkant.', 'zuignap'),
      act('trek', 'back', 'Trek de zuignap omhoog tot er een kier is.'),
      act('snij', sides('back'), 'Schuif het plectrum langs alle vier de randen door de lijm.', 'plectrum'),
      act('til', 'back', 'Til de achterkant eraf en leg hem op de mat.', null, [
        act('veeg', sides('back'), 'Haal met het pincet de oude lijm van alle vier de randen.', 'pincet'),
        act('plak', sides('back'), 'Plak nieuwe lijm langs alle vier de randen.', 'lijmrol'),
        act('leg', 'back', 'Leg de achterkant er weer op.'),
        act('druk', ['back@boven', 'back@onder'], 'Druk de achterkant boven en onder goed aan.'),
      ]),
    ] },
    { id: 'oplader', title: 'Draadloze oplader eraf', source: ['s26ultra', 's25', 'tekening'], guess: 'Welke schroefjes erbij horen. Bij de S25 zijn het er zes; bij de S26 zijn de gaatjes gekozen die op dezelfde plek zitten.', acts: [
      pry('coil@stekker', 'Wip de stekker van de oplader los.', 'Druk de stekker van de oplader vast tot hij klikt.'),
      undo([7, 8, 12, 13, 14, 15], 'Draai de zes schroefjes los en leg ze op de mat.', 'Draai de zes schroefjes van de oplader er weer in.'),
      lift('coil', 'Til de oplader eruit.', 'Leg de oplader terug.'),
    ] },
    { id: 'luidspreker', title: 'Luidspreker eruit', source: ['s26ultra', 's25', 's26video', 'tekening'], guess: 'Het aantal schroefjes en hun plek. Bij de S26 Ultra komen de oplader en de luidspreker in één keer mee.', acts: [
      undo([16, 19, 20, 21, 22, 23], 'Draai de schroefjes onderin los en leg ze op de mat.', 'Draai de schroefjes van de luidspreker er weer in.'),
      lift('speaker', 'Til de luidspreker eruit.', 'Zet de luidspreker terug.'),
    ] },
    { id: 'stroom', title: 'Batterij loskoppelen', source: ['s26ultra', 's25', 'tekening'], guess: 'Dat het oranje kabeltje rechtsboven de batterij de batterijkabel is.', acts: [
      pry('plug', 'Wip de stekker van de batterij los, zodat er geen stroom meer is.', 'Druk de stekker van de batterij vast tot hij klikt.'),
    ] },
    { id: 'bovenkap', title: 'Bovenkap eraf', source: ['s26ultra', 'tekening'], guess: 'Dat deze vijf schroefjes de kap vasthouden, en dat de flitser met de kap meekomt.', acts: [
      undo([0, 1, 2, 3, 4], 'Draai de vijf schroefjes boven los en leg ze op de mat.', 'Draai de vijf schroefjes van de kap er weer in.'),
      lift('cap', 'Til de kap met de oorspeaker eraf.', 'Zet de kap terug.'),
    ] },
    { id: 'kabels', title: 'Kabels losmaken', source: ['s26ultra', 's25'], acts: [
      pry(['cables@boven', 'cables@onder'], 'Wip de stekkers van de kabels boven en onder los.', 'Druk de stekkers van de kabels boven en onder vast.'),
      lift('cables', 'Haal de drie kabels weg.', 'Leg de drie kabels terug.'),
    ] },
    { id: 'batterij', title: 'Batterij eruit', source: ['s26ultra', 's25', 's26video'], acts: [
      act('lipje', ['battery@links', 'battery@rechts'], 'Trek de twee lipjes omhoog tot de lijm loslaat.'),
      lift('battery', 'Til de batterij eruit, zonder hem te buigen.', 'Leg de batterij terug.', null, [act('druk', 'battery', 'Druk de batterij vast op zijn lijm.')]),
    ] },
    { id: 'printplaat', title: 'Printplaat eruit', source: ['s26ultra', 'tekening'], guess: 'Dat deze twee schroefjes, bij de camera’s, voor de printplaat los moeten.', acts: [
      undo([5, 6], 'Draai de laatste twee schroefjes bovenin los.', 'Draai de twee schroefjes van de printplaat er weer in.'),
      lift('board', 'Til de printplaat eruit.', 'Leg de printplaat terug.'),
    ] },
    { id: 'camera', title: 'Camera’s eruit', source: ['s26ultra', 'tekening'], guess: 'Bij de S26 Ultra komen de camera’s met de printplaat mee en gaan ze er daarna af. Of dat bij de S26 ook zo is, is niet nagekeken.', acts: [
      pry('cameras@stekker', 'Wip de stekkers van de camera’s los.', 'Druk de stekkers van de camera’s vast.'),
      lift('cameras', 'Haal de drie camera’s er met het pincet uit.', 'Zet de camera’s terug met het pincet.', 'pincet'),
    ] },
    { id: 'laadprint', title: 'Laadprint eruit', source: ['s26ultra', 's21', 'tekening'], guess: 'Dat de metalen lipjes aan de zijkant met de print meekomen.', acts: [
      undo([17, 18], 'Draai de twee schroefjes van de laadprint los.', 'Draai de twee schroefjes van de laadprint er weer in.'),
      lift('sub', 'Til de print met de usb-poort eruit.', 'Leg de laadprint terug.'),
    ] },
    { id: 'trilmotor', title: 'Trilmotor eruit', source: ['s26ultra', 'tekening'], guess: 'De plek in de volgorde. De handleiding noemt alleen het gereedschap.', acts: [
      lift('motor', 'Wip de trilmotor eruit met het pincet en leg hem op de mat.', 'Zet de trilmotor terug met het pincet.', 'pincet'),
    ] },
  ],
};
