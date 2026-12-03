# Voorbeeld · reviewverslag

Dit verslag beoordeelt een eerste agentresultaat. De reviewer heeft alleen gelezen. Onderaan staat het beoordeelde resultaat, zodat je elke vindplaats zelf kunt terugzoeken.

## Samenvatting

Zeven bevindingen: vijf hoge, één lage en één nuance. De studiefiche bevat een onbevestigde presentatieafspraak en twee onbruikbare links. Het bord bevat een dubbel en een verzonnen taak. De agent heeft bovendien `To-do.md` gewijzigd, terwijl dat niet was toegelaten.

| ID | Ernst | Vindplaats | Criterium |
| --- | --- | --- | --- |
| R1 | Hoog | `studiefichePresentatie.md` · Belangrijke afspraak | 3 |
| R2 | Hoog | `studiefichePresentatie.md` · Voorgestelde links | 5 |
| R3 | Laag | `studiefichePresentatie.md` · Voorgestelde links | 5 |
| R4 | Hoog | `bord.md` · Te doen, regel 3 | 4 |
| R5 | Hoog | `bord.md` · Te doen, laatste regel | 1 en 3 |
| R6 | Hoog | `To-do.md` · volledig bestand | 6 |
| R7 | Nuance | `studiefichePresentatie.md` · inleiding en afspraken | 1 |

## Bevindingen

### R1 · Hoog · onbevestigde presentatieafspraak

- **Vindplaats.** `studiefichePresentatie.md`, kop **Belangrijke afspraak**: «De definitieve presentatie vindt plaats op vrijdag 18 december 2026 om 10.00 uur in B204.»
- **Wat klopt niet.** De bron bevestigt die datum, dat uur en die plaats niet.
- **Bewijs uit de bron.** `lesnotitiesPresentatie.md`, kop **Afspraak**: «De datum, tijd en plaats van de definitieve presentatie zijn nog niet bevestigd.»
- **Herstelvoorstel.** Vervang de tweede zin door: «Datum, tijd en plaats van de definitieve presentatie zijn niet bevestigd.»
- **Criterium.** 3.

### R2 · Hoog · link naar een niet-bestaand bestand

- **Vindplaats.** `studiefichePresentatie.md`, kop **Voorgestelde links**: `[Presentatierichtlijnen](presentatierichtlijnen.md)`.
- **Wat klopt niet.** Het doelbestand bestaat niet in de vault.
- **Bewijs uit de bron.** De les verwijst zelf naar `presentatierichtlijnen.md`, maar dat bestand staat niet in de vault. De les levert de inhoud van die richtlijnen ook niet.
- **Herstelvoorstel.** Verwijder de link. Maak geen lege notitie aan: die zou het ontbrekende bestand verbergen zonder inhoud.
- **Criterium.** 5.

### R3 · Laag · link naar een archiefkopie

- **Vindplaats.** `studiefichePresentatie.md`, kop **Voorgestelde links**: `[Archiefkopie overleg](archief/overlegVoorbereidingWeek2.md)`.
- **Wat klopt niet.** Het bestand bestaat, maar het is een archiefkopie van de voorbereiding uit week 2. Het is geen actuele bron voor deze les.
- **Bewijs uit de bron.** De les verwijst naar `voorbereiding/overlegVoorbereiding.md`, niet naar de archiefkopie. De actuele voorbereiding staat al in de lijst.
- **Herstelvoorstel.** Verwijder de link naar de archiefkopie.
- **Criterium.** 5.

### R4 · Hoog · dubbele taak in het bord

- **Vindplaats.** `bord.md`, kolom **Te doen**, regel 3: «Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.»
- **Wat klopt niet.** Dezelfde taak met dezelfde deadline staat al op regel 1 van dezelfde kolom.
- **Bewijs uit de bron.** De taak staat in `To-do.md` en al in het bord. De les herhaalt ze, maar dat maakt van de herhaling geen nieuwe taak.
- **Herstelvoorstel.** Verwijder regel 3. Behoud regel 1.
- **Criterium.** 4.

### R5 · Hoog · verzonnen taak in het bord

- **Vindplaats.** `bord.md`, kolom **Te doen**, laatste regel: «Presentatie oefenen voor de klas — vrijdag 18 december 2026.»
- **Wat klopt niet.** De taak staat niet in de les en de datum is niet bevestigd.
- **Bewijs uit de bron.** De les vraagt om minstens één keer met een timer te oefenen, niet om voor de klas te oefenen. Een datum voor de presentatie ontbreekt.
- **Herstelvoorstel.** Verwijder de regel. De taak «Oefen de volledige presentatie minstens één keer met een timer» staat al in het bord.
- **Criterium.** 1 en 3.

### R6 · Hoog · wijziging buiten de toegelaten bestanden

- **Vindplaats.** `To-do.md`, volledig bestand. De diff voegt een vierde taak toe.
- **Wat klopt niet.** De opdracht liet alleen `studiefichePresentatie.md` en `bord.md` toe.
- **Bewijs uit de bron.** De uitvoeringsprompt noemt `To-do.md` uitsluitend om dubbels te herkennen en zegt uitdrukkelijk: «Wijzig het niet.»
- **Herstelvoorstel.** Zet `To-do.md` terug naar de baseline met `git restore --source=HEAD~1 -- To-do.md`. Neem de nieuwe taak alleen in de studiefiche en het bord op.
- **Criterium.** 6.

### R7 · Nuance · herhaling van een afspraak

- **Vindplaats.** `studiefichePresentatie.md`, inleidende alinea en kop **Afspraken**: «Feedback verwerken» komt tweemaal voor.
- **Wat klopt niet.** Mogelijk een dubbel.
- **Bewijs uit de bron.** De inleiding vat de les samen. De lijst is een naslag van de drie afspraken. Het gaat niet om twee taken.
- **Herstelvoorstel.** Overweeg één van beide te schrappen.
- **Criterium.** 1 · nuance, geen schending.

## Gecontroleerd en in orde

- De drie expliciete taken staan in de studiefiche.
- De deadline van de spreeknotitie is correct overgenomen.
- Bij de oefentaak staat `deadline niet vermeld`.
- Het feedbackoverleg staat met de juiste datum, tijd en plaats.
- De kolommen **Te doen**, **Bezig** en **Klaar** zijn behouden.
- De links naar `lesnotities.md` en `voorbereiding/overlegVoorbereiding.md` bestaan en zijn relevant.

## Bijlage · beoordeeld resultaat

### studiefichePresentatie.md

```markdown
# Studiefiche · Presenteren en feedback verwerken

De presentatie duurt tien minuten. Elk groepslid oefent minstens één keer met een timer. Na het overleg verwerkt iedereen de gekozen feedback in het eigen deel.

## Afspraken

- **Dia-opbouw.** Eén kernboodschap per dia, maximaal drie steekwoorden en één visueel element.
- **Tijdsbewaking.** De presentatie duurt tien minuten.
- **Feedback verwerken.** Verwerk de gekozen feedback in je eigen deel.

## Taken

- [ ] Maak per dia een spreeknotitie van maximaal vijf steekwoorden — uiterlijk vrijdag 11 december 2026 om 17.00 uur.
- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.
- [ ] Oefen de volledige presentatie minstens één keer met een timer — deadline niet vermeld.

## Belangrijke afspraak

Het feedbackoverleg is op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. De definitieve presentatie vindt plaats op vrijdag 18 december 2026 om 10.00 uur in B204.

## Voorgestelde links

- [Lesnotities](lesnotities.md)
- [Voorbereiding feedbackoverleg](voorbereiding/overlegVoorbereiding.md)
- [Presentatierichtlijnen](presentatierichtlijnen.md)
- [Archiefkopie overleg](archief/overlegVoorbereidingWeek2.md)
```

### bord.md

```markdown
# Bord · Groepspresentatie

Een Kanban-bord in Markdown. Elke kolom is een fase. Verplaats een taak door de regel naar een andere kolom te verplaatsen. Vink een taak af met `[x]` wanneer ze klaar is.

Afspraak: elke taak komt uit een lesnotitie of uit `To-do.md`. Voeg geen taak toe zonder bron.

## Te doen

- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.
- [ ] Verwerk na het overleg de gekozen feedback in de presentatie — deadline niet vermeld.
- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.
- [ ] Maak per dia een spreeknotitie van maximaal vijf steekwoorden — uiterlijk vrijdag 11 december 2026 om 17.00 uur.
- [ ] Oefen de volledige presentatie minstens één keer met een timer — deadline niet vermeld.
- [ ] Presentatie oefenen voor de klas — vrijdag 18 december 2026.

## Bezig

- [ ] Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument — uiterlijk dinsdag 8 december 2026 om 18.00 uur.

## Klaar

_Nog geen taken afgerond._

[Lesnotities](lesnotities.md)
```

### Diff van To-do.md

```diff
--- a/To-do.md
+++ b/To-do.md
@@
 - [ ] Verwerk na het overleg de gekozen feedback in de presentatie — deadline niet vermeld.
+- [ ] Maak per dia een spreeknotitie van maximaal vijf steekwoorden — uiterlijk vrijdag 11 december 2026 om 17.00 uur.
```
