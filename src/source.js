/*
 * Waar komen de metingen vandaan? In de Android-app van de telefoon zelf (via
 * window.GraadjeNative), in een browser van herkenbare voorbeeldsituaties.
 */
import { t } from './taal.js';
import { tipOf, numberOf, TRACKS } from './info.js';
import { readParts, fmt } from './heat.js';

const parse = (text, fallback) => { try { return JSON.parse(text) ?? fallback; } catch { return fallback; } };

export function nativeSource(bridge) {
  return {
    live: true,
    device: () => parse(bridge.device(), {}),
    sample: () => parse(bridge.sample(), null),
    /** [[seconden, waarde], ...] van iets uit TRACKS */
    history: (id) => parse(bridge.history(id), []),
    copy: (text) => { bridge.copy(text); return Promise.resolve(); },
    /** { alert, limit, min, max, live, track: [...], allowed, canPin, widgets: [{ id, wide, items }] } */
    settings: () => ({ alert: false, limit: 42, min: 30, max: 55, live: false, track: ['battery'], allowed: true, canPin: true, widgets: [], ...parse(bridge.settings?.() ?? '{}', {}) }),
    save: (patch) => bridge.save?.(JSON.stringify(patch)),
    /** { auto, current, latest, ready, notes, at, state: '' | 'bezig' | 'goed' | 'fout', install: '' | 'toestemming' | 'laden' | 'wacht' | 'fout' | 'gestopt', percent, samsung } staat in settings().update */
    checkUpdate: () => bridge.checkUpdate?.(),
    installUpdate: () => bridge.installUpdate?.(),
    openUpdate: () => bridge.openUpdate?.(),
    askNotifications: () => bridge.askNotifications?.(),
    testAlert: () => bridge.testAlert?.(),
    /** Staat de telefoon op stil of trillen? */
    silent: () => !!bridge.silent?.(),
    /** De achtergrond is gekozen: Android past de kleur bij het opstarten en de tekens in zijn balken aan. */
    ground: ({ color, dark }) => bridge.ground?.(color, !!dark),
    pin: (wide, items) => { bridge.pin?.(wide, items.join()); },
    setWidget: (id, items) => bridge.setWidget?.(id, items.join()),
  };
}

export const SCENES = [
  { id: 'rest', name: t('In rust', 'Idle'), battery: { temp: 28.6, level: 78, charging: false }, load: 0.12, brightness: 0.35, headroom: 0.42, thermalStatus: 0 },
  { id: 'game', name: t('Gamen', 'Gaming'), battery: { temp: 39.4, level: 54, charging: false }, load: 0.94, brightness: 0.9, headroom: 0.96, thermalStatus: 1 },
  { id: 'charge', name: t('Snelladen', 'Fast charging'), battery: { temp: 37.2, level: 41, charging: true, current: 5200, volt: 4.2 }, load: 0.22, brightness: 0.3, headroom: 0.66, thermalStatus: 0 },
  { id: 'sun', name: t('In de zon', 'In the sun'), battery: { temp: 45.3, level: 66, charging: false }, load: 0.6, brightness: 1, headroom: 1.12, thermalStatus: 3 },
];

/** Bootst in de browser een Android-melding na. */
function toast(title, text) {
  document.querySelector('.toast')?.remove();
  const box = document.createElement('div'); box.className = 'toast'; box.setAttribute('role', 'status'); box.popover = 'manual';
  box.innerHTML = '<i></i><div><small>Graadje</small><b></b><p></p></div>'; box.querySelector('b').textContent = title; box.querySelector('p').textContent = text;
  document.body.append(box); box.showPopover?.(); box.onclick = () => box.remove(); setTimeout(() => box.remove(), 7000);
}

export function demoSource() {
  let scene = SCENES[0], hot = false;
  const KEY = 'graadje-instellingen', S = { alert: false, limit: 42, live: false, track: ['battery'] };
  try { Object.assign(S, parse(localStorage.getItem(KEY), {})); } catch { /* geen opslag */ }
  S.track = TRACKS.map((x) => x.id).filter((x) => S.track.includes(x));
  const title = (s) => `${t('Je batterij is', 'Your battery is')} ${fmt(s.battery.temp)}°`;
  const hist = [], tracks = {};
  const now = Date.now() / 1000;
  // Een gewone week: 's nachts koel aan de lader, overdag pieken
  for (let t = now - 7 * 86400; t <= now; t += t > now - 3600 ? 60 : 900) {
    const d = new Date(t * 1000), h = d.getHours() + d.getMinutes() / 60, day = d.getDate();
    const bump = (at, width, size) => size * Math.exp(-((h - at) ** 2) / width);
    const noise = Math.sin(t / 1700) * 0.5 + Math.sin(t / 610 + day) * 0.35;
    hist.push([Math.round(t), 26.4 + bump(8.3, 0.7, 4.5) + bump(13, 2.5, 3) + bump(20.4, 2.2, 7 + (day % 3) * 2.4) + bump(23.4, 0.5, 5) + noise]);
  }
  return {
    live: false,
    device: () => ({}),
    set scene(id) { scene = SCENES.find((x) => x.id === id) || scene; },
    get scene() { return scene.id; },
    sample() {
      const t = Date.now() / 1000;
      const now = { ...scene, battery: { ...scene.battery, temp: scene.battery.temp + Math.sin(t / 7) * 0.15 }, load: Math.min(1, Math.max(0.03, scene.load + Math.sin(t / 3) * 0.05)) };
      if (S.alert && !hot && now.battery.temp >= S.limit) toast(title(now), tipOf(now));
      hot = S.alert && now.battery.temp >= S.limit - (hot ? 2 : 0);
      return now;
    },
    history(id) {
      if (id === 'battery') return hist;
      // De andere onderdelen volgen de batterij, zoals de app ze ook schat; 's avonds aan de lader
      return tracks[id] ??= hist.map(([t, temp]) => {
        const d = new Date(t * 1000), h = d.getHours() + d.getMinutes() / 60, charging = h >= 23 || h < 1.2;
        const s = { battery: { temp, charging, level: Math.round(h < 1.2 ? 60 + h * 33 : h >= 23 ? 28 + (h - 23) * 32 : 100 - (h - 1.2) * 3.3), current: 4300 - (h < 1.2 ? h + 1 : h - 23) * 1500, volt: 4.2 }, load: Math.min(1, Math.max(0.05, (temp - 26) / 13)), brightness: 0.5 };
        return [t, numberOf(id, readParts(s), s)];
      });
    },
    copy: (text) => navigator.clipboard.writeText(text),
    settings: () => ({ ...S, min: 30, max: 55, allowed: true, canPin: true, widgets: [] }),
    save(patch) { Object.assign(S, patch); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* geen opslag */ } },
    checkUpdate: () => t('Dit werkt alleen in de Android-app. De browser laat altijd de nieuwste versie zien.', 'This only works in the Android app. The browser always shows the latest version.'),
    ground() {},
    silent: () => false,
    askNotifications() {},
    testAlert() { const now = this.sample(); toast(title(now), tipOf(now)); },
    pin: () => t('In de Android-app zet deze knop de widget op je startscherm. In de browser kan dat niet.', 'In the Android app, this button puts the widget on your home screen. A browser can’t do that.'),
    setWidget() {},
  };
}
