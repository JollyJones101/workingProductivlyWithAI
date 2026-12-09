# SCORM-pakketten maken voor deze cursus

Deze map bevat de gedeelde motor, een template, een buildscript en een testharnas. Gebruik ze voor elk hoofdstuk. Je hoeft de SCORM-API, navigatie, opslag en gamification niet opnieuw uit te zoeken.

## Snelstart

1. Maak `ChN/scorm/package/assets/` en `ChN/scorm/package/downloads/`.
2. Schrijf `ChN/scorm/package/assets/content.js` met `window.COURSE = { ... }` (zie verder).
3. Zet de oefendownloads in `ChN/scorm/package/downloads/`.
4. Bouw het pakket:

   ```sh
   ./scorm/build.sh ChN/scorm chNcursusId "Titel van het hoofdstuk" chNcursusIdScorm.zip
   ```

5. Test het pakket:

   ```sh
   cd scorm/test && npm install jsdom
   node run.js ../../ChN/scorm/package
   ```

6. Schrijf `ChN/scorm/importEnTestnotitie.md` met de lokale resultaten en wat nog in Toledo moet gebeuren.

Het buildscript kopieert `index.html`, `style.css`, `scormApi.js` en `engine.js` uit `scorm/template/package/`. Je bewerkt die gedeelde bestanden alleen in de template, niet per hoofdstuk.

## Mappenstructuur

```
scorm/
  README.md                 deze handleiding
  build.sh                  bouwt een hoofdstukpakket en het manifest
  template/package/
    index.html              vaste startpagina
    assets/style.css        vaste opmaak en gamification
    assets/scormApi.js      SCORM 1.2-wrapper met previewmodus
    assets/engine.js        vaste motor
  test/run.js               generieke test
ChN/scorm/
  package/
    imsmanifest.xml         gegenereerd door build.sh
    index.html              gekopieerd door build.sh
    assets/style.css        gekopieerd
    assets/scormApi.js      gekopieerd
    assets/engine.js        gekopieerd
    assets/content.js       hoofdstukspecifiek, zelf geschreven
    downloads/              oefenbestanden en zip-downloads
  chN...Scorm.zip           gegenereerd
  importEnTestnotitie.md    zelf geschreven
```

## SCORM 1.2 in het kort

- Eén SCO: `index.html` met alle inhoud, downloads en feedback.
- Het LMS roept `LMSInitialize`, `LMSGetValue`, `LMSSetValue`, `LMSCommit` en `LMSFinish` aan via een API-object in de parent-keten.
- De motor gebruikt:
  - `cmi.core.lesson_location`: laatst bezochte scherm.
  - `cmi.suspend_data`: JSON met scherm, route, controlepunten, antwoorden, XP en badges.
  - `cmi.core.lesson_status`: `incomplete` bij de start, `completed` na alle stappen en de eindcontrole.
- Er wordt geen `cmi.core.score` gezet. Gamification (XP en badges) is lokaal en telt niet als LMS-score.
- Vrije tekst verlaat het toestel niet: in `suspend_data` staat alleen een vlag dat een veld is ingevuld.

## Manifest

`scorm/build.sh` genereert `imsmanifest.xml`. Het vermeldt altijd:

- `index.html`
- `assets/style.css`
- `assets/scormApi.js`
- `assets/engine.js`
- `assets/content.js`
- elk bestand in `downloads/`

Het manifest heeft één organisatie en één resource met `adlcp:scormtype="sco"`. De zip bevat `imsmanifest.xml` rechtstreeks in de hoofdmap.

## Content-schema

`content.js` definieert één globaal object. De motor leest het na het laden van de pagina.

```js
(function () {
  "use strict";
  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  window.COURSE = {
    id: "ch2",
    kicker: "Hoofdstuk 2 · Elektronica-ICT",
    title: "Werken in VS Code en Zed",
    intro: {
      eyebrow: "Hoofdstuk 2 · Elektronica-ICT · eerste jaar",
      title: "Werken in VS Code en Zed",
      lead: "Korte inleiding in HTML.",
      body: "<p>Langere uitleg, tabellen en blokken in HTML.</p>" +
            fig("<svg ...>...</svg>", "Bijschrift bij het schema.")
    },
    routes: [
      { v: "chat", t: "Met een toegelaten chatdienst", d: "..." },
      { v: "offline", t: "Zonder chatdienst (oefenroute)", d: "..." }
    ],
    steps: [
      {
        title: "Open de projectmap",
        learn: "Wat de student hier leert, in HTML.",
        do: "<p>Wat de student op de laptop doet.</p>" +
            cb("Kopieerbare tekst of opdracht."),
        success: "Waaraan de student ziet dat het gelukt is.",
        requiresRoute: false,
        xp: 10,
        badge: { id: "ch2-map", label: "Projectmap geopend", icon: "📁" },
        items: [
          { type: "selfcheck", text: "Ik heb de map geopend." },
          {
            type: "single",
            q: "Welke map open je?",
            options: ["De hoofdmap", "De bovenliggende map", "Een lege map"],
            correct: 0,
            ok: "Juist.",
            no: "Nog niet. Kijk naar de map die de bestanden direct bevat."
          }
        ]
      }
    ],
    final: {
      title: "Eindcontrole",
      body: "<p>Controleer je resultaat.</p>",
      xp: 50,
      badge: { id: "ch2-meester", label: "Hoofdstuk 2 voltooid", icon: "🏆" },
      completionHtml: "<p>Bewaar je map voor het volgende hoofdstuk.</p>",
      items: [
        { type: "selfcheck", text: "Ik heb mijn resultaat gecontroleerd." }
      ]
    }
  };
})();
```

### Velden

| Veld | Verplicht | Betekenis |
| --- | --- | --- |
| `id` | ja | Unieke id, gebruikt voor localStorage en het manifest. |
| `kicker` | ja | Kleine regel boven de titel in de topbalk. |
| `title` | ja | Titel in de topbalk en het browsertabblad. |
| `intro` | ja | `eyebrow`, `title`, `lead`, `body`. |
| `routes` | nee | Routekeuzes als een stap `requiresRoute` gebruikt. |
| `steps` | ja | Lijst van stappen. |
| `mission` | nee | Korte missietekst voor de spelkaart op de startpagina. |
| `objectives` | nee | Lijst met drie of meer missiedoelen voor de spelkaart. |
| `bonus` | nee | Optionele baasuitdaging met `title`, `intro`, `items`, `xp` en `badge`. Zonder `bonus` genereert de motor een baasuitdaging uit bestaande quizvragen. |
| `final` | ja | Eindcontrole met `title`, `body`, `items`, optioneel `completionHtml`. |

Elke stap ondersteunt:

| Veld | Betekenis |
| --- | --- |
| `title` | Titel van de stap. |
| `learn` | HTML met wat de student leert. |
| `do` | HTML of `function(route)` met de handeling. |
| `success` | HTML met het succeskenmerk. |
| `requiresRoute` | `true` als de stap een routekeuze nodig heeft. Zet `<div id="routeSlot"></div>` in `do`. |
| `xp` | Punten bij afronding (standaard 10). |
| `badge` | `{ id, label, icon }`, optioneel. |
| `items` | Controlepunten (zie hieronder). |
| `solution` | HTML die pas verschijnt nadat alle quizzen minstens één poging kregen. |

## Item-types

| Type | Velden | Afgerond wanneer |
| --- | --- | --- |
| `selfcheck` | `text` | Checkbox aangevinkt. |
| `single` | `q`, `options`, `correct`, `ok`, `no` | Juiste optie gekozen. |
| `multi` | `q`, `options`, `correct` (lijst), `ok`, `no` | Exact de juiste set. |
| `number` | `q`, `answer`, `ok`, `no` | Juist getal. |
| `text` | `q`, `placeholder`, `min` | Minstens `min` tekens. Blijft lokaal. |
| `choiceReason` | `q`, `options`, `correct` (lijst), `reasonLabel`, `ok`, `no` | Juiste keuze én een reden. Feedback pas na de reden. |
| `order` | `q`, `items`, `correct` (lijst met indexen), `ok`, `no` | De leerling zet de lijst met pijltjes in de juiste volgorde. |
| `match` | `q`, `left`, `right`, `correct` (lijst met indexen), `ok`, `no` | De leerling koppelt elk links item aan een rechts item. |
| `bucket` | `q`, `items`, `categories`, `correct` (lijst met indexen), `ok`, `no` | De leerling verdeelt elk item in de juiste categorie. |

Elk quizitem mag optioneel een `hint` hebben. De hint kost geen XP, maar een stap met een gebruikte hint komt niet in aanmerking voor de perfecte-stapbonus.

Gebruik `selfcheck` voor handelingen buiten het pakket. Het label **Zelfcontrole** maakt duidelijk dat de student dit zelf bevestigt. Een scherm bezoeken rondt niets af.

## Gamification

- Elke stap geeft `xp` (standaard 10) bij het eerste geldige controlepunt. De eindcontrole geeft standaard 50.
- Een badge per stap is optioneel. De motor toont een toast en vult het badge-paneel in de zijbalk.
- Het niveau volgt uit het percentage van de maximale XP: Starter, Verkenner, Bouwer, Controleur, Meester.
- XP en badges worden in `suspend_data` bewaard, maar niet als LMS-score gerapporteerd.
- De startpagina toont een missiekaart met doelen, het aantal stappen, de maximale XP en het aantal badges.
- De topbalk toont een **reeks**: opeenvolgende juiste quizantwoorden. Bij elke vijfde juiste antwoord komt er bonus-XP.
- Een quizantwoord dat in één poging juist is, levert de prestatie **Eerste poging raak** op.
- Een stap waarin alle quizitems in één poging juist zijn en geen hint is gebruikt, levert de **Perfecte stap**-bonus op.
- De zijbalk toont naast de stapbadges ook **Prestaties** die uit de speelstatistieken volgen.
- De motor viert een badge of level-up met een korte confettianimatie. Bij `prefers-reduced-motion` staat die animatie uit.
- De **baasuitdaging** op de eindcontrole is optioneel. Ze geeft extra XP en een eigen badge. Zonder `COURSE.bonus` maakt de motor automatisch een baasuitdaging uit bestaande quizvragen.
- Houd badges kort en concreet, bijvoorbeeld “Projectmap geopend”, “Diff gelezen”, “Review gedaan”.

## Routes

Gebruik alleen een route als het hoofdstuk echt twee gelijkwaardige paden heeft, zoals met of zonder chatdienst. Zet in de stap:

```js
requiresRoute: true,
do: "<p>...</p><div id=\"routeSlot\"></div><p>...</p>"
```

De motor vult `#routeSlot` met de keuzes uit `COURSE.routes`. De gekozen route wordt bewaard en kan in `do(route)` de instructies aanpassen.

## Opslag en privacy

- `cmi.suspend_data` bevat geen vrije tekst. Alleen een vlag (`satisfied`, `hasReason`) gaat mee.
- Vrije antwoorden staan in `localStorage` onder `scorm.localAnswers.<id>`.
- Vraag geen chataccount, echte studiegegevens of toegang tot een persoonlijke vault.
- Externe links mogen alleen naslag zijn; laad geen externe scripts of AI-API's.

## Bouwen

```sh
./scorm/build.sh Ch2/scorm ch2WerkenInVsCodeEnZed "Werken in VS Code en Zed" ch2WerkenInVsCodeEnZedScorm.zip
```

Het script:

1. kopieert de vaste bestanden uit `scorm/template/package/`;
2. controleert dat `assets/content.js` bestaat;
3. genereert `imsmanifest.xml` met alle downloads;
4. maakt de zip met `imsmanifest.xml` in de hoofdmap.

## Testen

```sh
cd scorm/test
npm install
node run.js ../../Ch2/scorm/package
```

De test:

- laadt de startpagina zonder JavaScript-fouten;
- doorloopt alle stappen en de eindcontrole;
- kiest automatisch de eerste route als die aanwezig is;
- beantwoordt de optionele baasuitdaging, inclusief `order`-, `match`-, `bucket`- en quizitems;
- controleert dat foute antwoorden feedback geven en herkansing toelaten;
- controleert dat voltooiing pas na de eindcontrole komt;
- controleert dat vrije tekst niet in `suspend_data` staat;
- controleert hervatten op een eerdere stap.

## Importeren in Toledo Ultra

1. Importeer de zip als **SCORM 1.2**.
2. Kies één SCO/leerobject.
3. Zet voltooiing op basis van de SCORM-status; er is geen score.
4. Test in een proefcursus: start, hervatten, voltooien en downloads.

## Checklist per hoofdstuk

- [ ] `content.js` bevat alle stappen, prompts, waarschuwingen en controlepunten uit `leerpad.md`.
- [ ] Elke stap heeft minstens één controlepunt.
- [ ] Elke stap heeft een badge en een passende `xp`.
- [ ] De eindcontrole heeft een badge en `completionHtml`.
- [ ] De optionele `bonus`-baasuitdaging heeft minstens twee items en een eigen badge.
- [ ] `downloads/` bevat de startbestanden of een zip daarvan.
- [ ] `./scorm/build.sh` is uitgevoerd.
- [ ] `node scorm/test/run.js` slaagt.
- [ ] `importEnTestnotitie.md` vermeldt lokale controles en openstaande Toledo-checks.
- [ ] Bestaande cursusbestanden zijn niet gewijzigd.

## Valkuilen

- **Geen `content.js`**: het buildscript stopt.
- **Verkeerde scriptvolgorde**: `scormApi.js`, `engine.js`, `content.js`. De motor moet `SCORM_UI` definiëren vóór `content.js` het gebruikt.
- **Vrije tekst in `suspend_data`**: de motor doet dit automatisch goed; voeg geen eigen opslag toe.
- **Voltooiing zonder alle stappen**: de motor controleert alle controlepunten én de eindcontrole.
- **Te grote `suspend_data`**: houd het aantal items per stap beperkt; de SCORM 1.2-limiet is 4096 tekens.
- **Externe afbeeldingen**: gebruik inline SVG, zoals in Ch1.
