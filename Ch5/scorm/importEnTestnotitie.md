# Ch5 · Import- en testnotitie

## Pakket

- **Hoofdstuk:** Ch5 — Codex veilig gebruiken in je editor
- **Cursus-id:** `ch5CodexVeiligGebruiken`
- **Zip:** `Ch5/scorm/ch5CodexVeiligGebruikenScorm.zip`
- **Bron:** `Ch5/leerpad.md`, `Ch5/startbestanden/`, `Ch5/cursus/slides.md`
- **Inhoud:** `Ch5/scorm/package/assets/content.js`

## Wat het pakket bevat

- 11 stappen die de volgorde, prompts, waarschuwingen en controlepunten uit het leerpad volgen.
- Elke stap heeft minstens één controlepunt (selfcheck, single, multi, number of choiceReason), `xp: 10` en een badge.
- De eindcontrole heeft `xp: 50` en een badge.
- Vier inline SVG-schema's met `role="img"`, `title` en `desc`, via `SCORM_UI.fig(...)`.
- Kopieerbare prompts, Git-commando's en het procesbewijssjabloon via `SCORM_UI.copyBlock(...)`.
- Geen externe scripts of AI-API. Alleen officiële naslaglinks (OpenAI, Visual Studio Marketplace, Zed) als optionele verwijzing.

## Downloads in het pakket

| Bestand | Herkomst |
| --- | --- |
| `downloads/testbestandCh5.md` | los gekopieerd uit `Ch5/startbestanden/` |
| `downloads/voorbeeldSessie.md` | los gekopieerd uit `Ch5/startbestanden/` |
| `downloads/leesMij.md` | los gekopieerd uit `Ch5/startbestanden/` |
| `downloads/keuzeproef.zip` | zip van `Ch5/startbestanden/keuzeproef/` |
| `downloads/wegwerpmap.zip` | zip van `Ch5/startbestanden/wegwerpmap/` |

## Lokale controles

Uitgevoerd op 2026-12-04.

| Controle | Resultaat |
| --- | --- |
| `sh scorm/build.sh Ch5/scorm ch5CodexVeiligGebruiken "Codex veilig gebruiken in je editor" ch5CodexVeiligGebruikenScorm.zip` | Geslaagd; zip gebouwd. |
| `node scorm/test/run.js Ch5/scorm/package` | **PASS** — alle stappen, de eindcontrole, hervatten, foutfeedback en herkansing geslaagd. |
| `imsmanifest.xml` in de hoofdmap van de zip | Aanwezig. |
| Alle downloads in het manifest | Aanwezig: `keuzeproef.zip`, `leesMij.md`, `testbestandCh5.md`, `voorbeeldSessie.md`, `wegwerpmap.zip`. |
| Vrije tekst in `cmi.suspend_data` | Niet aanwezig; de test bevestigt dit. |
| Spellaag | Missiekaart, reeks-teller, bonus-XP, prestaties, confetti, level-upmelding en optionele baasuitdaging met eigen badge. |
| Baasuitdaging | `order`-, `match`- en `single`-opdrachten; automatisch beantwoord in de test en als **Verslagen** gemeld. |
| Bestaande cursusbestanden en gedeelde template/engine | Niet gewijzigd. |

## Nog te doen in Toledo Ultra

1. Importeer de zip als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een eerdere stap, voltooien en alle downloads.
4. Controleer of de vier SVG-schema's en de kopieerknoppen correct renderen in de Toledo-speler.
5. Controleer of de officiële naslaglinks openen in een nieuw tabblad en niet geblokkeerd worden.
6. Bevestig dat de badges en XP lokaal zichtbaar zijn en niet als LMS-score verschijnen.

## Open punten

- De werking van de eigen Codex-rechten (VS Code-extensie, Zed ACP of CLI) kan alleen in een live sessie met het lesaccount worden getoetst. Het pakket oefent de controle en verwijst zonder account naar de voorbeeldsessie.
- De definitieve weergave in Toledo Ultra is lokaal niet te testen; punt 4 en 5 hierboven blijven daarvoor open.
