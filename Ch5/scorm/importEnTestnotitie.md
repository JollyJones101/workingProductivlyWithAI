# Ch5 · Import- en testnotitie

## Pakket

- **Hoofdstuk:** Ch5 — Codex veilig gebruiken in je editor
- **Cursus-id:** `ch5CodexVeiligGebruiken`
- **Zip:** `Ch5/scorm/ch5CodexVeiligGebruikenScorm.zip`
- **Bron:** `Ch5/leerpad.md`, `Ch5/startbestanden/`, `Ch5/cursus/slides.md`
- **Inhoud:** `Ch5/scorm/package/assets/content.js`

## Wat het pakket bevat

Herwerkt op 2026-12-11 volgens `docs/ontwerpregels.md` (Jamie's feedback op Ch1).

- 7 stappen en een uitdaging als eindcontrole («De agent ging te ver»: vind drie niet-gevraagde wijzigingen in 15 minuten). Het leerpad heeft dezelfde 8 stappen.
- Elke stap opent met een **Opdracht** van genummerde handelingen, dan uitleg. Alleen oplossingen en hulp bij problemen staan ingeklapt.
- Twee routes, gekozen in stap 2: met een live agent (`chat`) of de oefenroute (`offline`). Per route toont de opdracht alleen de handelingen voor die route.
- Eén tot twee korte controles per stap; geen terugblikvragen. Geen `procesbewijs.md` meer: de student bewaart `agentWijziging.md`, een herbruikbare werkwijze voor Ch6 en Ch8.
- Bonus: workspace, sandbox, goedkeuring en jouw opdracht uit elkaar houden (`bucket`).
- Drie inline SVG-schema's met `role="img"`, `title` en `desc`.

## Downloads in het pakket

| Bestand | Herkomst |
| --- | --- |
| `downloads/testbestandCh5.md` | `Ch5/startbestanden/` |
| `downloads/voorbeeldSessie.md` | `Ch5/startbestanden/` |
| `downloads/leesMij.md` | `Ch5/startbestanden/` |
| `downloads/agentWijziging.md` | `Ch5/referentie/` |
| `downloads/keuzeproef.zip` | zip van `Ch5/startbestanden/keuzeproef/` |
| `downloads/wegwerpmap.zip` | zip van `Ch5/startbestanden/wegwerpmap/` |
| `downloads/uitdaging.zip` | zip van `Ch5/startbestanden/uitdaging/` (`voor/`, `naAgent/`, `vrijgave.md`) |

## Lokale controles

Uitgevoerd op 2026-12-11.

| Controle | Resultaat |
| --- | --- |
| `sh scorm/build.sh Ch5/scorm ch5CodexVeiligGebruiken "Codex veilig gebruiken in je editor" ch5CodexVeiligGebruikenScorm.zip` | Geslaagd; zip gebouwd. |
| `node scorm/test/run.js Ch5/scorm/package` | **PASS** — alle stappen, routekeuze, eindcontrole, bonus, hervatten, foutfeedback en herkansing. |
| Weergave in Chromium (Playwright) | Geen consolefouten. |
| Gedeelde template en engine | Niet gewijzigd. |

## Nog te doen in Toledo Ultra

1. Importeer de zip als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een eerdere stap, voltooien en alle downloads.
4. Controleer of de drie SVG-schema's en de kopieerknoppen correct renderen in de Toledo-speler.
5. Controleer of de officiële naslaglinks openen in een nieuw tabblad en niet geblokkeerd worden.
6. Bevestig dat de badges en XP lokaal zichtbaar zijn en niet als LMS-score verschijnen.

## Open punten

- De werking van de eigen Codex-rechten (VS Code-extensie, Zed ACP of CLI) kan alleen in een live sessie met het lesaccount worden getoetst. Het pakket oefent de controle en verwijst zonder account naar de voorbeeldsessie.
- De definitieve weergave in Toledo Ultra is lokaal niet te testen; punt 4 en 5 hierboven blijven daarvoor open.
