/*
 * De openingsanimatie, elke keer dat je Graadje opent: het logo valt op zijn plek, je telefoon draait
 * de mat op, gaat open, en de graden en knoppen komen erbij. Samen nog geen drie seconden; tikken slaat over.
 * Het logo zelf staat in index.html en beweegt met css, zodat het meteen te zien is.
 */
import { mover, land, TURN } from './intro.js';

/**
 *  view()    de weergave die de gebruiker had gekozen
 *  hide(on)  houdt de graden op de telefoon weg, of laat ze zien
 */
export function makeOpening({ stage, calm, view, hide }) {
  const body = document.body, root = document.getElementById('opening'), last = root.querySelector('i:last-child'), { move, pause, stop } = mover(calm);
  let on = false, after = null, home = 0, first = true;
  const landed = new Promise((ready) => last.addEventListener('animationend', ready, { once: true })); // het logo staat er

  function finish() { // alles op zijn plek, waar we ook waren
    stop(); on = false; first = false;
    if (stage) {
      if (stage.rise) { stage.rise = 0; stage.to.yaw = stage.now.yaw = home; stage.aim(); }
      stage.setView(view(), true);
    }
    body.classList.remove('opening', 'arriving', 'popping', 'quick'); root.classList.remove('away'); hide(false); stage?.wake(400);
    const then = after; after = null; then?.();
  }

  async function run(logoOnly) {
    // Bij de eerste keer liep het logo al terwijl de telefoon werd gebouwd; daarna begint het hier opnieuw
    await Promise.race(first ? [landed, pause(1050)] : [pause(940)]);
    await pause(60); root.classList.add('away');
    if (logoOnly || !stage) { await pause(360); finish(); return; }
    const show = view(); let open = false, told = false;
    const tell = () => { told = true; body.classList.add('popping'); hide(false); stage.wake(1100); };
    await move(1000, (k) => {
      stage.rise = 1 - land(k); stage.to.yaw = home - TURN * (1 - land(k)); stage.aim(); stage.kick();
      if (k > 0.82 && !told) tell();
      if (k < 0.62 || open) return;
      open = true; body.classList.remove('opening'); body.classList.add('arriving', 'quick'); // hij ligt er bijna: maak hem open en haal de knoppen erbij
      if (show !== 'outside') stage.setView(show);
      if (show === 'heat') stage.cool();
    });
    if (show === 'outside' && stage.lit) stage.setLights(true); // een Nothing Phone groet met zijn lichten
    await pause(720);
    on = false; first = false; body.classList.remove('arriving', 'popping', 'quick'); root.classList.remove('away');
  }

  root.addEventListener('click', () => skip());
  addEventListener('keydown', (e) => { if (on && !e.ctrlKey && !e.metaKey && skip()) e.preventDefault(); });
  function skip() { if (!on) return false; finish(); return true; }

  return {
    get on() { return on; },
    /** Maakt de opening meteen af. Geeft true als er iets over te slaan was. */
    skip,
    /** logoOnly: alleen het logo, en daarna `then` (de intro voor wie Graadje nog niet kent). */
    play({ logoOnly = false, then = null } = {}) {
      if (on) return;
      stop(); after = then;
      if (stage) {
        const front = view() === 'inside' && stage.phone.side < 0; // een iPhone Pro gaat aan de voorkant open
        if (first) home = stage.to.yaw + (front && !stage.facingParts() ? Math.PI : 0); else home = stage.to.yaw;
        stage.setView('outside', true);
      }
      if (calm) { finish(); return; }
      on = true; hide(true); root.classList.remove('away'); body.classList.remove('arriving', 'popping'); body.classList.add('opening');
      if (stage) { stage.rise = 1; stage.to.yaw = stage.now.yaw = home - TURN; stage.aim(); stage.kick(); }
      run(logoOnly);
    },
  };
}
