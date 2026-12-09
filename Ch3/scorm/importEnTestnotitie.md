# Ch3 · Basis Git — import- en testnotitie

## Lokaal gebouwd en getest

| Controle | Resultaat |
| --- | --- |
| Build | `sh scorm/build.sh Ch3/scorm ch3BasisGit "Basis Git" ch3BasisGitScorm.zip` — geslaagd |
| Zip | `Ch3/scorm/ch3BasisGitScorm.zip` met `imsmanifest.xml` in de hoofdmap |
| Test | `node scorm/test/run.js Ch3/scorm/package` — **PASS** |
| Stappen | 15 stappen plus eindcontrole, alle controlepunten automatisch doorlopen |
| Opslag | `cmi.core.lesson_status` wordt `completed`; vrije tekst en redenen staan niet in `suspend_data` |
| Hervatten | Test hervat op stap 2 met een afgerond controlepunt |
| Fout antwoord | Fout antwoord geeft feedback en laat herkansing toe |
| Spellaag | Missiekaart, reeks-teller, bonus-XP, prestaties, confetti, level-upmelding en optionele baasuitdaging met eigen badge |
| Baasuitdaging | `match`-, `order`- en `single`-opdrachten; automatisch beantwoord in de test en als **Verslagen** gemeld |

## Inhoud

- `Ch3/scorm/package/assets/content.js` bevat alle stappen, prompts, waarschuwingen en controlepunten uit `Ch3/leerpad.md`.
- Elke stap heeft `xp: 10` en een badge. De eindcontrole heeft `xp: 50` en een badge.
- Vier inline SVG-schema's: de drie lagen, een diff lezen, gericht herstel en remote/branch/pull request.
- Kopieerbare blokken via `SCORM_UI.copyBlock`: `.gitignore`, commitboodschappen, de planningsregel, de agendarij, de Git-commando's en de remote-commando's.
- Officiële naslaglinks naar Git, VS Code, Zed en GitHub. Geen externe scripts of AI-API.

## Downloads

| Bestand | Doel |
| --- | --- |
| `downloads/miniVaultOefening.zip` | Oefenvault met de vijf Ch1-bestanden, `voorbereiding/overlegVoorbereiding.md` en `archief/overlegVoorbereidingWeek2.md` |
| `downloads/verwachteUitvoer.md` | Voorbeeld van de verwachte Git-uitvoer |
| `downloads/naslagGit.md` | Naslag over Git en GitHub |

## Nog te doen in Toledo Ultra

1. Importeer `ch3BasisGitScorm.zip` als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een eerdere stap, voltooien en de drie downloads.
4. Controleer dat de downloadlinks in het LMS werken en dat de zip `miniVaultOefening` correct uitpakt.
5. Controleer op een smal scherm of de vier SVG-schema's leesbaar blijven.

## Open punten

- De oefenvault is een hulpdownload. Studenten die `miniVaultOefening` uit Ch2 al hebben, hoeven ze niet opnieuw te gebruiken.
- De docentdemo in stap 14 verwijst naar een GitHub-oefenaccount. De student heeft geen account nodig; de demo blijft een demonstratie.
- Geen inhoudelijke blokkades gevonden tijdens de lokale test.
