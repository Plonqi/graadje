# Graadje: overdracht voor een nieuwe sessie

Lees dit eerst. De app is af; er komen alleen nog updates. Praat Nederlands met de gebruiker: kort, in gewone woorden, zonder vaktaal.

## Stand van zaken

- Online: de versie in `uitgave/versie.json` (27 december 2026: 2.19, code 36).
- 81 modellen, buiten allemaal nagemeten; waarvan het binnenwerk komt staat in de tabel in `README.md` en in `src/how.js`. Bij benadering: `standaard` (een toestel dat de app niet kent) en het binnenwerk van de Nothing Phone (2) en (4b), waar geen bruikbare foto's van te vinden waren.
- Wat nog een inschatting is: waar chips onder een afschermkap zitten, en de schermachtergrond van sommige kleuren (zie bovenin `src/wall-pixel9.js` en `src/wall-other.js`).
- Zes achtergronden, te kiezen bij Instellingen: de blauwe mat (standaard), eikenhout, marmer, snijmat, leisteen en leer. Het gereedschap (pincet, spudger, schroefjes) ligt alleen op de blauwe mat.
- Bewust niet gemaakt: de CMF-telefoons (het zustermerk van Nothing), OnePlus 16 (alleen in China, geen handleiding), Galaxy Z TriFold (twee scharnieren, dus een ander uitklapsysteem, en geen reparatiehandleiding gevonden) en oudere Z-modellen (Fold6, Flip6 en ouder). Aan de gebruiker aangeboden, nog niet gevraagd.
- Alles is getest op de computer, nooit op een echte telefoon. Zeg dat er eerlijk bij.

## Zo werkt een update

De gebruiker zegt wat er anders moet. Jij maakt en test het, en een push naar `main` met een nieuwe `uitgave/` staat meteen bij iedereen online. Dat is zo afgesproken; geen pull requests. Wil de gebruiker eerst kijken, dan zegt die dat. Tussentijds werk mag op `main` zolang je `uitgave/` niet aanraakt: de app kijkt alleen daar.

1. `npm install`, en maak de wijziging in `src/` of `web/`.
2. Nieuw toestel of andere buitenkant? `node tools/thumbs.mjs $PWD/web/thumbs id1,id2`.
3. `uitgave/versie.json`: `versie`, `code` (+1), `nieuw` en `new` (hetzelfde in het Engels; elk samen hooguit 400 tekens). Zelfde nummer: `npm version X.Y.0 --no-git-tag-version`.
4. `npm run build`, dan `bash tools/bouw/app.sh` en `ANDROID_HOME=~/android-sdk bash tools/uitgave.sh`.
5. `npm test` (faalt met opzet zolang de APK niet bij `versie.json` past), `bash tools/controle/alles.sh 1`, `2` en `3`, en `bash tools/controle/vergelijk.sh origin/main '{"view":"inside"}' 1` en `2`, ook met `outside` en `heat`: bestaande toestellen mogen niet veranderen.
6. Commit, push naar `main`, en controleer daarna wat er echt online staat: haal de drie bestanden op van `https://raw.githubusercontent.com/Plonqi/graadje/main/uitgave/` en draai `sha256sum -c controle.txt`.
7. Werk de tabel en de bestandslijst in `README.md` bij, en dit bestand. Stuur de gebruiker een plaatje en een kort verslag.

Een release maken op GitHub mag een Claude-sessie niet (403). Hoeft ook niet: vanaf 1.7 leest de app `uitgave/`.

**Bijwerken in de app** (vanaf 2.8). `Install.java` haalt `uitgave/Graadje.apk` op en geeft hem aan Androids installer. Op Samsung staat er een tip bij om Automatische blokkering even uit te zetten.

## De sleutel

De APK moet ondertekend zijn met de sleutel met SHA-256 `feb9ed7b9dddf4560f6da11f8b640ba5e6882bbc382aaeadcf2edbd279dd6c44`. Met een andere sleutel kan niemand meer bijwerken zonder de app eerst te verwijderen. `tools/uitgave.sh` weigert een verkeerde.

- Hij staat **niet** in deze repository en mag er ook nooit in, want die is openbaar.
- De gebruiker heeft hem als bestand `debug.keystore` gekregen. Staat hij niet in `~/.android/debug.keystore`, vraag de gebruiker dan dat bestand bij het gesprek te voegen en zet het daar neer. Doe dat vóór het bouwen: Gradle maakt anders stil een nieuwe.
- Controleer hem niet apart en begin er niet over: dat wil de gebruiker niet. `tools/uitgave.sh` kijkt er vanzelf naar.

## Afspraken

- De repository is openbaar. Geen namen, e-mailadressen of andere persoonlijke gegevens in de app, links, commits of README.
- Zet er geen foto's van fabrikanten, handleidingen, losse APK's of sleutels in. Productfoto's en handleidingen zijn alleen om van te meten; alles in de app is zelf getekend. Geen merknamen op de reparatiemat en geen foto's van mensen op de schermen.
- Geblokkeerde sites niet omzeilen. De cloudomgeving "Knorrie en Graadje" laat al door: dl.google.com, Samsung, Apple, iFixit, GSMArena, Wikimedia, 163.com, news.qq.com, nothing.wiki, spare-parts.mi.com en service.oneplus.com. ManualsLib en reverse-costing.com vragen om een controle of je een mens bent: niet omheen werken.
- Smaak van de gebruiker: wit met vloeibaar glas, de blauwe reparatiemat als achtergrond die er echt uitziet, telefoons precies als in het echt, temperaturen op de plek van het onderdeel, geen vaste melding in de meldingenbalk, instellingen openen op het scherm van de telefoon in beeld.

## Hoe het in elkaar zit

Android-schil in Java met een WebView; de interface staat in `web/`, de bron in `src/`, esbuild maakt `web/app.js` en kopieert alles naar `android/app/src/main/assets/`. `src/heat.js` en `src/info.js` hebben een tweeling in Java (zie README). De bestandslijst staat in `README.md`.

**Taal** (`src/taal.js`). Nederlands en Engels. Zonder keuze volgt de app de telefoon: Nederlands of anders Engels. Schrijf elke nieuwe tekst als `t('Nederlands', 'English')`, in `index.html` met `data-en`, `data-en-label` of `data-en-hint` ernaast, en in Java met `Lang.english(c)`. De uitleg per toestel staat dubbel: `how.js` en `how-en.js`. De namen van de widgets in de lijst van Android staan in `res/values` (Engels) en `res/values-nl`, en volgen altijd de telefoon. Wisselen laadt de pagina opnieuw. `test/taal.test.js` en `tools/controle/taal.cjs` zoeken naar achtergebleven Nederlands; de andere controles draaien in een Nederlandse browser (`hulp.cjs`).

**Achtergronden.** `src/grounds.js` is de lijst, met per achtergrond de kleuren van schaduw en weerschijn. De foto's staan in `src/mat/` en komen uit `tools/mat.py` (blauw) of `tools/tafel.py` (de rest), daarna `tools/mat-web.py`. De blauwe mat zit in `app.js`; de andere worden scripts in `web/mat/` die pas laden als je ze kiest, want van een losse foto mag de app geen kopie maken voor het glas. Kijken of een patroon goed is: `KNIP=60,180,390,560` met schaal 3 en 12 stralen duurt een halve minuut; een definitieve foto (schaal 2.7692 staand, 1.5 liggend, 16 stralen) een paar minuten.

**Maten.** Alles in millimeters, van achteren gezien: x vanaf links, y vanaf boven. `src/phones*.js` bevat per toestel maat, camera's, kleuren, knoppen, poorten en de Android-codes.

**Binnenwerk.** `inside: 'naam'` op het toestel verwijst naar een model dat in `INSIDES` in `src/phone3d.js` staat. Een model is een lijst onderdelen: `[soort, vorm, opties]`. Vorm is `[x0, y0, x1, y1, ronding]` of een lijst punten `[x, y, ronding]`; `z` is de hoogte. Het gereedschap: `inside-s26-kit.js`, daarop `inside-apple-kit.js`, daarop `inside-z-kit.js`. `places` zegt waar de warmte en de labels zitten als `[midden x, midden y, breedte, hoogte]`. De draadloze oplader en afdekplaten laten we weg, anders zie je niets.

- Lagen: `print`, `metal` en `cell` tonen wat `base(k)` tekent; `cap`, `steel`, `flex` en `white` wat `top(k)` tekent. Wat in `top` staat, zie je dus alleen waar zo'n onderdeel ligt. Teken eerst wat onder ligt.
- Alles blijft minstens 2 mm van de rand van het toestel, en er zijn evenveel lenzen (`tubes` met een nummer, plus `prisms`) als camera's. `test/inside.test.js` let daarop.
- `tone: true` geeft de tekening de kleur van de rand mee (`k.tone`). Een toestel dat van voren opengaat krijgt `front: true` en `width`; bekijk het met `"yaw":3.14159`.
- `fit()` in `inside-s26-kit.js` past een binnenwerk aan een andere maat aan (S24+). De Pixel 9 en 9 Pro delen hun onderkant (`UNDER9` in `inside-pixel9-pro.js`).

**Oppo en de nieuwere OnePlussen** (2.9) hebben eigen gereedschap: `inside-oppo-kit.js`. Alles is daar een lijst `parts`, en wat in `over` staat zie je alleen waar een onderdeel bovenop ligt (net als `top`). De 15R is van één teardown-foto op GSMArena; de rest van de officiële handleidingen. Die van OnePlus én Oppo staan in dezelfde lijst: `https://sow-cms-fr.oneplus.com/oppo-api/officialWebsiteEquipmentUserManual/v1` (`/list` en daarna `/detail`, met `region: 'fr'`).

**Buitenkant van de andere merken.** `src/phones-other.js` legt bovenin uit wat `deck`, `art`, `view` en `wrap` doen; de camera's staan in `src/decks.js`, ruggen met een tekening in `src/backs.js`. `high` op een lens is de hoogte van de ring (Samsung); `tall` hoort bij de Galaxy Z, niet door elkaar halen.

**Buitenkant van OnePlus** (2.19). Camera's in `src/decks-oneplus.js`, ruggen in `src/backs-oneplus.js`. `finish: 'satin'` maakt de rug fluweelmat, zonder glimlaag. Lenzen: `turned` heeft een ring van gedraaid zwart (12, 13, 13R, Nords), de 15 en 15R zijn glad zwart glas (`smooth`); `led` is de flitser uit twee helften. Zwart niet donkerder dan ongeveer `#121213` tekenen: daaronder maakt de kleurbewerking er blauw van. De productfoto's staan op GSMArena (`oneplus_...-pictures-...php`). Van dichtbij kijken: render op 2000x4100 en knip de camera uit.

**Nothing** (2.11). Binnenwerk met `nothing({...})` uit `inside-nothing-kit.js`, boven op dat van Oppo; `parts` die later staan liggen boven. Een telelens met spiegel is een zichtbaar `window` bovenop plus een `prisms` op 1.8, alleen voor de telling. Handleidingen: `https://nothing.wiki/download/phone_3a_repair_guide.pdf`, en zo ook van de andere en de CMF Phone 2 Pro. Rug in `backs-nothing.js`, camera's in `decks-nothing.js`.

**Uit elkaar** (2.15, `src/explode.js`). De knop bij Binnenin; `stage.setApart()` start en stopt, `now.apart` loopt van 0 tot 1. Elk binnenwerk wordt vanzelf in groepen verdeeld op materiaal, grootte en hoogte, dus een nieuw toestel hoeft niets extra's. Klopt er iets niet: een zesde waarde `true` bij een onderdeel in `pieces` laat het in het frame zitten. In de bak en op de printplaten komt een kuil waar iets lag. De onderdelen deinen 7 seconden en vallen dan stil, want blijven tekenen warmt de telefoon op. Bekijken: `"apart":1` met `"yaw":-0.62,"pitch":0.36` (van voren open: `"yaw":2.52`). `uitelkaar.cjs` test het. De site heeft een eigen versie voor alleen de S26 Ultra.

**Geluid** (2.16, `src/sound.js`). Geen opnames: elk geluid wordt uitgerekend uit ruis en uitdovende tonen, met de recepten in `SOUNDS`. `stage.onCue(naam, gegevens)` geeft het seintje op het moment dat iets elkaar echt raakt. Stil bij de opening, als de schakelaar bij Instellingen uit staat (`prefs.sound`), en als de telefoon op stil of trillen staat (`silent()` in Java). Na 2,5 seconde zonder geluid gaat het geluidsdeel slapen. Een vouwtoestel sluit met een magneetklik (`SNAP`; wens van de gebruiker: een echte klik, geen dreun): vanaf `PULL` in `stage.js` valt hij steeds sneller dicht, en het geluid klinkt als hij precies dicht is. `geluid.cjs` test het; beluisteren kan een sessie niet, dus vraag de gebruiker hoe het klinkt.

**Infomenu** (2.18, `src/story.js`, teksten in `src/facts.js`). De i onder de naam: waar het toestel om bekend staat, drie feitjes en waar het staat tussen alle andere in dikte, gewicht en batterij. Een nieuw toestel heeft hier een regel nodig, anders faalt `test/facts.test.js`; `standaard` heeft er geen en krijgt geen knop. Zoek elk feitje na en laat weg wat je niet kunt bevestigen. Schrijf een record met zijn moment erbij, want een nieuw toestel haalt het in. Houd het kort: de gebruiker wil weinig tekst. De batterij is die van de Europese versie. GSMArena blokkeert na een paar pagina's; de fabrikant en Wikipedia lukken wel via WebFetch. De telefoon schuift opzij met `aside` in `main.js`. `weetjes.cjs` test het.

**Lichten** (`src/lights.js`). In een deck: `k.beam(lijn, breedte, {zones, at, meter})` voor een strip, `k.led(punten)` voor een lampje, `k.matrix(...)` voor het ronde schermpje. `at` is wanneer hij in het patroon aan de beurt is, `meter: true` laat hem bij het laden de batterij aangeven. `stage.setLights()` en `setReadout()` sturen ze aan, de knop zit in `main.js`, en `tools/controle/lichten.cjs` klikt alles door.

**Openingsanimatie** (2.13, `src/opening.js`). Bij elke start, en na meer dan 5 minuten weg: eerst het logo (staat in `index.html`, beweegt met css), dan draait de telefoon de mat op en gaat hij open. Samen hooguit 3 seconden. Met "intro" bedoelt de gebruiker deze, niet de uitleg hieronder. `hush` in `main.js` houdt de graden zolang weg. De andere controles slaan hem over met `window.graadjeStil` (`hulp.cjs`); `opening.cjs` test hem en maakt er beelden van (`film`).

**Uitleg voor nieuwe mensen** (2.12, `src/intro.js`). Vier stappen (`STEPS` is de tekst, `ACTS` wat de telefoon doet), één keer na de opening voor wie nog geen keuzes had bewaard (`intro-gezien` in de opslag: 0 is begonnen, 1 is klaar) en daarna via Instellingen. Zolang hij speelt bewaart `main.js` geen keuzes (`own`) en bepaalt `blend` hoeveel ruimte de kaart krijgt. De andere controles slaan hem over (`hulp.cjs`); `intro.cjs` test hem en `intro-film.cjs` maakt er beelden van.

**Uitklappen** (`src/fold3d.js`, `fold` op het toestel). `tall: true` is een Flip (scharnier onder), anders een Fold. `fold.open.inside` is het binnenwerk van de tweede helft (`slot: 1`). Bij een Fold is die getekend van voren met het scharnier links (`front: true`), bij een Flip met het scharnier boven. `holds` zijn onderdelen die in de tweede helft zitten: bij een Flip de laadpoort. Een dichte Flip klapt eerst open als je de instellingen opent (`borrowed` in `src/stage.js`).

## Een toestel precies namaken

1. Zoek de productfoto's van de fabrikant en de officiële reparatiehandleiding (Samsung, Apple, Google, Xiaomi, OnePlus en Nothing hebben die, iFixit vaak ook). Die van OnePlus staan achter de keuzelijst op service.oneplus.com/fr/user-manual.
2. Leg een millimeterraster over elke foto met `tools/controle/mm.py` en lees de maten af. Een schuine foto trek je eerst recht met `recht.py` (vier punten aanwijzen) of `leg.py` (legt hem vanzelf op een rechte foto).
3. Teken de buitenkant, de schermachtergrond (`wall-*.js`) en het binnenwerk. Neem een vergelijkbaar bestand als voorbeeld, zoals `src/inside-z-flip7.js`.
4. Render met `node tools/thumbs.mjs map id '{"view":"inside","yaw":0,"pitch":0,"fold":1}' 1700x1750` en leg het met `tools/controle/naast.py` naast de foto. Opties: `color, yaw, pitch, view (outside, inside, heat), fold (0 tot 1), apart (0 tot 1), open, sample`.
5. Breid `test/inside.test.js` uit, en zet in `src/how.js` waarvan het is nagetekend.

## Handig om te weten

- Draai niet meer dan ongeveer 14 toestellen per render en 4 renders tegelijk; anders loopt het vast.
- `gh api repos/...` werkt alleen met de naam waaronder de repository aan de sessie hangt; hij is hernoemd en GitHub stuurt oude links door.
- Foto's voor de README staan in `docs/`.
- Het besloten voorbeeld in de browser (artifact `e46cf49e-3f86-4d17-ab8b-d9340b3f8c02`) was op 25 december 2026 niet meer te vinden. Maak alleen een nieuw als de gebruiker erom vraagt.
