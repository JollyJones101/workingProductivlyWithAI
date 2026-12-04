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

# Een persoonlijke AGENTS-repo

**Moet je je agent elke week opnieuw uitleggen hoe hij moet werken?**

<!-- Open met de vraag. Laat studenten terugdenken aan Ch6: welke zin uit hun prompt herhaalden ze elke keer? Hou de antwoorden bij voor de slotvraag. -->

---

## Wat je vorige week telkens herhaalde

- Wijzig alleen dit bestand.
- Verzin geen datums.
- Zet de taken op het bord.

**Vandaag zet je die zinnen op een plek die de agent zelf leest.**

<!-- Wijs erop dat een goede prompt nog geen afspraak is. Een afspraak geldt ook in de volgende sessie, zonder dat je ze opnieuw typt. -->

---

## Twee repo's, twee taken

| Waar | Wat het regelt |
| --- | --- |
| `mijnAgentsRepo` buiten de vault | Gedeelde afspraken, journal en prompts |
| `miniVaultOefening` in de vault | Alleen de afspraken voor deze oefenvault |

**De ene repo reist mee. De andere blijft bij het project.**

<!-- Laat de plaats van beide mappen zien in de bestandsbeheerder. De persoonlijke repo staat bewust buiten de vault, zodat ze niet met het lesmateriaal vermengd raakt. -->

---

## Waar zoekt een agent zijn instructies?

| Niveau | Codex | Claude Code |
| --- | --- | --- |
| Jouw account | `~/.codex/AGENTS.md` | `~/.claude/CLAUDE.md` |
| Project | Instructies van Git-hoofdmap tot startmap | `CLAUDE.md` voor het project |
| Sessie | je prompt | je prompt |

**Controleer de volgorde per versie in de documentatie.**

<!-- Verwijs naar agents.md en de Codex CLI-documentatie. Laat zien dat de bestandsnaam per harnas verschilt. Wie een ander harnas gebruikt, zoekt de eigen naam op. -->

---

## De dichtstbijzijnde regel wint

- De agent voegt de gevonden bestanden samen.
- Bij tegenspraak geldt het bestand het dichtst bij de werkmap.
- Start je buiten de vault, dan leest hij de vaultafspraken niet.

**Een persoonlijke repo naast de vault wordt niet automatisch gevonden.**

<!-- Dit is de kern van de test in stap 8. Laat studenten voorspellen wat er gebeurt als ze de agent in mijnAgentsRepo starten en naar de vault laten schrijven. -->

---

## Drie soorten afspraken

| Soort | Voorbeeld | Waar |
| --- | --- | --- |
| Gedeeld | Verzin geen datums. | `mijnAgentsRepo/AGENTS.md` |
| Lokaal | Het bord is `bord.md`. | `miniVaultOefening/AGENTS.md` |
| Eenmalig | Vat deze les samen. | In je prompt |

<!-- Laat studenten één eigen voorbeeld per soort opschrijven. Zo wordt duidelijk wat je niet in de prompt hoeft te herhalen. -->

---

## Maak de repo buiten de vault

```text
mijnAgentsRepo/
├── AGENTS.md
├── journal/
│   └── 2026-12.md
└── prompts/
    └── samenvatten.md
```

**Drie bestanden, elk met één taak.**

<!-- Volg stap 3 van Ch8/leerpad.md. Laat de map buiten miniVaultOefening aanwijzen voor iemand iets aanmaakt. -->

---

## Kort en testbaar

| Vaag | Testbaar |
| --- | --- |
| Wees voorzichtig met bestanden. | Wijzig alleen bestanden die de opdracht noemt. |
| Hou het kort. | Hoogstens drie alinea's per sectie. |
| Gebruik geen verzonnen data. | Schrijf `niet vermeld` als de bron het niet geeft. |

**Een afspraak die je niet kunt controleren, is geen afspraak.**

<!-- Laat studenten een vage regel uit hun eigen prompt omzetten. Toets de nieuwe regel aan een resultaat dat ze in Ch6 zagen. -->

---

## Eén regel, één controle

```markdown
- Het Kanban-bord staat in `bord.md` in de hoofdmap van deze vault.
  Gebruik altijd dat bestand en maak geen tweede bord aan.
```

**Welke fout uit Ch6 voorkomt deze regel?**

<!-- Verbind de regel met het tweede takenbestand dat de agent in Ch6 aanmaakte. Een goede afspraak noemt het doelbestand bij naam. -->

---

## Het journal is append-only

- Je voegt onderaan toe.
- Je wijzigt nooit een oudere regel.
- Een correctie komt er als nieuwe notitie bij.

**Zo blijft zichtbaar wat je wanneer besliste.**

<!-- Vergelijk met Git: het journal is een log, geen werkbestand. Laat zien dat `>>` toevoegt en `>` vervangt. -->

---

## Een werkbesluit in drie regels

- **Probleem** · Wat liep mis?
- **Oplossing** · Welke ingreep hielp?
- **Reden** · Waarom past die ingreep?

Met datum en project in de kop.

<!-- Laat studenten het besluit over het bord lezen. Vraag welke zin later het meest bruikbaar is als ze dezelfde fout opnieuw maken. -->

---

## Bewaar een prompt als bestand

| Sectie | Wat leg je vast? |
| --- | --- |
| Doel | Wat moet het resultaat doen? |
| Context | Welke bron mag gebruikt worden? |
| Formaat | Hoe ziet de uitvoer eruit? |
| Criteria | Waaraan toets je het resultaat? |

**`prompts/samenvatten.md` is de eerste.**

<!-- Volg stap 6. Laat de kopieerbare opdracht zien en wijs erop dat alleen de bron nog aangevuld moet worden. -->

---

## De vault heeft eigen afspraken

```markdown
## Lokale afspraken
- Het bord staat in `bord.md`.
- Nieuwe taken komen onder `## Te doen`.
- Schrijf `deadline niet vermeld` als de bron geen deadline geeft.
```

**Plaats dit in de hoofdmap van `miniVaultOefening`.**

<!-- Toon de template vaultAgents.md. Codex ontdekt de gedeelde regels in de afzonderlijke repo niet automatisch; neem de relevante regels op in de vault. -->

---

## Gedeeld kopiëren, lokaal toevoegen

1. Neem de relevante regels uit `mijnAgentsRepo/AGENTS.md` over.
2. Voeg toe wat alleen voor de vault geldt.
3. Noem het pad naar `bord.md` voluit.

**Eén bestand, twee herkomsten.**

<!-- Laat studenten aanwijzen welke regel uit welke repo komt. Dit is het bewijs dat ze het onderscheid tussen gedeeld en lokaal begrijpen. -->

---

## Checkpoint vóór de test

Ga terug naar het editorvenster van de oefenvault.

```text
git rev-parse --show-toplevel
git add AGENTS.md
git commit -m "Werkafspraken voor de oefenvault"
git status
```

**Zonder schone start kun je niet zien wat de agent wijzigde.**

<!-- Herhaal kort waarom een checkpoint uit Ch3 hier nodig is. De diff na de test is het eigenlijke bewijs. -->

---

## Nieuwe sessie, dezelfde vraag

Begin van een vers bord uit Ch6. Start Codex in VS Code of Zed in leesmodus.

```text
Noem eerst de lokale afspraken die in deze map gelden.
Controleer of de drie taken uit lesnotitiesPresentatie.md
in het bord staan. Stel alleen ontbrekende taken voor.
Noem het doelbestand en de kop. Wijzig nog niets.
```

**Geef de beoordeelde bordwijziging afzonderlijk vrij.**

<!-- Laat de sessie echt opnieuw starten. Een lopende sessie heeft de oude context al. Vraag de agent eerst de afspraken te noemen, zodat je ziet welk bestand gelezen is. -->

---

## Beoordeel met Git, niet met uitleg

| Controle | Verwacht |
| --- | --- |
| `git status` | Alleen `bord.md` gewijzigd |
| Nieuwe bestanden | Geen tweede bord |
| Taak 1 | Vrijdag 11 december 2026, 17.00 uur |
| Taak 2 | Woensdag 9 december 2026, 12.00 uur, één keer |
| Taak 3 | `deadline niet vermeld` |
| Presentatie | Datum, tijd en plaats open |

**De agent mag uitleggen. Jij controleert.**

<!-- Laat de diff zien en vergelijk met de bron. Wijs erop dat een overtuigende uitleg geen bewijs is. -->

---

## Fout in de uitvoer, fout in de instructie

```text
git restore -- bord.md
```

1. Herstel het checkpoint.
2. Maak de afspraak concreter.
3. Start een nieuwe sessie.
4. Herhaal de test.

**Leg daarna het besluit vast in het journal.**

<!-- Dit is de leerlus van het hoofdstuk. Laat zien dat je de instructie aanpast en niet het model de schuld geeft. -->

---

## Uitbreiding · curated memory

| Bestand | Doel | Wijzigen |
| --- | --- | --- |
| `AGENTS.md` | Regels voor elke opdracht | Bewust, per regel |
| `journal/` | Wat je deed en besliste | Alleen toevoegen |
| `memory/` | Bevestigde voorkeuren | Alleen op je verzoek |

**Memory is geen dagboek.**

<!-- Benadruk dat memory alleen op expliciete vraag wordt aangevuld. Het journal is voor voortgang, memory voor blijvende voorkeuren. -->

---

## Uitbreiding · symlink

```text
pwd
ln -s ../mijnAgentsRepo/AGENTS.md ./AGENTS.md
```

- Git bewaart de verwijzing, niet de inhoud.
- Een sandbox kan het doel buiten de werkmap blokkeren.
- Windows vraagt Developer Mode of beheerdersrechten.

**Test eerst of je harnas de verwijzing volgt.**

<!-- Laat de test zien: vraag de agent één regel te citeren. Werkt het niet, gebruik dan een gewone kopie. Een kopie is tijdens de oefening de veilige keuze. -->

---

## Toon je bewijs

- Eén gedeelde afspraak.
- Eén lokale afspraak met het pad naar `bord.md`.
- Eén werkbesluit uit het journal.
- De diff met alleen `bord.md`.

**Wie kan aanwijzen welke regel het gedrag veranderde?**

<!-- Laat studenten in duo's elkaars diff en journal lezen. Vraag per bewijsstuk waar het vandaan komt. -->

---

## Welke afspraak neem je mee naar week 12?

**Een afspraak die je kunt controleren, werkt ook in een nieuwe sessie.**

In de integratieproef activeer je dezelfde afspraken en verdedig je je controle.

<!-- Sluit af met de beginvraag. Laat één student een afspraak noemen die hij vorige week nog in elke prompt typte en nu in AGENTS.md bewaart. -->
