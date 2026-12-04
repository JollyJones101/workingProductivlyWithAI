---
marp: true
lang: nl
size: 16:9
paginate: true
theme: default
style: |
  section {
    background: #101f2a;
    color: #e7f0f3;
    font-family: system-ui, sans-serif;
    font-size: 34px;
    justify-content: center;
    padding: 68px 90px;
  }
  h1, h2 { color: #92edcd; line-height: 1.12; }
  h1 { font-size: 68px; }
  h2 { font-size: 55px; margin-bottom: 0.6em; }
  strong, a { color: #92edcd; }
  blockquote { color: #e7f0f3; border-left: 5px solid #92edcd; padding-left: 24px; }
  code { background: #233948; color: #e7f0f3; }
  pre { background: #233948 !important; color: #e7f0f3; padding: 20px; }
  pre code { background: transparent; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Geavanceerd prompten en review organiseren

**Hoe laat je een agent meer werk doen zonder zelf de controle te verliezen?**

<!-- Open met de vraag. In Ch5 was er één agent en één afgebakende wijziging. Vandaag zijn er drie deelresultaten en een tweede, onafhankelijke reviewer. Hou de antwoorden bij voor het slot. -->

---

## Twee weken, twee rollen

| Week 9 | Week 10 |
| --- | --- |
| Een agent voert uit | Een subagent reviewt |
| Jij controleert tegen de bron | Jij verifieert en beslist |

**Uitvoeren en reviewen zijn aparte opdrachten.**

<!-- Maak de tweedeling meteen duidelijk. Week 9 levert een eerste resultaat en een checkpoint. Week 10 levert een reviewverslag en een onderbouwde correctie. -->

---

## Eén les, drie deelresultaten

- **Studiefiche** · de lesinhoud en de taken
- **Bord** · de taken in Te doen, Bezig en Klaar
- **Links** · voorstellen naar bestaande notities

**Welk bestand mag de agent telkens wijzigen?**

<!-- Laat studenten eerst de drie resultaten benoemen. Een grotere opdracht wordt pas beheersbaar als je ze opsplitst en per deel een bestand afspreekt. -->

---

## Begin met een checkpoint

```bash
git status --short
git add lesnotitiesPresentatie.md bord.md reviewPrompt.md
git commit -m "Ch6: startbestanden toevoegen"
```

**Zonder baseline weet je niet wat de agent toevoegde.**

<!-- Toon de commit en de propere status. Noteer de korte hash. De reviewer heeft die baseline straks nodig om de diff te lezen. -->

---

## Lees de nieuwe les

| Taak | Deadline |
| --- | --- |
| Spreeknotitie per dia | Vrijdag 11 december 2026, 17.00 uur |
| Feedback lezen | Woensdag 9 december 2026, 12.00 uur |
| Oefenen met timer | Niet vermeld |

**Eén taak bestaat al.**

<!-- Laat studenten de tweede taak vergelijken met To-do.md en bord.md. De les herhaalt ze, maar dat maakt van de herhaling geen nieuwe taak. -->

---

## De les bevat twee valkuilen

- **Dubbel** · «Lees de feedback op je eigen voorstel» staat al in `To-do.md` en `bord.md`.
- **Dode link** · `presentatierichtlijnen.md` bestaat niet.

**Een herhaling in de les is geen nieuwe taak.**

<!-- Wijs de dubbele regel in het bord aan. Test de link met ls of Test-Path. De les levert de inhoud van de richtlijnen niet, dus een lege notitie lost niets op. -->

---

## Wat de les niet bevestigt

> Datum, tijd en plaats van de definitieve presentatie zijn nog niet bevestigd.

**Een open punt is geen invulveld.**

<!-- Dit is dezelfde controle als in Ch1. Laat studenten aanwijzen welke presentatiegegevens ontbreken en waarom de agent ze niet mag aanvullen. -->

---

## Splits de opdracht op

| Deelresultaat | Uitvoerder | Bestand |
| --- | --- | --- |
| Studiefiche | Uitvoerende agent | `studiefichePresentatie.md` |
| Bord bijwerken | Uitvoerende agent | `bord.md` |
| Review | Subagent | Geen, alleen lezen |
| Beslissing | Jij | Alle bestanden |

<!-- Laat per rij de uitvoerder en het bestand aanwijzen. De reviewer krijgt geen schrijfopdracht. De student beslist uiteindelijk. -->

---

## Bak de rollen af

- **Uitvoerende agent** · schrijft alleen in twee bestanden.
- **Reviewer** · leest en adviseert, wijzigt niets.
- **Jij** · verifieert en beslist.

**De reviewer is geen tweede uitvoerder.**

<!-- Een reviewer die zelf corrigeert, verliest zijn onafhankelijkheid. Laat studenten uitleggen waarom de review pas na het checkpoint start. -->

---

## Twee schrijfbare bestanden

| Mag wijzigen | Mag alleen lezen |
| --- | --- |
| `studiefichePresentatie.md` | `lesnotitiesPresentatie.md` |
| `bord.md` | `To-do.md`, `agenda.md` |

**`To-do.md` leest hij alleen om dubbels te herkennen.**

<!-- Laat de grens hardop herhalen. Een wijziging buiten de lijst is een bevinding, ook als de inhoud klopt. -->

---

## Een uitvoeringsprompt heeft meer nodig dan een doel

| Bouwsteen | Voorbeeld |
| --- | --- |
| Rol | Uitvoerende agent in deze vault |
| Context | De les als enige inhoudelijke bron |
| Grenzen | Alleen twee bestanden wijzigen |
| Criteria | Per resultaat één toetsbare eis |
| Werkwijze | Eerst plannen, dan schrijven |

<!-- Laat studenten per bouwsteen een eigen zin schrijven. Een criterium is toetsbaar als je het achteraf aan een bestand of regel kunt koppelen. -->

---

## Kies de context, niet alles

- **Bron** · `lesnotitiesPresentatie.md`
- **Bestaande taken** · `bord.md`
- **Dubbelcheck** · `To-do.md`, alleen lezen

**Meer context is niet automatisch beter.**

<!-- Te veel context maakt de opdracht onduidelijk en vergroot de kans dat de agent uit een oude notitie put. Laat studenten één bestand noemen dat bewust buiten de context blijft. -->

---

## Toon het verschil

Goed:

```text
- [ ] Oefen de volledige presentatie minstens één keer met een timer — deadline niet vermeld.
```

Fout:

```text
- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.
```

**Het tweede voorbeeld staat al in het bord.**

<!-- Een voorbeeld in de prompt is sterker dan een abstracte regel. Laat studenten zelf een goed en een fout voorbeeld toevoegen. -->

---

## Laat eerst plannen

Start Codex in de VS Code-zijbalk of als **External Agent** in Zed. Kies de leesmodus.

1. Welke taken voeg je toe?
2. Welke sla je over, en waarom?
3. Welke bestanden raak je aan?

**Geef de uitvoering pas vrij in een apart bericht.**

<!-- Het plan is het goedkoopste controlepunt. Je ziet dubbels en dode links vóór er iets geschreven is. Vraag expliciet naar de overgeslagen taak. -->

---

## Bekijk wat er echt veranderd is

```bash
git status --short
git diff --stat
git diff -- bord.md
```

`studiefichePresentatie.md` is nieuw: open het rechtstreeks.

**De diff is je eerste bewijs.**

<!-- Een nieuw bestand verschijnt niet in git diff. Laat studenten zowel de diff van het bord als het nieuwe bestand openen. -->

---

## Controleer tegen de bron

| Wat? | Verwachting |
| --- | --- |
| Taken | Drie, elk één keer |
| Deadlines | Twee datums, één keer «niet vermeld» |
| Presentatie | Geen bevestigde datum, tijd of plaats |
| Bord | Geen dubbel, geen verzonnen taak |
| Links | Doel bestaat en is relevant |

<!-- Laat studenten minstens één afwijking zelf vinden vóór de review. Wat ze zelf niet zeker weten, is precies de vraag voor de reviewer. -->

---

## Leg het resultaat vast

```bash
git add -A
git commit -m "Ch6: eerste agentresultaat"
```

**De reviewer krijgt een vaste diff.**

<!-- Corrigeer nog niets. De review beoordeelt het resultaat zoals het is. De correcties komen in een tweede commit. -->

---

# Onafhankelijk reviewen

**Week 10 · Een tweede paar ogen, met dezelfde criteria**

<!-- Start een subagent of een afzonderlijke Codex-sessie in leesmodus. De reviewer krijgt de bron, de bestanden, de diff en de criteria. -->

---

## Waarom een aparte sessie?

- De reviewer heeft het resultaat niet meegeschreven.
- Hij kent alleen de bron en de criteria.
- Zijn oordeel is een voorstel, geen bevel.

**Onafhankelijk betekent niet onfeilbaar.**

<!-- De scheiding voorkomt dat de reviewer het werk van de uitvoerder verdedigt. Ze maakt de review wel beperkter: hij ziet alleen wat je hem geeft. -->

---

## De reviewprompt

- **Rol** · onafhankelijke reviewer, alleen lezen
- **Input** · bron, gewijzigde bestanden, diff
- **Criteria** · zes toetsbare eisen
- **Output** · per bevinding vindplaats en herstelvoorstel

**Zonder criterium geen bruikbare bevinding.**

<!-- Laat studenten de template reviewPrompt.md aanvullen. De reviewer moet weten welk bestand, welke commit en welke criteria gelden. -->

---

## Zes criteria

1. Elke taak komt uit de bron.
2. Elke deadline komt uit de bron.
3. Geen onbevestigde datum, tijd of plaats.
4. Het bord heeft geen dubbels.
5. Elke link bestaat en is relevant.
6. Alleen de toegelaten bestanden zijn gewijzigd.

<!-- Laat per criterium een bestand of regel aanwijzen waaraan je het toetst. Een criterium dat je niet kunt toetsen, hoort niet in de lijst. -->

---

## Eén bevinding, zes velden

| Veld | Voorbeeld |
| --- | --- |
| ID en ernst | R4 · hoog |
| Vindplaats | `bord.md`, Te doen, regel 3 |
| Wat klopt niet | Dezelfde taak staat al op regel 1 |
| Bewijs | De taak staat ook in `To-do.md` |
| Herstel | Verwijder regel 3 |
| Criterium | 4 |

**Een vindplaats is een bestand én een regel.**

<!-- Zonder vindplaats kun je een bevinding niet verifiëren. Zonder herstelvoorstel kun je ze niet uitvoeren. Vraag beide expliciet. -->

---

## Verifieer elke bevinding zelf

1. Open de vindplaats.
2. Zoek de tegenhanger in de bron.
3. Bekijk de diff.
4. Oordeel: terecht, gedeeltelijk of onterecht.

**Een overtuigende review is nog geen bewijs.**

<!-- Laat studenten één bevinding in de klas voordoen. Ze openen het bestand, zoeken de bronregel en tonen de diff. Daarna pas beslissen. -->

---

## Beslis, met reden

| Bevinding | Beslissing | Reden |
| --- | --- | --- |
| Dubbel in bord | Toegepast | Zelfde taak en deadline |
| Herhaalde afspraak | Niet toegepast | Inleiding en naslag, geen taakdubbel |

**Niet elke suggestie is een correctie.**

<!-- Een afgewezen bevinding is geen fout van de reviewer. Je onderbouwt ze met de bron. Laat studenten één afwijzing verwoorden. -->

---

## Toon het eindresultaat

- De uitvoeringsprompt en de reviewprompt
- Het reviewverslag met vindplaatsen
- De einddiff en je beslissing

**Welke bevinding heb je zelf geverifieerd?**

<!-- Laat studenten in duo's één bevinding en één beslissing controleren. Vraag naar het bewijs, niet naar de overtuiging. -->

---

## Een review is een voorstel, geen bevel

Je laat uitvoeren, laat onafhankelijk controleren en beslist zelf met bewijs.

**Pas dezelfde werkwijze toe bij een pull request.**

<!-- Keer terug naar de openingsvraag. Laat iemand één moment tonen waarop de review iets vond dat de eigen controle miste, en één moment waarop de student een suggestie terecht afwees. -->

---

## Van issue naar lokale commit

- Eigen oefenrepo met fictieve bestanden
- Eén issue met één afgebakende wijziging
- Codex CLI of Claude Code werkt op `agent/open-punten`
- Jij controleert bron, branch en diff vóór de commit

<!-- Open het GitHub-leerpad, stap 1 en 2. Laat iedereen in de eigen terminal de branch en de diff aanwijzen. -->

---

## Van werkbranch naar concept-PR

1. Bekijk de remote en de PR-beschrijving.
2. Geef de push naar de werkbranch vrij.
3. Geef de concept-PR naar `main` apart vrij.
4. Controleer **Files changed** op GitHub.

<!-- Stap 3. Toon eerst de commando’s. Gebruik de eigen terminal als de agentsessie een publicatie niet afzonderlijk laat beoordelen. -->

---

## Geef toegang en bescherm `main`

- Een tijdelijk GitHub-token geeft `gh` toegang tot de oefenrepo.
- GitHub laat wijzigingen naar `main` via een pull request gaan.
- De agent pusht naar de werkbranch. Hij mag `main` als doel van de PR kiezen.

<!-- Gebruik githubToegang.md als verdieping. Toon de GitHub-regel en de gekozen tokenrechten. Toon nooit de tokenwaarde. -->

---

## Review en controleer opnieuw

- Een medestudent toetst de diff aan het issue en de bron.
- De correctie komt als tweede commit op dezelfde branch.
- Controleer de nieuwe diff en neem een besluit over de PR.

**Open daarna opnieuw je vault voor Ch7.**

<!-- Stappen 4 en 5. Laat een duo het verschil tussen de commit, de push en het samenvoegen aanwijzen. -->
