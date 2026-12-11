# Import- en testnotitie — Ch6 Geavanceerd prompten en review organiseren

SCORM 1.2-pakket voor hoofdstuk 6 van de cursus *Productief werken met AI* (eerstejaars Elektronica-ICT). Eén SCO met alle cursusinhoud, oefendownloads en feedback. Geen externe scripts, geen AI-API en geen chataccount nodig.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `ch6GeavanceerdPromptenScorm.zip` | Importeerbaar pakket. `imsmanifest.xml` staat rechtstreeks in de hoofdmap van de zip. |
| `package/` | Bewerkbare bronbestanden van het pakket. |
| `package/imsmanifest.xml` | SCORM 1.2-manifest, één organisatie, één SCO. |
| `package/index.html` | Startpagina van de SCO. |
| `package/assets/style.css` | Opmaak, inclusief zichtbare focus en kleur-onafhankelijke feedback. |
| `package/assets/scormApi.js` | SCORM 1.2-wrapper met lokale preview-modus zonder LMS. |
| `package/assets/engine.js` | Gedeelde motor: navigatie, controlepunten, opslag, XP en badges. |
| `package/assets/content.js` | Inhoud van hoofdstuk 6. |
| `package/downloads/lesnotitiesPresentatie.md` | De tweede fictieve les. |
| `package/downloads/bord.md` | Het Kanban-bord met Te doen, Bezig en Klaar. |
| `package/downloads/reviewPrompt.md` | De reviewprompt-template. |
| `package/downloads/voorbeeldUitvoeringsPrompt.md` | Uitgewerkt voorbeeld van de uitvoeringsprompt. |
| `package/downloads/voorbeeldReview.md` | Voorbeeld van een reviewverslag met bijlage. |
| `package/downloads/voorbeeldCorrectie.md` | Voorbeeld van de beslissing en het gecorrigeerde resultaat. |
| `package/downloads/githubOefenrepo.zip` | De map `githubOefenrepo` met `openPunten.md` en `projectBesluit.md`. |
| `package/downloads/uitdaging.zip` | De map `uitdaging` voor de eindcontrole: les, agentresultaat en reviewverslag. |
| `package/downloads/lesnotitiesLabo.md`, `studieficheLabo.md`, `bordLabo.md`, `reviewVerslagLabo.md` | Dezelfde vier uitdagingsbestanden los, voor wie de zip niet kan openen. |

Dit pakket staat in `Ch6/scorm/`. De gedeelde template en motor in `scorm/` zijn niet gewijzigd.

## Inhoud en opbouw

Herwerkt in december 2026 volgens `docs/ontwerpregels.md`. Het pakket volgt het leerpad:

1. Zet de startbestanden klaar
2. Lees de les en zoek de drie valkuilen
3. Schrijf de uitvoeringsprompt
4. Laat de agent eerst plannen en dan uitvoeren
5. Controleer het resultaat en leg het vast
6. Laat een reviewer onafhankelijk reviewen
7. Verifieer elke bevinding en beslis

Daarna volgt de **uitdaging** als eindcontrole: een reviewverslag over een nieuwe labo-les met vijf bevindingen, waarvan twee onterecht, plus één fout die de reviewer miste. De bonus «Wie mag wat?» deelt handelingen in bij uitvoerder, reviewer of student.

Elke stap begint met een **Opdracht** (genummerde handelingen). Stap 4 en 6 hebben een **oefenroute** zonder agentaccount. Uitleg, tabellen en schema's staan open; alleen probleemhulp en de tijdsindeling zijn ingeklapt. `procesbewijs.md` en de terugblikquiz zijn geschrapt. De GitHub-verdieping staat als link en download op het voltooiingsscherm.

## Gamification

- Elke stap geeft 10 XP en een eigen badge. De uitdaging geeft 50 XP, de bonus 25 XP.
- XP en badges worden in `suspend_data` bewaard, maar niet als LMS-score gerapporteerd.

## Schema's en kopieerbare blokken

- Vier inline SVG-schema's met `role="img"`, `title` en `desc`: de route over twee weken, één les met drie deelresultaten, de bouwstenen van de uitvoeringsprompt, en de reviewflow.
- Kopieerbare blokken via `SCORM_UI.copyBlock`: de Git-commando's, het skelet van de uitvoeringsprompt en de beslissingstabel. Codeblokken staan onder de genummerde lijst, niet erin, zodat ze de opmaak van inline code niet erven.
- Geen externe afbeeldingen en geen externe scripts.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch6GeavanceerdPromptenScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoorden (zonder vrije tekst), XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle zeven controlepunten en de eindcontrole.

Vrije antwoorden en redenen blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen. Alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels van de preview en `scorm.localAnswers.ch6`.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch6/scorm ch6GeavanceerdPrompten "Geavanceerd prompten en review organiseren" ch6GeavanceerdPromptenScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap.
- **Manifest:** XML is welgevormd; één organisatie, één SCO en zeventien bestandsverwijzingen (vijf vaste pakketbestanden en twaalf downloads). Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Test:** `node scorm/test/run.js Ch6/scorm/package` geeft **PASS**. De test doorloopt alle zeven stappen en de eindcontrole, beantwoordt elk controlepunt, controleert de geblokkeerde voltooiing vóór de eindcontrole, de LMS-status `completed`, het bewaren van checkpoints en XP, het weren van vrije tekst uit `suspend_data`, het hervatten op een eerdere stap en de herkansing na een fout antwoord.
- **Startpagina en scripts:** `index.html` laadt zonder JavaScript-fouten in een DOM-test (jsdom).
- **Controlepunten:** één of twee per stap: een toepassingsvraag (single of multi) en een `selfcheck` voor handelingen buiten het pakket. Geen vragen die alleen herhalen wat er net stond.
- **Gamification:** elke stap heeft `xp: 10` en een badge; de eindcontrole heeft `xp: 50` en een badge. De topbalk toont ook de reeks juiste antwoorden; de zijbalk toont badges en prestaties.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De bonus «Wie mag wat?» gebruikt een `bucket`-opdracht.
- **Downloads:** de drie startbestanden, de drie referentiebestanden, `githubOefenrepo.zip`, `uitdaging.zip` en de vier uitdagingsbestanden los.
- **Privacy:** vrije tekst en redenen komen niet in `suspend_data` terecht.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van de downloads, inclusief `githubOefenrepo.zip` en `uitdaging.zip`, vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip is opgebouwd uit de inhoud van `package/`, met `imsmanifest.xml` in de hoofdmap:

```sh
sh scorm/build.sh Ch6/scorm ch6GeavanceerdPrompten "Geavanceerd prompten en review organiseren" ch6GeavanceerdPromptenScorm.zip
```
