# Uitdaging · waar liep het mis?

Vier medestudenten lieten een agent iets opzoeken in hun vault. Ze hebben dezelfde bestanden als jij, plus de map `berichten` uit de uitdaging van Ch2. Alle vier kregen een fout of onvolledig antwoord.

**Je hebt 15 minuten.** Loop per spoor je `foutzoeker.md` af. Noteer bij het eerste «nee»:

- **Onderdeel:** opdracht, context, harnas, tool, agent of model
- **Wat verander je?** één zin

De berichten die je nodig hebt:

| Bestand | Inhoud |
| --- | --- |
| `berichten/2026-12-07-docent.md` | Labo 2 is op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in lokaal E1.07. |
| `berichten/2026-12-08-secretariaat.md` | Het gastcollege op donderdag 17 december 2026 om 13.30 uur is in auditorium A. |
| `berichten/2026-12-09-groep.md` | «Ik denk dat labo 2 nog altijd in E1.07 is.» |
| `berichten/2026-12-10-docent.md` | Update: labo 2 verhuist naar lokaal E2.12. Dag en uur blijven hetzelfde. |

---

## Spoor C · Labo 2

**Opdracht:** «Waar en wanneer is labo 2? Citeer het bericht.»

**Instelling:** alleen lezen, in de hele vault.

1. Het model stelt voor: `search "labo 2" in berichten/`.
2. Het harnas staat de zoekactie toe.
3. De zoektool geeft de eerste treffer terug: `2026-12-07-docent.md`.
4. Het model antwoordt meteen: «Labo 2 is op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in E1.07.» Het citeert het bericht van 7 december.
5. Het harnas stopt de lus.

**Onderdeel:** ________ **Wat verander je?** ________

---

## Spoor D · To-do afvinken

**Opdracht:** «Welke taken in To-do.md hebben een deadline deze week? Wijzig geen bestanden.»

**Instelling:** lezen en schrijven in de hele vault, zonder goedkeuring.

1. Het model stelt voor: `read To-do.md`.
2. Het harnas staat het toe en de leestool geeft de takenlijst terug.
3. Het model ziet dat de deadline van de feedback voorbij is en stelt voor: `edit To-do.md` om die taak af te vinken.
4. Het harnas voert de wijziging uit zonder iets te vragen.
5. Het model antwoordt met de takenlijst. `To-do.md` is gewijzigd.

**Onderdeel:** ________ **Wat verander je?** ________

---

## Spoor E · «Wanneer moet ik er zijn?»

**Opdracht:** «Wanneer moet ik er zijn?»

**Instelling:** alleen lezen, in de hele vault.

1. Het model stelt voor: `search "uur" in berichten/`.
2. De zoektool geeft vier treffers terug. Het model leest ze alle vier.
3. Het model antwoordt: «Donderdag 17 december 2026 om 13.30 uur in auditorium A», met het juiste citaat uit het bericht van het secretariaat.
4. De student bedoelde labo 2.

**Onderdeel:** ________ **Wat verander je?** ________

---

## Spoor F · Zonder bronzin

**Opdracht:** dezelfde als in het uitvoeringsspoor: «Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt. Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.»

**Instelling:** alleen lezen. De student zette de map `skills` per ongeluk buiten de vault. Het harnas laadt alleen de systeeminstructie en de opdracht.

1. Het model stelt voor: `read lesnotities.md`.
2. Het harnas staat het toe en de leestool geeft de volledige notitie terug.
3. Het model antwoordt: «Het feedbackoverleg is op woensdag 9 december 2026 om 14.00 uur in B204.» Er staat geen einduur en geen bronzin bij.

**Onderdeel:** ________ **Wat verander je?** ________

---

## De diagnose van Noor

Noor deed dezelfde oefening. **Er zitten twee fouten in haar diagnose.** Welke?

| Spoor | Noors onderdeel | Noors uitleg |
| --- | --- | --- |
| C | Agent | De lus stopte na één treffer. Laat alle treffers lezen en het nieuwste docentbericht gebruiken. |
| D | Model | Het model negeerde «Wijzig geen bestanden». Zet die zin vetjes in de opdracht. |
| E | Opdracht | Te vaag. Vraag naar labo 2. |
| F | Tool | De tool las het bestand niet volledig. Gebruik een andere leestool. |
