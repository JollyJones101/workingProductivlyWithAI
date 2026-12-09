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

De bestaande cursusbestanden in `Ch4/` zijn niet gewijzigd. De gedeelde template en `engine.js` zijn niet gewijzigd. Dit pakket staat in `Ch4/scorm/`.

## Inhoud

- **Elf stappen** in de volgorde van `Ch4/leerpad.md`, met alle prompts, waarschuwingen en controlepunten. Niets weggelaten.
- Elke stap heeft minstens één interactief controlepunt (`selfcheck`, `single`, `multi`, `number`, `text` of `choiceReason`). Handelingen buiten het pakket gebruiken `selfcheck`.
- **Gamification:** elke stap geeft `xp: 10` en een badge; de eindcontrole geeft `xp: 50` en een badge.
- **Vier inline SVG-schema's** met `role="img"`, `title` en `desc`: de agentlus, de context, spoor A tegenover spoor B, en de tien gelabelde stappen. Geen externe afbeeldingen.
- **Kopieerbare blokken** via `SCORM_UI.copyBlock`: de zoekopdracht, de PowerShell- en bash-controles, `read lesnotities.md`, het procesbewijssjabloon en de Git-opdrachten.
- De secties «Wat heb je hieraan?», «Als een opdracht anders loopt» en «Tijdens de live les» uit het leerpad staan in de intro.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch4OnderdelenAiSysteemScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoorden, XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle elf controlepunten en de eindcontrole.

Vrije antwoorden en redenen blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen; alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels `scorm.localAnswers.ch4` en de previewsleutel van de SCORM-wrapper.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch4/scorm ch4OnderdelenAiSysteem "Onderdelen van een AI-systeem" ch4OnderdelenAiSysteemScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap, `index.html`, de vier gedeelde assets en de vier downloads.
- **Manifest:** XML is welgevormd; één organisatie, één SCO en negen bestandsverwijzingen (vijf vaste bestanden en vier downloads). Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Test:** `node scorm/test/run.js Ch4/scorm/package` geeft **PASS**. De test doorloopt alle elf stappen en de eindcontrole, beantwoordt elk controlepunt, controleert de LMS-status `completed`, bewaart checkpoints en XP, weigert vrije tekst in `suspend_data`, test hervatten op stap 2 en controleert dat een fout antwoord feedback geeft en herkansing toelaat.
- **Schema's:** vier inline SVG-diagrammen, elk met `title` en `desc` voor schermlezers en zonder externe afbeeldingen.
- **Gamification:** elke stap geeft XP en een badge; de topbalk toont XP, niveau en de reeks juiste antwoorden. De zijbalk toont badges en prestaties. XP, reeks en badges staan in `suspend_data`, maar er wordt geen LMS-score gerapporteerd.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De optionele baasuitdaging op de eindcontrole heeft een eigen badge en gebruikt `match`-, `order`- en `single`-opdrachten.
- **Controlepunten:** een fout antwoord geeft bruikbare feedback en laat een herkansing toe; een juist antwoord na herkansing wordt aanvaard.
- **Voltooiing:** `lesson_status` wordt pas `completed` na de eindcontrole. Tussentijds afsluiten en hervatten op de opgeslagen stap werkt, met behoud van afgeronde controlepunten.
- **Privacy:** vrije tekst en redenen komen niet in `suspend_data` terecht.
- **Downloads:** de vier oefenbestanden zijn ongewijzigd gekopieerd uit `Ch4/startbestanden/` en `Ch4/referentie/`.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

Deze controles vereisen toegang tot een Toledo-proefcursus en zijn hier niet uitgevoerd:

1. Import van de zip als SCORM 1.2 zonder waarschuwingen.
2. Starten van de SCO en detectie van de SCORM 1.2-API in de Toledo-speler.
3. Hervatten na sluiten en heropenen, met de juiste stap en afgeronde controlepunten.
4. Melding van voltooiing (`completed`) na de eindcontrole en geen score.
5. Openen van de vier downloads vanuit de Toledo-speler.
6. Weergave op een studentenlaptop, inclusief toetsenbordnavigatie.

## Opnieuw bouwen

De zip is opgebouwd uit de inhoud van `package/`, met `imsmanifest.xml` in de hoofdmap:

```sh
sh scorm/build.sh Ch4/scorm ch4OnderdelenAiSysteem "Onderdelen van een AI-systeem" ch4OnderdelenAiSysteemScorm.zip
```
