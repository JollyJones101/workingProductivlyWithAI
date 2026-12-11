# Import- en testnotitie — Ch8 Een persoonlijke AGENTS-repo

SCORM 1.2-pakket voor hoofdstuk 8 van de cursus *Productief werken met AI* (eerstejaars Elektronica-ICT). Eén SCO met alle cursusinhoud, oefendownloads en feedback. Geen externe scripts, geen AI-API en geen chataccount nodig.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `ch8PersoonlijkeAgentsRepoScorm.zip` | Importeerbaar pakket. `imsmanifest.xml` staat rechtstreeks in de hoofdmap van de zip. |
| `package/` | Bewerkbare bronbestanden van het pakket. |
| `package/imsmanifest.xml` | SCORM 1.2-manifest, één organisatie, één SCO. |
| `package/index.html` | Startpagina van de SCO. |
| `package/assets/style.css` | Opmaak, inclusief zichtbare focus en kleur-onafhankelijke feedback. |
| `package/assets/scormApi.js` | SCORM 1.2-wrapper met lokale preview-modus zonder LMS. |
| `package/assets/engine.js` | Gedeelde motor: navigatie, controlepunten, opslag, XP en badges. |
| `package/assets/content.js` | Inhoud van hoofdstuk 8. |
| `package/downloads/mijnAgentsRepo.zip` | Map `mijnAgentsRepo` met `AGENTS.md`, `journal/2026-12.md` en `prompts/samenvatten.md`. |
| `package/downloads/lesnotitiesProject.md` | Fictieve notitie voor de uitdaging. |
| `package/downloads/vaultAgents.md` | Template voor `miniVaultOefening/AGENTS.md`. |

Herwerkt in december 2026 volgens `docs/ontwerpregels.md`. De gedeelde template en motor in `scorm/` zijn niet gewijzigd.

## Inhoud

- Zes stappen uit `Ch8/leerpad.md` (stap 1–6) en de uitdaging (stap 7) als eindcontrole. De optionele extra over symlinks staat alleen in het leerpad.
- Elke stap opent met een **Opdracht**-blok met genummerde handelingen. Uitleg, schema's en templates staan open; alleen hulp bij problemen is ingeklapt.
- Eén of twee korte controles per stap, geen terugblikquiz. Stap 6 vraagt een route (met agent of oefenroute) en toont per route alleen de handelingen voor die route.
- Uitdaging: één korte opdracht aan de agent, met een voorbereid antwoord met vier bewuste fouten voor de oefenroute. De oplossing staat in `Ch8/referentie/uitdaging/`.
- Bonus: afspraken sorteren in gedeeld, lokaal en eenmalig.
- Drie inline SVG-schema's met `role="img"`, `title` en `desc`.

## Importeren in Toledo Ultra

1. Open de proefcursus en kies de import van een SCORM-pakket.
2. Selecteer `ch8PersoonlijkeAgentsRepoScorm.zip` en kies **SCORM 1.2**.
3. Laat het pakket als één leerobject (één SCO) importeren.
4. Zet de voltooiing op basis van de SCORM-status. Het pakket gebruikt geen score.

Het pakket meldt:

- `cmi.core.lesson_location`: de laatst bezochte stap.
- `cmi.suspend_data`: de behaalde controlepunten, antwoorden, XP, badges en de hervatpositie.
- `cmi.core.lesson_status`: `incomplete` bij de start en `completed` pas na alle zes controlepunten en de uitdaging.

Vrije antwoorden en redenen blijven op het toestel van de student. Ze worden niet in `suspend_data` opgenomen. Alleen een vlag dat een veld is ingevuld, gaat mee voor de voortgang.

## Lokaal previewen zonder LMS

Open `package/index.html` rechtstreeks in een browser. Zonder LMS-API verschijnt de melding **Preview zonder LMS** en wordt de voortgang lokaal in de browser bewaard. Zo kan de docent het leerpad vooraf doorlopen.

- Voortgang wissen: verwijder in de browser de localStorage-sleutels `ch8scorm.preview.v1` en `ch8scorm.localAnswers.v1`.
- De preview gebruikt dezelfde inhoud en controlepunten als het geïmporteerde pakket.

## Lokaal uitgevoerde controles

- **Build:** `sh scorm/build.sh Ch8/scorm ch8PersoonlijkeAgentsRepo "Een persoonlijke AGENTS-repo" ch8PersoonlijkeAgentsRepoScorm.zip` is uitgevoerd. De zip bevat `imsmanifest.xml` in de hoofdmap.
- **Manifest:** XML is welgevormd; één organisatie, één SCO en de drie downloadbestanden zijn opgenomen. Er is geen XSD-validator beschikbaar in de werkomgeving, dus de XSD-validatie zelf is niet uitgevoerd.
- **Startpagina en scripts:** `node scorm/test/run.js Ch8/scorm/package` slaagt (PASS). De startpagina laadt zonder JavaScript-fouten in jsdom.
- **Volledige doorloop:** alle zes stappen en de eindcontrole zijn automatisch beantwoord; het voltooiingsscherm verschijnt en `cmi.core.lesson_status` wordt `completed`.
- **Controlepunten:** een fout antwoord geeft bruikbare feedback en laat een herkansing toe; een juist antwoord na herkansing wordt aanvaard.
- **Voltooiing:** `lesson_status` wordt pas `completed` na de eindcontrole. Tussentijds afsluiten en hervatten op de opgeslagen stap werkt, met behoud van afgeronde controlepunten.
- **Gamification:** elke stap geeft XP en een badge; de topbalk toont XP, niveau en de reeks juiste antwoorden. De zijbalk toont badges en prestaties. XP, reeks en badges staan in `suspend_data`, maar er wordt geen LMS-score gerapporteerd.
- **Spellaag:** de startpagina heeft een missiekaart met doelen en statistieken. De motor geeft bonus-XP voor een reeks van vijf, een eerste poging en een perfecte stap, toont confetti en een level-upmelding. De optionele bonus heeft een eigen badge en gebruikt een `bucket`-opdracht.
- **Privacy:** vrije tekst en redenen komen niet in `suspend_data` terecht.
- **Downloads:** `mijnAgentsRepo.zip` bevat de map met de drie startbestanden; `vaultAgents.md` en `lesnotitiesProject.md` zijn los beschikbaar.
- **Toegankelijkheid:** toetsenbordbediening, zichtbare focus en feedback met tekstlabels (Goed / Nog niet) naast kleur.

## Nog te controleren in Toledo

- [ ] Import als SCORM 1.2 in een proefcursus en bevestig dat één SCO verschijnt.
- [ ] Start, hervat na een onderbreking en voltooi het pakket in de LMS-omgeving.
- [ ] Controleer dat de voltooiing op SCORM-status staat en dat er geen score wordt verwacht.
- [ ] Test de drie downloads vanuit het LMS.
- [ ] Controleer de weergave van de drie SVG-schema's en de kopieerknoppen in de gebruikte browser.
- [ ] Controleer of de officiële naslaglink naar `learn.chatgpt.com` bereikbaar is of geblokkeerd wordt door het netwerk van de instelling.

## Open punten

- De XSD-validatie van het manifest is lokaal niet uitgevoerd; alleen de structuur en het aantal bestandsverwijzingen zijn gecontroleerd.
- De Toledo-import en de LMS-voltooiing zijn nog niet in een echte proefcursus getest.
