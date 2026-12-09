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

De bestaande cursusbestanden in `Ch6/` zijn niet gewijzigd. Dit pakket staat in `Ch6/scorm/`. De gedeelde template en motor in `scorm/` zijn niet gewijzigd.

## Inhoud en opbouw

Het pakket volgt het leerpad in dezelfde volgorde:

1. Begin met een checkpoint
2. Lees de nieuwe les en benoem de deelresultaten
3. Verdeel de rollen en de bestanden
4. Schrijf de uitvoeringsprompt
5. Laat de agent eerst plannen en dan uitvoeren
6. Controleer het eerste resultaat zelf tegen de bron
7. Leg het agentresultaat vast als checkpoint
8. Schrijf de reviewprompt
9. Laat een subagent onafhankelijk reviewen
10. Verifieer elke bevinding zelf
11. Beslis en voer de correcties uit
12. Toon het eindresultaat en werk je procesbewijs bij
13. Verdieping · Van lokale agent naar pull request

Daarna volgt de eindcontrole. Alle prompts, sjablonen, waarschuwingen, tabellen en controlepunten uit `Ch6/leerpad.md` zijn opgenomen. De tabel «Als een opdracht anders loopt» staat in stap 13; de tijdsindeling voor de live lessen staat in de intro.

## Gamification

- Elke stap geeft 10 XP en een eigen badge.
- De eindcontrole geeft 50 XP en de badge «Reviewmeester».
- Totaal: 13 × 10 + 50 = 180 XP.
- XP en badges worden in `suspend_data` bewaard, maar niet als LMS-score gerapporteerd.

## Schema's en kopieerbare blokken

- Vier inline SVG-schema's met `role="img"`, `title` en `desc`: twee weken en twee rollen, één les met drie deelresultaten en drie rollen, de bouwstenen van de uitvoeringsprompt, en de reviewflow.
- Kopieerbare blokken via `SCORM_UI.copyBlock`: de Git-commando's, de uitvoeringsprompt-skelet, de reviewprompt-template, de beslissingstabel en het procesbewijs-template.
- Geen externe afbeeldingen en geen externe scripts.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch6GeavanceerdPromptenScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoorden (zonder vrije tekst), XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle dertien controlepunten en de eindcontrole.

Vrije antwoorden en redenen blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen. Alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels van de preview en `scorm.localAnswers.ch6`.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch6/scorm ch6GeavanceerdPrompten "Geavanceerd prompten en review organiseren" ch6GeavanceerdPromptenScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap.
- **Manifest:** XML is welgevormd; één organisatie, één SCO en twaalf bestandsverwijzingen (vijf vaste pakketbestanden en zeven downloads). Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Test:** `node scorm/test/run.js Ch6/scorm/package` geeft **PASS**. De test doorloopt alle dertien stappen en de eindcontrole, beantwoordt elk controlepunt, controleert de geblokkeerde voltooiing vóór de eindcontrole, de LMS-status `completed`, het bewaren van checkpoints en XP, het weren van vrije tekst uit `suspend_data`, het hervatten op een eerdere stap en de herkansing na een fout antwoord.
- **Startpagina en scripts:** `index.html` laadt zonder JavaScript-fouten in een DOM-test (jsdom).
- **Controlepunten:** elke stap heeft minstens één interactief controlepunt (selfcheck, single, multi of number). Handelingen buiten het pakket gebruiken `selfcheck`.
- **Gamification:** elke stap heeft `xp: 10` en een badge; de eindcontrole heeft `xp: 50` en een badge. De topbalk toont ook de reeks juiste antwoorden; de zijbalk toont badges en prestaties.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De optionele baasuitdaging op de eindcontrole heeft een eigen badge en gebruikt `order`-, `match`- en `single`-opdrachten.
- **Downloads:** de zip bevat de drie startbestanden, de drie referentiebestanden en `githubOefenrepo.zip` met de twee fictieve bestanden.
- **Privacy:** vrije tekst en redenen komen niet in `suspend_data` terecht.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van de downloads, inclusief `githubOefenrepo.zip`, vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip is opgebouwd uit de inhoud van `package/`, met `imsmanifest.xml` in de hoofdmap:

```sh
sh scorm/build.sh Ch6/scorm ch6GeavanceerdPrompten "Geavanceerd prompten en review organiseren" ch6GeavanceerdPromptenScorm.zip
```
