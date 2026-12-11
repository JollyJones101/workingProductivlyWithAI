# Import- en testnotitie — Ch4 Onderdelen van een AI-systeem

SCORM 1.2-pakket voor hoofdstuk 4 van de cursus *Productief werken met AI* (eerstejaars Elektronica-ICT). Eén SCO met alle cursusinhoud, oefendownloads en feedback. Geen externe scripts, geen AI-API en geen chataccount of netwerkverbinding nodig.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `ch4OnderdelenAiSysteemScorm.zip` | Importeerbaar pakket. `imsmanifest.xml` staat rechtstreeks in de hoofdmap van de zip. |
| `package/` | Bewerkbare bronbestanden van het pakket. |
| `package/imsmanifest.xml` | SCORM 1.2-manifest, één organisatie, één SCO. |
| `package/index.html` | Startpagina van de SCO. |
| `package/assets/style.css` | Opmaak, inclusief zichtbare focus en kleur-onafhankelijke feedback. |
| `package/assets/scormApi.js` | SCORM 1.2-wrapper met lokale preview-modus zonder LMS. |
| `package/assets/engine.js` | Gedeelde motor: navigatie, controlepunten, opslag, XP en badges. |
| `package/assets/content.js` | Inhoud van hoofdstuk 4. |
| `package/downloads/uitvoeringsspoor.md` | De voorbereide sessie met lege labels. |
| `package/downloads/uitvoeringsspoor-ingevuld.md` | Controleversie met labels en het waarom. |
| `package/downloads/begrippen.md` | Definities, tokens, contextvenster, agentlus en verdieping. |
| `package/downloads/afspraakBronControle-SKILL.md` | De skill met de aanpak voor deze zoekvraag. |
| `package/downloads/foutzoeker.md` | De foutzoeker die de student in stap 5 in de vault zet. |
| `package/downloads/vierSporen.md` | Vier mislukte sessies en de diagnose van Noor (twee fouten) voor de uitdaging. |
| `package/downloads/diagnose.md` | Uitgewerkte oplossing van de uitdaging. |

Herwerkt in december 2026 volgens `docs/ontwerpregels.md`: geen procesbewijs en geen terugblikquiz meer, elke stap opent met een opdracht, en de eindcontrole is een uitdaging. De gedeelde template en `engine.js` zijn niet gewijzigd.

## Inhoud

- **Vijf stappen** in de volgorde van `Ch4/leerpad.md`. Elke stap opent met een opdracht (genummerde handelingen), dan «klaar als», dan de uitleg. Alleen oplossingen en hulp zijn ingeklapt.
- **Eindcontrole = uitdaging (stap 6 van het leerpad):** vier mislukte agentsessies, per spoor het onderdeel vinden, en twee fouten in een voorbereide diagnose zoeken. Drie controles: spoor D (de valkuil), Noors twee fouten, het juiste antwoord voor labo 2.
- **Controlepunten:** één tot twee per stap, geen herhaalvragen. Stap 4 vraagt een vrij antwoord (blijft lokaal).
- **Bonus:** de vier sporen sorteren (`bucket`) en de agentlus ordenen (`order`).
- **Vier inline SVG-schema's** met `title` en `desc`: de context, de agentlus, spoor A tegenover spoor B en de tien gelabelde stappen (ingeklapt als oplossing).
- **Kopieerbare blokken:** de zoekopdracht, de foutzoeker en de Git-opdrachten.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch4OnderdelenAiSysteemScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoorden, XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle vijf stappen en de uitdaging in de eindcontrole.

Vrije antwoorden en redenen blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen; alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels `scorm.localAnswers.ch4` en de previewsleutel van de SCORM-wrapper.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch4/scorm ch4OnderdelenAiSysteem "Onderdelen van een AI-systeem" ch4OnderdelenAiSysteemScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap, `index.html`, de vier gedeelde assets en de zeven downloads.
- **Test:** `node scorm/test/run.js Ch4/scorm/package` geeft **PASS** (11 december 2026). De test doorloopt de vijf stappen, de uitdaging en de bonus, controleert `completed`, bewaart checkpoints en XP, houdt vrije tekst uit `suspend_data` en test hervatten.
- **Weergave:** in Chromium geopend zonder consolefouten.
- **Downloads:** ongewijzigd gekopieerd uit `Ch4/startbestanden/` en `Ch4/referentie/`.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van de zeven downloads vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip is opgebouwd uit de inhoud van `package/`, met `imsmanifest.xml` in de hoofdmap:

```sh
sh scorm/build.sh Ch4/scorm ch4OnderdelenAiSysteem "Onderdelen van een AI-systeem" ch4OnderdelenAiSysteemScorm.zip
```
