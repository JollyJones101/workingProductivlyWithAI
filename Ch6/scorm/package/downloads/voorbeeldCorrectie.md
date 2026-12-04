# Voorbeeld · gecorrigeerd resultaat

Dit bestand toont het resultaat na de review. De student heeft elke bevinding eerst zelf gecontroleerd en daarna beslist. Niet elke suggestie is overgenomen.

## Beslissing per bevinding

| Bevinding | Beslissing | Reden | Controle |
| --- | --- | --- | --- |
| R1 · onbevestigde presentatie | Toegepast | De bron bevestigt datum, tijd en plaats niet. | Zin vervangen; bron opnieuw gelezen. |
| R2 · dode link | Toegepast | `presentatierichtlijnen.md` bestaat niet en de bron levert de inhoud niet. | `ls` toont geen doelbestand; link verwijderd. |
| R3 · archiefkopie | Toegepast | De archiefkopie is geen actuele bron. | Link verwijderd; actuele voorbereiding blijft. |
| R4 · dubbel in bord | Toegepast | Dezelfde taak en deadline staan al in de kolom. | Eén regel verwijderd; bord opnieuw gelezen. |
| R5 · verzonnen taak | Toegepast | De taak en de datum staan niet in de les. | Regel verwijderd; les opnieuw gelezen. |
| R6 · wijziging buiten scope | Toegepast | `To-do.md` mocht niet gewijzigd worden. | `git restore --source=HEAD~1 -- To-do.md`; `git status` gecontroleerd. |
| R7 · herhaalde afspraak | Niet toegepast | De inleiding vat samen, de lijst is naslag. Het is geen taakdubbel. | Beide passages naast de bron gelegd. |

Ik heb overwogen om `presentatierichtlijnen.md` aan te maken, maar dat niet gedaan. De bron levert de inhoud van die richtlijnen niet, dus een nieuwe notitie zou het probleem alleen verbergen.

## Gecorrigeerde studiefiche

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

Het feedbackoverleg is op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. Datum, tijd en plaats van de definitieve presentatie zijn niet bevestigd.

## Voorgestelde links

- [Lesnotities](lesnotities.md)
- [Voorbereiding feedbackoverleg](voorbereiding/overlegVoorbereiding.md)
```

## Gecorrigeerd bord

```markdown
# Bord · Groepspresentatie

Een Kanban-bord in Markdown. Elke kolom is een fase. Verplaats een taak door de regel naar een andere kolom te verplaatsen. Vink een taak af met `[x]` wanneer ze klaar is.

Afspraak: elke taak komt uit een lesnotitie of uit `To-do.md`. Voeg geen taak toe zonder bron.

## Te doen

- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.
- [ ] Verwerk na het overleg de gekozen feedback in de presentatie — deadline niet vermeld.
- [ ] Maak per dia een spreeknotitie van maximaal vijf steekwoorden — uiterlijk vrijdag 11 december 2026 om 17.00 uur.
- [ ] Oefen de volledige presentatie minstens één keer met een timer — deadline niet vermeld.

## Bezig

- [ ] Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument — uiterlijk dinsdag 8 december 2026 om 18.00 uur.

## Klaar

_Nog geen taken afgerond._

[Lesnotities](lesnotities.md)
```

## Wat de correctie aantoont

| Controle | Bewijs |
| --- | --- |
| Elke taak komt uit de bron | Vijf bordtaken. Drie komen in deze les voor, waaronder één taak die al in het bord stond. |
| Geen dubbel | «Lees de feedback» staat één keer in het bord. |
| Geen onbevestigde afspraak | De presentatie staat als open punt, niet als datum. |
| Alleen toegelaten bestanden | `git diff HEAD~1 -- To-do.md` is leeg vóór de correctiecommit. Het bestand is terug op de versie van vóór het agentresultaat. |
| Links bestaan en zijn relevant | Beide links openen een bestaande, actuele notitie. |

De correctie past de studiefiche en het bord aan en herstelt de eerdere versie van `To-do.md`. De reviewer rapporteert de bevindingen; jij voert de correcties uit.
