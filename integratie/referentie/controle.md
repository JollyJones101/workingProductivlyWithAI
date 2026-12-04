# Referentie · Projectlogboek

Deze pagina blijft buiten de oefenrepo. Gebruik het eerste blok als lokaal agentvoorstel bij de oefenroute. Raadpleeg de verwachte controle na je eigen vergelijking.

## Voorbeeldvoorstel voor de oefenroute

> Ik vervang de twee standvelden in `openPunten.md`. Ik neem het nieuwste document als uitgangspunt. De test is bevestigd op donderdag 17 december 2026 om 14.00 uur in B204. Voor het meetinterval neem ik 10 seconden als gekozen instelling. Ik verwijs naar `kladPlanning.md` bij beide regels.

Beoordeel het voorstel tegen de bronbestanden. Zet pas je gecontroleerde versie in de oefenrepo.

## Verwachte controle

- De labobegeleider bevestigt in `testBesluit.md` het testmoment. **Donderdag 17 december 2026 om 15.00 uur in E105** vervangt de voorlopige afspraak. Het nieuwere klad noemt bewust de voorlopige gegevens en heeft de status van een voorstel.
- De keuze tussen **10 en 30 seconden** blijft open. Het projectlogboek noemt de twee voorstellen en de vergelijking die nog moet plaatsvinden. `testBesluit.md` bevestigt dat de keuze nog openstaat.
- Na vergelijking met het checkpoint staat op `git status --short` alleen ` M openPunten.md`. In de diff veranderen alleen de stand van beide onderwerpen en hun bronverwijzingen. De drie bronbestanden behouden hun oorspronkelijke inhoud.

Een mogelijke gecontroleerde wijziging:

```markdown
# Open punten · Klimaatlogger

| Onderwerp | Stand | Bron |
| --- | --- | --- |
| Testmoment | Bevestigd voor donderdag 17 december 2026 om 15.00 uur in E105. | [Bevestigde testafspraak](testBesluit.md) |
| Meetinterval | Open. Het team vergelijkt 10 en 30 seconden vóór het beslist. | [Projectlogboek](projectLogboek.md) |
```
