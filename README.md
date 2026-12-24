# Graadje

Zie hoe warm de onderdelen van je telefoon zijn, op een draaibaar 3D-model van je eigen toestel.

**[Download de nieuwste versie](https://raw.githubusercontent.com/Plonqi/graadje/main/uitgave/Graadje.apk)** voor Android 8 en nieuwer.

| Binnenin | Warmte | Buitenkant | Verloop | Instellingen |
| --- | --- | --- | --- | --- |
| ![De binnenkant van een Galaxy S25 met de temperatuur op elk onderdeel](docs/binnenin.webp) | ![De warmte verdeeld over de achterkant van de telefoon](docs/warmte.webp) | ![De achterkant van de telefoon, met de kleuren om uit te kiezen](docs/buitenkant.webp) | ![Grafiek van de batterijtemperatuur in de laatste 24 uur](docs/verloop.webp) | ![De instellingen op het scherm van de telefoon, met de hittewaarschuwing en de widgets](docs/instellingen.webp) |

![Vijf telefoons, elk op een andere achtergrond: eikenhout, marmer, snijmat, leisteen en leer](docs/achtergronden.webp)

De temperaturen op deze beelden zijn voorbeelden.

- **Binnenin**: het achterglas (bij sommige iPhones het scherm) gaat eraf en je ziet batterij, processor, geheugen, modem, camera's, laadpoort en luidspreker. De temperatuur staat op het onderdeel zelf.
- **Warmte**: hoe de warmte zich over de telefoon verdeelt, voor en achter.
- **Buitenkant**: je toestel in de kleur die je zelf hebt. De iPhone Duo en de Galaxy Z-toestellen klap je open met de knop **Openklappen**.
- **Achtergrond**: kies waar je telefoon op ligt: de blauwe reparatiemat, eikenhout, marmer, een snijmat, leisteen of leer. Het gereedschap ligt alleen op de blauwe mat.
- **Verloop**: de batterijtemperatuur van het afgelopen uur, etmaal of de afgelopen week. Je kunt ook andere onderdelen, de batterijlading en het laadvermogen laten bijhouden. De app meet elke 5 minuten door als hij dicht is.
- **Waarschuwing bij hitte**: een melding met een tip zodra je batterij een grens haalt die je zelf kiest, van 30° tot 55°.
- **Twee widgets**: klein (1 bij 1 vakje) en breed (2 bij 1). Je kiest zelf wat erop staat, zoals de batterij, het warmste onderdeel of het laadvermogen.

De app herkent je toestel vanzelf. Er zitten 61 modellen in van Samsung, Google, Apple, OnePlus, Xiaomi, Nothing en Fairphone. Staat het jouwe er niet bij, dan zie je een standaardtelefoon met de naam van jouw model.

## Hoe echt zijn de modellen?

| Toestel | Buitenkant | Binnenwerk |
|---|---|---|
| Galaxy S26, S26+, S26 Ultra en S26 FE | nagemeten op productfoto's | nagetekend van foto's uit Samsungs reparatiehandleidingen, zonder de draadloze oplader en met een deel van de luidsprekerkap |
| Galaxy Z Fold8 Ultra, Z Fold8, Z Flip8, Z Fold7, Z Flip7 en Z Flip7 FE | nagemeten op Samsungs productfoto's, dicht, open en met het binnenscherm | nagetekend van foto's uit Samsungs reparatiehandleidingen, beide helften met elk een eigen batterij, zonder de draadloze oplader en de afdekplaten |
| Pixel 10, 10 Pro, 10 Pro XL, 10 Pro Fold en 10a | nagemeten op productfoto's | nagetekend van foto's uit Googles reparatiehandleidingen (de 10 Pro ook die van iFixit), zonder de draadloze oplader. De Fold is dichtgeklapt, met de helft waar de camera's zitten |
| iPhone 14, 15 en 16 (ook Plus, Pro en Pro Max), 16e, 17, 17e, Air, 17 Pro, 17 Pro Max, 18 Pro, 18 Pro Max en Duo | nagemeten op Apples productfoto's | nagetekend van foto's uit Apples reparatiehandleidingen, zonder de draadloze oplader. De 14, 15, 17 en 18 Pro (ook Max) gaan van voren open, dus die zie je vanaf de schermkant. De Duo kan open en dicht: open zie je het binnenscherm, en binnenin beide helften met elk een eigen batterij |
| Galaxy S25 | nagemeten op productfoto's | nagetekend van foto's van een opengemaakte S25+, op maat gemaakt |
| Galaxy S25+ | nagemeten op productfoto's | nagetekend van foto's van een opengemaakte S25+ |
| Galaxy A57 | nagemeten op productfoto's | nagetekend van foto's van een opengemaakte A57, zonder de luidspreker |
| Galaxy S25 Ultra | nagemeten op productfoto's | nagetekend van foto's uit Samsungs reparatiehandleiding en van iFixit |
| Galaxy S24, S24 Ultra | nagemeten op productfoto's | bij benadering |
| Alle andere | officiële maten, details bij benadering | bij benadering |

## Wat is gemeten en wat is geschat?

Android geeft elke app de temperatuur van de **batterij**. Andere sensoren schermen de meeste fabrikanten af. Wat de app niet kan meten, schat hij uit de batterij, de drukte van de processor, het laden en de helderheid. Schattingen staan er met ± en zonder cijfer achter de komma.

Meer echte metingen krijg je door de app eenmalig toegang te geven vanaf een computer:

```
adb shell pm grant nl.graadje.app android.permission.DUMP
```

Wat dat oplevert, verschilt per fabrikant. Een iPhone geeft apps geen temperaturen in graden; iPhones kun je dus bekijken, maar niet meten.

Je metingen blijven op je telefoon.

## Updates

Open je de app op wifi, dan kijkt hij één keer per dag in [`uitgave/versie.json`](uitgave/versie.json) of er een nieuwe versie is. Is die er, dan komt er een stipje op het tandwiel en kun je hem bij Instellingen downloaden. Uitzetten kan daar ook. Alleen hiervoor gebruikt de app internet, en er gaat niets over je telefoon of je metingen mee.

Alles wat in `uitgave/` op `main` staat, is meteen online. Een nieuwe versie maken:

1. Verhoog `versie` en `code` in `uitgave/versie.json` en schrijf bij `nieuw` wat er anders is. Zet hetzelfde nummer in `package.json`.
2. Bouw de app en draai `bash tools/uitgave.sh`. Dat controleert het versienummer, de sleutel en de interface, en zet de APK klaar.
3. Draai `npm test` en zet alles samen op `main`.

De APK moet met dezelfde sleutel ondertekend zijn als de vorige, anders weigert Android hem. De sleutel staat bewust niet op GitHub.

Versie 1.6 en ouder kijken nog naar de [releases](https://github.com/Plonqi/graadje/releases). Zo'n release maak je met [Actions > Zet versie online](https://github.com/Plonqi/graadje/actions/workflows/publiceer.yml) > **Run workflow**. Vanaf 1.7 is dat niet meer nodig.

## Meten als de app dicht is

Met het oog bovenin zet je de graden op de telefoon uit, zodat je alleen het toestel ziet. Met twee vingers zoom je in tot vijf keer; twee keer tikken kan ook. Ingezoomd schuif je met één vinger.

Tik je op het tandwiel, dan draait de telefoon in beeld zijn scherm naar je toe en openen de instellingen daarop.

Bij Instellingen kies je wat de app bijhoudt en hoe vaak:

- **Elke 5 minuten** (standaard): zuinig, maar een waarschuwing en de widgets kunnen 5 minuten achterlopen. Ligt de telefoon lang stil, dan stelt Android het meten soms wat langer uit.
- **Elke minuut**: een waarschuwing komt sneller, maar het kost iets meer batterij.

De waarschuwing en de widgets meten altijd zelf wat ze nodig hebben. Staat alles uit, dan meet de app niets als hij dicht is.

De app vraagt pas toestemming voor meldingen als je de waarschuwing aanzet.

## Bouwen

De Android-app (Android 8 of nieuwer) open je in Android Studio via de map `android/`, of:

```
cd android
gradle assembleDebug      # app/build/outputs/apk/debug/app-debug.apk
gradle testDebugUnitTest
```

De interface staat al gebouwd in `android/app/src/main/assets/`. Pas je iets aan in `src/` of `web/`:

```
npm install
npm test
npm run build     # bundelt en kopieert naar de Android-app
npm run thumbs    # nieuwe foto's voor de modelkiezer, na een wijziging aan een toestel
```

De foto's van de achtergronden staan klaar in `src/mat/`. Wil je er een veranderen, dan reken je hem opnieuw door met Blender; hoe dat gaat staat bovenin `tools/mat.py` (de blauwe mat) en `tools/tafel.py` (de andere). Een nieuwe achtergrond zet je daarna in `src/grounds.js`. `npm run build` maakt er losse bestanden van in `web/mat/`, die de app pas laadt als je ze kiest.

`web/index.html` in een browser openen kan ook; dan zie je voorbeeldwaarden.

## Een toestel toevoegen

Voeg in `src/phones.js` een regel toe met maten in millimeters, de plek van de camera's en de code die Android meldt (`Build.MODEL`). Het 3D-model, het binnenwerk en de labels volgen daaruit. Zet daarna de foto voor de modelkiezer klaar met `npm run thumbs`.

| Bestand | Wat |
|---|---|
| `src/phones.js` | alle toestellen en de herkenning |
| `src/phone3d.js` | bouwt een toestel in 3D |
| `src/heat.js` | grenzen per onderdeel, sensoren lezen, schatten |
| `src/inside-s26.js`, `-plus`, `-ultra`, `-fe` | het binnenwerk van de Galaxy S26-serie |
| `src/inside-s25-ultra.js` | het binnenwerk van de Galaxy S25 Ultra |
| `src/wall-s25-ultra.js` | de schermachtergrond van de Galaxy S25 Ultra |
| `src/inside-s26-kit.js` | tekengereedschap voor de S26-serie en de S25 Ultra |
| `src/wall-s26.js` | de schermachtergrond van de S26-serie |
| `src/inside-pixel10.js`, `-pro`, `-proxl`, `-fold`, `src/inside-pixel10a.js` | het binnenwerk van de Pixel 10-serie |
| `src/inside-pixel-kit.js` | tekengereedschap voor de Pixel 10-serie, boven op dat van de S26 |
| `src/wall-pixel10.js` | de schermachtergronden van de Pixel 10-serie |
| `src/phones-z.js` | de Galaxy Z-toestellen: maten, kleuren, camera's en scharnier |
| `src/inside-z-fold8-ultra.js`, `-fold8`, `-fold7`, `-flip8`, `-flip7`, `-flip7-fe` | het binnenwerk van de Galaxy Z-toestellen, elk met twee helften |
| `src/inside-z-kit.js` | tekengereedschap voor de Galaxy Z, boven op dat van de iPhones |
| `src/wall-z.js` | de schermachtergronden van de Galaxy Z, voor het buiten- en binnenscherm |
| `src/phones-apple.js` | de iPhones: maten, kleuren en camera's |
| `src/apple3d.js` | de camera-eilanden en andere vormen van de iPhones |
| `src/inside-iphone14.js` tot en met `src/inside-iphone18pro.js`, `-air`, `-duo`, `-duo2` | het binnenwerk van de iPhones (`-duo2` is de tweede helft van de Duo) |
| `src/inside-iphone-delen.js` | bouwstenen die in bijna elke iPhone terugkomen |
| `src/inside-apple-kit.js` | tekengereedschap voor de iPhones, boven op dat van de S26 |
| `src/wall-iphone.js` | de schermachtergronden van de iPhones |
| `src/fold3d.js` | het openklappen: scharnier, draaiende plaat en meebuigend binnenscherm |
| `src/wall-duo.js` | de achtergrond van het binnenscherm van de iPhone Duo |
| `src/inside-s25.js` | het binnenwerk van de Galaxy S25 en S25+ |
| `src/inside-a57.js` | het binnenwerk van de Galaxy A57 |
| `src/inside-kit.js` | gereedschap om een binnenwerk na te tekenen |
| `src/grounds.js` | de achtergronden waar je uit kiest, met de kleuren van schaduw en weerschijn |
| `src/mat.js` | legt de achtergrond en het gereedschap achter de telefoon |
| `tools/mat.py` | rekent de foto's van de blauwe mat en het gereedschap door met Blender |
| `tools/tafel.py` | rekent eikenhout, marmer, snijmat, leisteen en leer door met Blender |
| `tools/blender_kit.py`, `tools/mat-web.py` | gedeeld gereedschap voor Blender, en het verkleinen van de foto's voor de app |
| `tools/logo.py`, `tools/logo-app.py` | rekent het logo door met Blender, en maakt er de iconen van |
| `src/glass.js` | het vloeibare glas van knoppen, labels en menu's: breekt het beeld van mat en telefoon, in elke browser |
| `src/stage.js` | licht, draaien, warmtebeeld |
| `src/settings.js` | het instellingenmenu |
| `src/onphone.js` | legt de instellingen op het scherm van de telefoon in beeld |
| `src/info.js`, `src/widget.js` | wat er op een widget kan staan, en het kiezen daarvan |
| `src/main.js` | de interface |
| `android/.../Sensors.java` | leest de sensoren |
| `android/.../Heat.java`, `Info.java` | dezelfde berekening als `heat.js` en `info.js`, voor als de app dicht is |
| `android/.../Alerts.java` | de waarschuwing bij hitte |
| `android/.../Widgets.java` | de twee widgets |
| `android/.../Updates.java` | kijkt of er een nieuwe versie is |
| `uitgave/` | de versie die nu online staat |
| `tools/bouw/` | haalt de Android-SDK op en bouwt de app met alle Android-tests |
| `tools/controle/` | klikt de app door in een browser, en vergelijkt toestellen met een oudere versie |
| `tools/uitgave.sh` | controleert een nieuwe versie en zet hem in `uitgave/` |
| `android/.../LogJob.java` | het meten als de app dicht is |

`heat.js` en `info.js` hebben een tweeling in Java. Verander je daar iets, pas dan ook de Java-kant aan en draai `BIJWERKEN=1 npm test`; de Android-tests vergelijken daarna de uitkomsten.

## Licentie

De code valt onder de licentie in [`LICENSE`](LICENSE). Het lettertype Geist heeft een eigen licentie, zie [`web/fonts/LICENSE.txt`](web/fonts/LICENSE.txt). Merknamen en logo's zijn van hun eigenaren; Graadje is niet verbonden aan deze fabrikanten.
