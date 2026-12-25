/*
 * De stappen van de reparatiemodus: in welke volgorde een toestel op het scherm uit elkaar gaat.
 * Terugzetten gaat in omgekeerde volgorde. Dit is geen handleiding voor een echte reparatie.
 *
 * Per toestel (het id uit src/phones.js) een lijst stappen:
 *   id      korte naam van de stap
 *   title   hooguit 28 tekens
 *   text    één zin, hooguit 90 tekens
 *   tool    naam uit TOOLS
 *   parts   onderdelen die loskomen. 'speaker', 'cables', 'battery' en 'screw-0' enzovoort zijn de losse onderdelen;
 *           de andere namen komen uit `S` in het binnenwerk (hier src/inside-s26.js) en zijn nog niet los te maken.
 *           'screw-5' is nummer 5 in de lijst `screws` van het binnenwerk, vanaf 0
 *   holes   lege gaatjes waar in het echt een schroefje van dit onderdeel zat: nummers in `screws`, vanaf 0
 *   drawn   false als het onderdeel niet in het binnenwerk getekend is
 *   source  waar de stap vandaan komt: namen uit SOURCES, of 'tekening' (afgelezen uit het binnenwerk)
 *   guess   wat hieraan een gok is; ontbreekt als er niets gegokt is
 *
 * Een nieuw toestel: zet er een lijst bij onder zijn eigen id. test/repair-steps.test.js kijkt hem na.
 */
export const TOOLS = ['zuignap', 'schroevendraaier', 'spudger', 'pincet'];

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
   * Negen schroefjes zijn echt getekend (0 tot en met 6, 17 en 18). De andere zijn lege gaatjes, omdat de oplader
   * en een deel van de luidsprekerkap in de tekening al weg zijn. Gaatjes 10, 11 en 12 (rechts naast de printplaat)
   * horen bij geen enkele stap: onbekend waarvoor ze zijn.
   */
  s26: [
    { id: 'achterkant', title: 'Achterkant eraf', text: 'Maak de lijm warm en trek de glazen achterkant los.', tool: 'zuignap', parts: ['back'], drawn: false,
      source: ['s26ultra', 's25'] },
    { id: 'oplader', title: 'Draadloze oplader eraf', text: 'Klik de stekker los, draai zes schroefjes eruit en til de oplader op.', tool: 'schroevendraaier', parts: ['coil'], holes: [7, 8, 9, 13, 14, 15], drawn: false,
      source: ['s26ultra', 's25', 'tekening'], guess: 'Welke schroefjes erbij horen. Bij de S25 zijn het er zes, en bovenin zijn precies zes lege gaatjes getekend.' },
    { id: 'luidspreker', title: 'Luidspreker eruit', text: 'Draai de schroefjes onderin los en til de luidspreker eruit.', tool: 'schroevendraaier', parts: ['speaker'], holes: [16, 19, 20, 21, 22, 23],
      source: ['s26ultra', 's25', 's26video', 'tekening'], guess: 'Het aantal schroefjes en hun plek. Bij de S26 Ultra komen de oplader en de luidspreker in één keer mee.' },
    { id: 'stroom', title: 'Batterij loskoppelen', text: 'Wip de stekker van de batterij los, zodat er geen stroom meer is.', tool: 'spudger', parts: ['curl'],
      source: ['s26ultra', 's25', 'tekening'], guess: 'Dat het oranje kabeltje rechtsboven de batterij de batterijkabel is.' },
    { id: 'bovenkap', title: 'Bovenkap eraf', text: 'Draai vijf schroefjes los en til de kap met de oorspeaker eraf.', tool: 'schroevendraaier', parts: ['plastic', 'plate', 'flash', 'screw-0', 'screw-1', 'screw-2', 'screw-3', 'screw-4'],
      source: ['s26ultra', 'tekening'], guess: 'Dat deze vijf schroefjes de kap vasthouden, en dat de flitser met de kap meekomt.' },
    { id: 'kabels', title: 'Kabels losmaken', text: 'Wip de stekkers boven en onder los en haal de drie kabels weg.', tool: 'spudger', parts: ['cables'],
      source: ['s26ultra', 's25'] },
    { id: 'batterij', title: 'Batterij eruit', text: 'Trek aan de lipjes tot de lijm loslaat en til de batterij eruit.', tool: 'pincet', parts: ['battery'],
      source: ['s26ultra', 's25', 's26video'], guess: 'Het pincet: in het echt doe je dit met je vingers.' },
    { id: 'printplaat', title: 'Printplaat eruit', text: 'Draai de laatste twee schroefjes bovenin los en til de printplaat eruit.', tool: 'schroevendraaier', parts: ['board', 'canA', 'canB', 'tab', 'tabOrange', 'screw-5', 'screw-6'],
      source: ['s26ultra', 'tekening'], guess: 'Dat deze twee schroefjes, bij de camera’s, voor de printplaat los moeten.' },
    { id: 'camera', title: 'Camera’s eruit', text: 'Maak de stekkers los en haal de drie camera’s eruit.', tool: 'pincet', parts: ['bridge', 'holder', 'post', 'wide', 'main', 'tele'],
      source: ['s26ultra', 'tekening'], guess: 'Bij de S26 Ultra komen de camera’s met de printplaat mee en gaan ze er daarna af. Of dat bij de S26 ook zo is, is niet nagekeken.' },
    { id: 'laadprint', title: 'Laadprint eruit', text: 'Draai twee schroefjes los en til de print met de usb-poort eruit.', tool: 'schroevendraaier', parts: ['sub', 'usb', 'usbSide', 'earTop', 'earLow', 'screw-17', 'screw-18'],
      source: ['s26ultra', 's21', 'tekening'], guess: 'Dat de metalen lipjes aan de zijkant met de print meekomen.' },
    { id: 'trilmotor', title: 'Trilmotor eruit', text: 'Wip de trilmotor onderin los met een pincet met ronde punten.', tool: 'pincet', parts: ['motor'],
      source: ['s26ultra', 'tekening'], guess: 'De plek in de volgorde. De handleiding noemt alleen het gereedschap.' },
  ],
};
