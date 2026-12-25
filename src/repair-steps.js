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
      source: ['s25', 's21'] },
    { id: 'oplader', title: 'Draadloze oplader eraf', text: 'Klik de stekker los, draai zes schroefjes eruit en til de oplader op.', tool: 'schroevendraaier', parts: ['coil'], holes: [7, 8, 9, 13, 14, 15], drawn: false,
      source: ['s25', 'tekening'], guess: 'Welke schroefjes erbij horen. Bij de S25 zijn het er zes, en bovenin zijn precies zes lege gaatjes getekend.' },
    { id: 'luidspreker', title: 'Luidspreker eruit', text: 'Draai de schroefjes onderin los en til de luidspreker eruit.', tool: 'schroevendraaier', parts: ['speaker'], holes: [16, 19, 20, 21, 22, 23],
      source: ['s25', 's26video', 'tekening'], guess: 'Het aantal en de plek: de S25 heeft er zeven, in de tekening van de S26 zijn zes gaatjes te vinden.' },
    { id: 'stroom', title: 'Batterij loskoppelen', text: 'Wip de stekker van de batterij los, zodat er geen stroom meer is.', tool: 'spudger', parts: ['curl'],
      source: ['s25', 'tekening'], guess: 'Dat het oranje kabeltje rechtsboven de batterij de batterijkabel is.' },
    { id: 'kabels', title: 'Kabels losmaken', text: 'Wip de stekkers boven en onder los en haal de drie kabels weg.', tool: 'spudger', parts: ['cables'],
      source: ['s25', 'tekening'], guess: 'Dat de schermkabel er los uit kan, zoals bij de S25.' },
    { id: 'batterij', title: 'Batterij eruit', text: 'Trek aan de lipjes tot de lijm loslaat en til de batterij eruit.', tool: 'pincet', parts: ['battery'],
      source: ['s25', 's26video'], guess: 'Het pincet: in het echt trek je de lipjes met je vingers los.' },
    { id: 'trilmotor', title: 'Trilmotor eruit', text: 'Wip de trilmotor onderin voorzichtig los.', tool: 'spudger', parts: ['motor'],
      source: ['tekening'], guess: 'De hele stap: plek in de volgorde, gereedschap en dat hij vastgelijmd zit.' },
    { id: 'laadprint', title: 'Laadprint eruit', text: 'Draai twee schroefjes los en til de print met de usb-poort eruit.', tool: 'schroevendraaier', parts: ['sub', 'usb', 'usbSide', 'earTop', 'earLow', 'screw-17', 'screw-18'],
      source: ['s21', 'tekening'], guess: 'Dat de metalen lipjes aan de zijkant met de print meekomen.' },
    { id: 'bovenkap', title: 'Bovenkap eraf', text: 'Draai vijf schroefjes los en til de zwarte kap naast de camera’s eraf.', tool: 'schroevendraaier', parts: ['plastic', 'plate', 'flash', 'screw-0', 'screw-1', 'screw-2', 'screw-3', 'screw-4'],
      source: ['tekening'], guess: 'De plek in de volgorde, en dat de oorspeaker en de flitser met de kap meekomen.' },
    { id: 'camera', title: 'Camera’s eruit', text: 'Draai twee schroefjes los en til de drie camera’s eruit.', tool: 'schroevendraaier', parts: ['bridge', 'holder', 'post', 'wide', 'main', 'tele', 'screw-5', 'screw-6'],
      source: ['tekening'], guess: 'De hele stap: dat de camera’s vóór de printplaat eruit gaan en dat deze schroefjes ze vasthouden.' },
    { id: 'printplaat', title: 'Printplaat eruit', text: 'Pak de printplaat aan de rand vast en til hem eruit.', tool: 'pincet', parts: ['board', 'canA', 'canB', 'tab', 'tabOrange'],
      source: ['tekening'], guess: 'De hele stap: gereedschap, en dat er dan geen schroefje meer in zit.' },
  ],
};
