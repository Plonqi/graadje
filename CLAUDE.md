# Graadje: overdracht voor een nieuwe sessie

Lees dit eerst. De app is af; er komen alleen nog updates. Praat Nederlands met de gebruiker: kort, in gewone woorden, zonder vaktaal.

## Stand van zaken

- Online: de versie in `uitgave/versie.json` (25 december 2026: 2.7, code 24). Er staat niets half af.
- 61 modellen, sinds 2.7 allemaal precies nagemaakt, buiten en binnen; waarvan staat in de tabel in `README.md` en in `src/how.js`. Alleen `standaard` (een toestel dat de app niet kent) is bij benadering.
- Wat nog een inschatting is: waar chips onder een afschermkap zitten, en de schermachtergrond van sommige kleuren (zie bovenin `src/wall-pixel9.js` en `src/wall-other.js`).
- Zes achtergronden, te kiezen bij Instellingen: de blauwe mat (standaard), eikenhout, marmer, snijmat, leisteen en leer. Het gereedschap (pincet, spudger, schroefjes) ligt alleen op de blauwe mat; pincet en spudger kun je oppakken (`src/tools.js`, controle: `tools/controle/gereedschap.cjs`). De oude metalen spatel staat nog in `src/mat/staal.webp`, ongebruikt.
- Bewust niet gemaakt: Galaxy Z TriFold (twee scharnieren, dus een ander uitklapsysteem, en geen reparatiehandleiding gevonden) en oudere Z-modellen (Fold6, Flip6 en ouder). Aan de gebruiker aangeboden, nog niet gevraagd.
- Alles is getest op de computer, nooit op een echte telefoon. Zeg dat er eerlijk bij.

## Zo werkt een update

De gebruiker zegt wat er anders moet. Jij maakt en test het, en een push naar `main` met een nieuwe `uitgave/` staat meteen bij iedereen online. Dat is zo afgesproken; geen pull requests. Wil de gebruiker eerst kijken, dan zegt die dat. Tussentijds werk mag op `main` zolang je `uitgave/` niet aanraakt: de app kijkt alleen daar.

1. `npm install`, en maak de wijziging in `src/` of `web/`.
2. Nieuw toestel of andere buitenkant? `node tools/thumbs.mjs $PWD/web/thumbs id1,id2`.
3. `uitgave/versie.json`: `versie`, `code` (+1) en `nieuw` (samen hooguit 400 tekens). Zelfde nummer: `npm version X.Y.0 --no-git-tag-version`.
4. `npm run build`, dan `bash tools/bouw/app.sh` en `ANDROID_HOME=~/android-sdk bash tools/uitgave.sh`.
5. `npm test` (faalt met opzet zolang de APK niet bij `versie.json` past), `bash tools/controle/alles.sh 1`, `2`, `3` en `4`, en `bash tools/controle/vergelijk.sh origin/main '{"view":"inside"}' 1` en `2`, ook met `outside` en `heat`: bestaande toestellen mogen niet veranderen.
6. Commit, push naar `main`, en controleer daarna wat er echt online staat: haal de drie bestanden op van `https://raw.githubusercontent.com/Plonqi/graadje/main/uitgave/` en draai `sha256sum -c controle.txt`.
7. Werk de tabel en de bestandslijst in `README.md` bij, en dit bestand. Stuur de gebruiker een plaatje en een kort verslag.

Een release maken op GitHub mag een Claude-sessie niet (403). Hoeft ook niet: vanaf 1.7 leest de app `uitgave/`.

## De sleutel

De APK moet ondertekend zijn met de sleutel met SHA-256 `feb9ed7b9dddf4560f6da11f8b640ba5e6882bbc382aaeadcf2edbd279dd6c44`. Met een andere sleutel kan niemand meer bijwerken zonder de app eerst te verwijderen. `tools/uitgave.sh` weigert een verkeerde.

- Hij staat **niet** in deze repository en mag er ook nooit in, want die is openbaar.
- De gebruiker heeft hem als bestand `debug.keystore` gekregen. Staat hij niet in `~/.android/debug.keystore`, vraag de gebruiker dan dat bestand bij het gesprek te voegen en zet het daar neer. Doe dat vóór het bouwen: Gradle maakt anders stil een nieuwe.

## Afspraken

- De repository is openbaar. Geen namen, e-mailadressen of andere persoonlijke gegevens in de app, links, commits of README.
- Zet er geen foto's van fabrikanten, handleidingen, losse APK's of sleutels in. Productfoto's en handleidingen zijn alleen om van te meten; alles in de app is zelf getekend. Geen merknamen op de reparatiemat en geen foto's van mensen op de schermen.
- Geblokkeerde sites niet omzeilen. De cloudomgeving "Knorrie en Graadje" laat al door: dl.google.com, Samsung, Apple, iFixit, GSMArena, Wikimedia, 163.com, news.qq.com, nothing.wiki, spare-parts.mi.com en service.oneplus.com. ManualsLib en reverse-costing.com vragen om een controle of je een mens bent: niet omheen werken.
- Smaak van de gebruiker: wit met vloeibaar glas, de blauwe reparatiemat als achtergrond die er echt uitziet, telefoons precies als in het echt, temperaturen op de plek van het onderdeel, geen vaste melding in de meldingenbalk, instellingen openen op het scherm van de telefoon in beeld.

## Hoe het in elkaar zit

Android-schil in Java met een WebView; de interface staat in `web/`, de bron in `src/`, esbuild maakt `web/app.js` en kopieert alles naar `android/app/src/main/assets/`. `src/heat.js` en `src/info.js` hebben een tweeling in Java (zie README). De bestandslijst staat in `README.md`.

**Achtergronden.** `src/grounds.js` is de lijst, met per achtergrond de kleuren van schaduw en weerschijn. De foto's staan in `src/mat/` en komen uit `tools/mat.py` (blauw) of `tools/tafel.py` (de rest), daarna `tools/mat-web.py`. De blauwe mat zit in `app.js`; de andere worden scripts in `web/mat/` die pas laden als je ze kiest, want van een losse foto mag de app geen kopie maken voor het glas. Kijken of een patroon goed is: `KNIP=60,180,390,560` met schaal 3 en 12 stralen duurt een halve minuut; een definitieve foto (schaal 2.7692 staand, 1.5 liggend, 16 stralen) een paar minuten.

**Maten.** Alles in millimeters, van achteren gezien: x vanaf links, y vanaf boven. `src/phones*.js` bevat per toestel maat, camera's, kleuren, knoppen, poorten en de Android-codes.

**Binnenwerk.** `inside: 'naam'` op het toestel verwijst naar een model dat in `INSIDES` in `src/phone3d.js` staat. Een model is een lijst onderdelen: `[soort, vorm, opties]`. Vorm is `[x0, y0, x1, y1, ronding]` of een lijst punten `[x, y, ronding]`; `z` is de hoogte. Het gereedschap: `inside-s26-kit.js`, daarop `inside-apple-kit.js`, daarop `inside-z-kit.js`. `places` zegt waar de warmte en de labels zitten als `[midden x, midden y, breedte, hoogte]`. De draadloze oplader en afdekplaten laten we weg, anders zie je niets.

- Lagen: `print`, `metal` en `cell` tonen wat `base(k)` tekent; `cap`, `steel`, `flex` en `white` wat `top(k)` tekent. Wat in `top` staat, zie je dus alleen waar zo'n onderdeel ligt. Teken eerst wat onder ligt.
- Alles blijft minstens 2 mm van de rand van het toestel, en er zijn evenveel lenzen (`tubes` met een nummer, plus `prisms`) als camera's. `test/inside.test.js` let daarop.
- **Reparatiemodus** (nu alleen de S26; nog niet online): `loose` op het model, uitleg bovenin `src/loose.js`; voorbeeld in `src/loose-s26.js`. Zet de naam van het losse onderdeel achteraan bij elk stuk: `[vorm, onder, boven, soort, afronding, 'battery']`. De handelingen staan in `src/repair-steps.js`, waar je bent in `src/repair.js`, wat je met vinger en gereedschap doet in `src/work.js`. De gebruiker wil alles zelf doen, zoals in het echt: de app doet nooit een handeling voor je (de knop "Doe dit" is er alleen voor het toetsenbord). Inzoomen en draaien moet ook hier makkelijk zijn (twee vingers, knoppen bovenin, `stage.orbit`), en het gereedschap moet zichtbaar bewegen (`move3d` in `work.js`). Reken op het scherm altijd met `phonePoint`, `toPhone` en `partPoint`: de werkbank kan gedraaid liggen. Controle: `tools/controle/reparatie.cjs` speelt alles uit elkaar en weer in elkaar. Het gewone beeld verandert niet. Bekijken: `'{"view":"inside","loose":["battery"]}'` bij `tools/thumbs.mjs`.
- **De werkbank** is een foto die plat in de 3D-scène ligt, dus hij schuift mee met de camera. De vakken staan in `src/bench.json`; verander je die, reken dan `bank-staand` en `bank-liggend` opnieuw door (bovenin `tools/mat.py`). Een nieuw toestel met andere onderdelen vraagt dus eigen vakken. In de reparatiemodus ligt altijd deze blauwe werkbank eronder, ook als iemand een andere achtergrond koos.
- `tone: true` geeft de tekening de kleur van de rand mee (`k.tone`). Een toestel dat van voren opengaat krijgt `front: true` en `width`; bekijk het met `"yaw":3.14159`.
- `fit()` in `inside-s26-kit.js` past een binnenwerk aan een andere maat aan (S24+). De Pixel 9 en 9 Pro delen hun onderkant (`UNDER9` in `inside-pixel9-pro.js`).

**Buitenkant van de andere merken.** `src/phones-other.js` legt bovenin uit wat `deck`, `art`, `view` en `wrap` doen; de camera's staan in `src/decks.js`, ruggen met een tekening in `src/backs.js`. `high` op een lens is de hoogte van de ring (Samsung); `tall` hoort bij de Galaxy Z, niet door elkaar halen.

**Uitklappen** (`src/fold3d.js`, `fold` op het toestel). `tall: true` is een Flip (scharnier onder), anders een Fold. `fold.open.inside` is het binnenwerk van de tweede helft (`slot: 1`). Bij een Fold is die getekend van voren met het scharnier links (`front: true`), bij een Flip met het scharnier boven. `holds` zijn onderdelen die in de tweede helft zitten: bij een Flip de laadpoort. Een dichte Flip klapt eerst open als je de instellingen opent (`borrowed` in `src/stage.js`).

## Een toestel precies namaken

1. Zoek de productfoto's van de fabrikant en de officiële reparatiehandleiding (Samsung, Apple, Google, Xiaomi, OnePlus en Nothing hebben die, iFixit vaak ook). Die van OnePlus staan achter de keuzelijst op service.oneplus.com/fr/user-manual.
2. Leg een millimeterraster over elke foto met `tools/controle/mm.py` en lees de maten af. Een schuine foto trek je eerst recht met `recht.py` (vier punten aanwijzen) of `leg.py` (legt hem vanzelf op een rechte foto).
3. Teken de buitenkant, de schermachtergrond (`wall-*.js`) en het binnenwerk. Neem een vergelijkbaar bestand als voorbeeld, zoals `src/inside-z-flip7.js`.
4. Render met `node tools/thumbs.mjs map id '{"view":"inside","yaw":0,"pitch":0,"fold":1}' 1700x1750` en leg het met `tools/controle/naast.py` naast de foto. Opties: `color, yaw, pitch, view (outside, inside, heat), fold (0 tot 1), open, sample`.
5. Breid `test/inside.test.js` uit, en zet in `src/how.js` waarvan het is nagetekend.

## Handig om te weten

- Draai niet meer dan ongeveer 14 toestellen per render en 4 renders tegelijk; anders loopt het vast.
- `gh api repos/...` werkt alleen met de naam waaronder de repository aan de sessie hangt; hij is hernoemd en GitHub stuurt oude links door.
- Foto's voor de README staan in `docs/`.
- Het besloten voorbeeld in de browser (artifact `e46cf49e-3f86-4d17-ab8b-d9340b3f8c02`) was op 25 december 2026 niet meer te vinden. Maak alleen een nieuw als de gebruiker erom vraagt.
