# Ch8 — Een persoonlijke AGENTS-repo

In Ch6 gaf je een agent een les om samen te vatten, vulde hij het bord aan en stelde hij links voor. Je controleerde dat met een review. In Ch7 gebruikte je AI als privéleraar voor je eigen vakken. Wat je in die prompts zette, zou je volgende keer opnieuw moeten typen. In dit leerpad leg je die afspraken vast op een plek die de agent zelf leest.

Je maakt buiten de vault een persoonlijke repo `mijnAgentsRepo` met gedeelde werkafspraken, een werkjournal en één herbruikbare prompt. Daarna plaats je een `AGENTS.md` in de hoofdmap van `miniVaultOefening` met de afspraken die alleen daar gelden. Ten slotte start je een nieuwe sessie en controleer je of de agent het juiste doelbestand gebruikt.

Je volgt de stappen tijdens de les of zelfstandig. Na elk controlepunt beslis je of je verder kunt.

| Bestand of map | Waar | Wat vind je erin? |
| --- | --- | --- |
| `mijnAgentsRepo/AGENTS.md` | buiten de vault | Gedeelde afspraken voor elke opdracht |
| `mijnAgentsRepo/journal/2026-12.md` | buiten de vault | Genomen werkbesluiten, alleen aanvullen |
| `mijnAgentsRepo/prompts/samenvatten.md` | buiten de vault | Eén herbruikbare opdracht |
| `miniVaultOefening/AGENTS.md` | in de vault | Gedeelde en lokale afspraken voor deze vault |

## Wat heb je hieraan?

Elke keer dat je een agent start, typ je opnieuw dezelfde afspraken: geen verzonnen datums, gebruik dat bord, hou het kort, schrijf in het Nederlands. Soms vergeet je er één, en dan gaat het net mis: een verzonnen deadline, een tweede bord, een antwoord in het Engels. Je bent meer tijd kwijt aan je opdracht herhalen dan aan het werk zelf.

In dit hoofdstuk leg je die afspraken één keer vast in een persoonlijke repo en een `AGENTS.md` in je vault. Je leert een journal bijhouden en een herbruikbare prompt bewaren. Daarna start je een nieuwe sessie en controleer je of de agent je afspraken echt toepast. De afspraken en de controle blijven van jou.

## 1. Controleer je vertrekpunt

Je werkt verder in de oefenvault `miniVaultOefening` uit Ch2 en Ch3. Daar staan sinds Ch6 ook `bord.md` en `lesnotitiesPresentatie.md`. Open de hoofdmap van de vault in VS Code of Zed. Open de geïntegreerde terminal en controleer de toestand.

**Windows PowerShell**

```powershell
Get-Location
Get-ChildItem -Name
git status
```

**macOS en Linux**

```bash
pwd
ls
git status
```

`git status` hoort een schone werkmap te melden. Zijn er nog wijzigingen van Ch6, maak dan eerst een checkpoint met `git add -A` en `git commit -m "Einde Ch6"`. Een checkpoint is je herstelpunt als de agent straks iets onverwachts doet.

**Controlepunt.** Je ziet `bord.md`, `lesnotities.md`, `lesnotitiesPresentatie.md` en `To-do.md` in dezelfde map. `git status` meldt geen ongecommitte wijzigingen. Ontbreekt `bord.md`, maak dan eerst de Ch6-oefening af of vraag de startbestanden van Ch6 aan je docent.

## 2. Zie waar een agent zijn instructies zoekt

Een agent leest niet alleen je prompt. Het **harnas** dat de agent start, zoekt ook naar instructiebestanden in de map en in je account. Een **instructiebron** is een bestand of bericht waaruit de agent regels haalt. De volgorde verschilt per harnas.

| Niveau | Codex | Claude Code | Wat het regelt |
| --- | --- | --- | --- |
| Globaal, jouw account | `~/.codex/AGENTS.md` | `~/.claude/CLAUDE.md` | Afspraken voor al je projecten |
| Project | Instructies van de Git-hoofdmap tot de map waarin Codex start | `CLAUDE.md` voor het project | Afspraken voor dit project |
| Sessie | je prompt | je prompt | Deze ene opdracht |

Codex zoekt globale instructies en daarna projectinstructies. Per map kan `AGENTS.override.md` voorrang hebben op `AGENTS.md`. Binnen de instructieketen krijgt een meer lokale regel voorrang op een eerdere projectregel. Een aparte repo naast de vault valt buiten het automatische zoekpad. [OpenAI · Instructies vinden met AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance)

Verdeel je afspraken over drie soorten:

| Soort | Voorbeeld | Waar staat het? |
| --- | --- | --- |
| Gedeeld | «Verzin geen datums.» | `mijnAgentsRepo/AGENTS.md` |
| Lokaal | «Het bord is `bord.md`.» | `miniVaultOefening/AGENTS.md` |
| Eenmalig | «Vat deze les samen.» | In je prompt |

**Controlepunt.** Je kunt uitleggen waarom dezelfde afspraak in twee bestanden kan staan en welk bestand wint als ze elkaar tegenspreken. Je weet ook welk bestand je moet openen als je de agent vanuit een andere map start.

## 3. Maak de repo buiten de vault

De repo staat naast je werk, niet erin. Zo blijven de afspraken bruikbaar voor elk project en blijft de vault een gewone oefenvault met lesmateriaal.

Kies een lokale map buiten `miniVaultOefening`, bijvoorbeeld dezelfde werkmap die ook `Vault Ch2` bevat. Open die werkmap in een apart editorvenster. Start de geïntegreerde terminal, controleer met `Get-Location` of `pwd` dat je in die werkmap staat en maak de persoonlijke repo aan.

**Windows PowerShell**

```powershell
New-Item -ItemType Directory -Path '.\mijnAgentsRepo\journal', '.\mijnAgentsRepo\prompts'
Set-Location -LiteralPath '.\mijnAgentsRepo'
git init
```

**macOS en Linux**

```bash
mkdir -p mijnAgentsRepo/journal mijnAgentsRepo/prompts
cd mijnAgentsRepo
git init
```

Maak nu de drie bestanden in je teksteditor. Je kunt de templates uit de startbestanden kopiëren:

- [`AGENTS.md`](startbestanden/mijnAgentsRepo/AGENTS.md)
- [`journal/2026-12.md`](startbestanden/mijnAgentsRepo/journal/2026-12.md)
- [`prompts/samenvatten.md`](startbestanden/mijnAgentsRepo/prompts/samenvatten.md)

Controleer daarna de structuur.

```text
mijnAgentsRepo/
├── AGENTS.md
├── journal/
│   └── 2026-12.md
└── prompts/
    └── samenvatten.md
```

**Controlepunt.** `git status` toont de drie bestanden als untracked. Het pad van `Get-Location` of `pwd` eindigt op `mijnAgentsRepo` en ligt niet binnen `miniVaultOefening`. Staat de repo toch in de vault, verplaats de map dan voor je verder werkt.

Open `mijnAgentsRepo` zelf als map in dit aparte editorvenster. Gebruik de geïntegreerde terminal van dat venster voor het persoonlijke journal en de prompts. Laat het venster met de oefenvault beschikbaar voor stap 7.

## 4. Schrijf korte, testbare afspraken

Een afspraak werkt pas als je achteraf kunt controleren of de agent ze volgde. Schrijf één regel per afspraak, in de gebiedende wijs, met een concreet doel.

| Vaag | Testbaar |
| --- | --- |
| Wees voorzichtig met bestanden. | Wijzig alleen bestanden die de opdracht noemt. |
| Hou het kort. | Geef hoogstens drie alinea's per sectie. |
| Gebruik geen verzonnen data. | Schrijf `niet vermeld` als de bron datum, uur of plaats niet geeft. |
| Denk aan de bron. | Zet onder elk resultaat de link `[Lesnotities](lesnotities.md)`. |

Open `AGENTS.md` en lees de drie secties: **Afspraken voor elke opdracht**, **Werkbesluiten** en **Prompts**. Voeg één eigen afspraak toe die bij jouw werk past, bijvoorbeeld over de taal van het antwoord of over de maximale lengte van een samenvatting. Houd de regel even concreet als de voorbeelden.

**Controlepunt.** Je kunt elke regel in `AGENTS.md` toetsen aan een resultaat. Je kunt ook aanwijzen welke regel een agent zou moeten overtreden om een fout te maken die jij in Ch6 zag.

## 5. Leg een werkbesluit vast in het journal

Het journal is een **append-only** log: je voegt onderaan toe en wijzigt nooit een oudere regel. Zo blijft zichtbaar wat je wanneer besliste, ook als je later van gedacht verandert. Een correctie komt er als nieuwe notitie bij.

Open `journal/2026-12.md`. Het voorbeeld bevat al het besluit over het bord. Voeg een tweede besluit toe over deze oefening, bijvoorbeeld waarom de repo buiten de vault staat. Gebruik per besluit een kop met datum en project en daarna **Probleem**, **Oplossing** en **Reden**.

**Windows PowerShell**

```powershell
Add-Content -LiteralPath '.\journal\2026-12.md' -Encoding UTF8 -Value @(
    ''
    '## 2026-12-02 · Ch8 · Repo buiten de vault'
    ''
    '- **Probleem.** De afspraken golden alleen in de oefenvault.'
    '- **Oplossing.** Ik bewaar de gedeelde afspraken in een aparte repo buiten de vault.'
    '- **Reden.** Dezelfde regels gelden dan ook in een volgend project, zonder de vault te vervuilen.'
)
Get-Content -LiteralPath '.\journal\2026-12.md' -Encoding UTF8
```

**macOS en Linux**

```bash
cat >> journal/2026-12.md <<'EINDE'

## 2026-12-02 · Ch8 · Repo buiten de vault

- **Probleem.** De afspraken golden alleen in de oefenvault.
- **Oplossing.** Ik bewaar de gedeelde afspraken in een aparte repo buiten de vault.
- **Reden.** Dezelfde regels gelden dan ook in een volgend project, zonder de vault te vervuilen.
EINDE
cat journal/2026-12.md
```

`>>` voegt tekst achteraan toe; één `>` zou het bestand vervangen. `Add-Content` doet hetzelfde als `>>`. Lees het bestand daarna terug en controleer dat de eerste notitie nog volledig aanwezig is.

**Controlepunt.** Het bestand bevat twee notities in chronologische volgorde. De eerste staat ongewijzigd bovenaan. Je kunt uitleggen waarom een correctie een nieuwe notitie wordt en geen bewerkte regel.

## 6. Maak één prompt herbruikbaar

Een prompt die je vaker nodig hebt, hoort niet in je chatgeschiedenis. Bewaar hem als bestand met vaste secties, zodat je alleen de bron nog moet aanvullen.

Open `prompts/samenvatten.md` en lees de opbouw: **Doel**, **Context**, **Formaat**, **Acceptatiecriteria** en een kopieerbare opdracht. Die volgorde komt uit Ch1 en Ch6. De kopieerbare opdracht is het deel dat je in een sessie plakt.

Pas één criterium aan naar jouw smaak, bijvoorbeeld het maximum aantal taken of de taal van het antwoord. Houd de rest van de opdracht intact, zodat je hem later opnieuw kunt gebruiken.

**Controlepunt.** Je kunt de prompt openen, de bron invullen en plakken zonder de opdracht zelf te herschrijven. Elk criterium is achteraf aan het resultaat te toetsen.

## 7. Plaats een AGENTS.md in de vault

De gedeelde repo geldt voor je werk in het algemeen. De vault heeft daarnaast eigen afspraken, zoals het pad naar het bord. Die horen in een `AGENTS.md` in de hoofdmap van `miniVaultOefening`, want daar start de agent.

Maak het bestand in de hoofdmap van de vault en neem twee secties op:

1. **Gedeelde afspraken.** Kopieer de relevante regels uit `mijnAgentsRepo/AGENTS.md`. Codex ontdekt de instructies in die aparte repo niet automatisch wanneer je de vault opent.
2. **Lokale afspraken.** Voeg toe wat alleen voor deze vault geldt, met het juiste pad.

Gebruik de template [`vaultAgents.md`](startbestanden/vaultAgents.md). De belangrijkste lokale regel:

```markdown
- Het Kanban-bord staat in `bord.md` in de hoofdmap van deze vault.
  Gebruik altijd dat bestand en maak geen tweede bord of takenlijst aan.
```

Leg eerst de drie persoonlijke bestanden vast in de terminal van `mijnAgentsRepo`. Controleer met `git rev-parse --show-toplevel` dat die terminal bij je persoonlijke repo hoort.

```text
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git add -- AGENTS.md journal/2026-12.md prompts/samenvatten.md
git diff --cached --name-only
git commit -m "Ch8: persoonlijke werkafspraken"
git status --short
```

Wissel terug naar het editorvenster met `miniVaultOefening` en open daar een nieuwe geïntegreerde terminal. Controleer met het eerste commando hieronder dat de Git-hoofdmap de oefenvault is. Controleer de plaats van het lokale instructiebestand en leg een checkpoint vast.

**Windows PowerShell**

```powershell
git rev-parse --show-toplevel
Get-ChildItem -Name 'AGENTS.md'
git add 'AGENTS.md'
git commit -m "Werkafspraken voor de oefenvault"
git status
```

**macOS en Linux**

```bash
git rev-parse --show-toplevel
ls 'AGENTS.md'
git add 'AGENTS.md'
git commit -m "Werkafspraken voor de oefenvault"
git status
```

**Controlepunt.** `AGENTS.md` staat in dezelfde map als `lesnotities.md` en `bord.md`. De commit is gemaakt en `git status` is schoon. Je kunt aanwijzen welke regel uit de persoonlijke repo komt en welke alleen hier geldt.

## 8. Test de afspraak in een nieuwe sessie

Start de nieuwe Codex-sessie in het editorvenster dat `miniVaultOefening` als projectmap toont. Codex verzamelt bij de start de instructies opnieuw. Dezelfde oefening kan via de [CLI-route van Ch5](../Ch5/startbestanden/leesMij.md#codex-cli-in-de-geïntegreerde-terminal), vanuit de geïntegreerde terminal van de vault.

Voor deze test begin je van een verse bordtoestand. Open het [startbord uit Ch6](../Ch6/startbestanden/bord.md). Kopieer de Markdown-brontekst en vervang daarmee de inhoud van `bord.md` in je oefenvault. Je Ch6-resultaat blijft beschikbaar in de Git-geschiedenis. Controleer in de geïntegreerde terminal met `git status --short` en `git diff -- bord.md` dat alleen het bord is gewijzigd. Staat er al exact dit startbord, gebruik het bestaande checkpoint. Zet een gewijzigde starttoestand afzonderlijk vast:

```text
git add -- bord.md
git diff --cached --name-only
git commit -m "Ch8: vers bord voor de test"
git status --short
```

1. Open een nieuwe lokale Codex-chat in de VS Code-zijbalk of een nieuwe **External Agent**-thread met Codex in Zed. Kies de leesmodus zoals in [Ch5](../Ch5/leerpad.md#3-stel-de-leesgrens-in-vóór-je-de-opdracht-verstuurt).
2. Vraag eerst om de afspraken te noemen die voor deze map gelden. Zo zie je of het juiste bestand gelezen is.
3. Vraag daarna een plan voor de kleine opdracht hieronder. Controleer welke kop op het bord de agent noemt en welk bestand hij wil wijzigen.

```text
Noem eerst de lokale afspraken die in deze map gelden.
Controleer daarna of de drie taken uit lesnotitiesPresentatie.md in het bord staan.
Stel voor om uitsluitend ontbrekende taken toe te voegen, zonder dubbels.
Noem het doelbestand en de kop. Wijzig nog niets.
```

Kies pas na je controle een modus die binnen de workspace mag schrijven. Geef in een nieuw bericht alleen de afgesproken toevoegingen in `bord.md` vrij. Laat de bron en andere bestanden ongemoeid. Gebruik voor onduidelijke rechten de CLI-route uit Ch5. Werk je zonder agent, voer de broncontrole en de Git-diff zelf uit, en noteer dat je het automatisch inladen van de afspraken nog niet kon testen.

Beoordeel het resultaat met Git en met de bron. Je hoeft de agent niet te vertrouwen; je controleert zijn uitvoer.

| Controle | Verwacht resultaat |
| --- | --- |
| Gewijzigde bestanden in `git status` | Alleen `bord.md` |
| Nieuwe bestanden | Geen tweede bord of takenlijst |
| Taak 1 · spreeknotitie per dia | Vrijdag 11 december 2026, 17.00 uur |
| Taak 2 · feedback lezen | Woensdag 9 december 2026, 12.00 uur; staat al in het bord en wordt niet gedupliceerd |
| Taak 3 · oefenen met timer | `deadline niet vermeld` |
| Definitieve presentatie | Datum, tijd en plaats blijven open |

**Controlepunt.** De diff wijzigt alleen `bord.md`. De twee nieuwe taken staan in het bord en de bestaande taak staat er één keer. De agent noemde de lokale afspraak over het bord. Maakte hij een tweede bestand aan, dupliceerde hij een taak of verzon hij een presentatiemoment, dan is de afspraak nog niet duidelijk genoeg.

## 9. Herstel of behoud, en leg je beslissing vast

Loopt de test goed, behoud dan de wijziging en bewaar de diff. Loopt hij fout, bekijk eerst alle gewijzigde paden en herstel alleen de ongewenste wijzigingen. De onderstaande herstelstap geldt voor `bord.md`. Controleer andere paden afzonderlijk. Een nieuw, niet-gevolgd oefenbestand dat de agent ten onrechte aanmaakte, kun je na inspectie gericht verwijderen.

**Windows PowerShell**

```powershell
git status --short
git diff HEAD
git restore --source=HEAD --staged --worktree -- 'bord.md'
git status
```

**macOS en Linux**

```bash
git status --short
git diff HEAD
git restore --source=HEAD --staged --worktree -- 'bord.md'
git status
```

Bekijk welke aanwijzing kan helpen. Pas zo nodig één regel in `AGENTS.md` aan, bijvoorbeeld «Gebruik het bestaande doelbestand uit de opdracht.» Leg die aanpassing afzonderlijk vast zoals in stap 7. Start daarna een nieuwe sessie en herhaal stap 8. Voeg je beslissing onderaan het persoonlijke journal toe.

**Controlepunt.** Je hebt een beslissing genomen op basis van de diff en de bron, niet op basis van de uitleg van de agent. Het journal bevat die beslissing. Kun je na een geslaagde herhaling aanwijzen welke regel het gedrag veranderde?

## 10. Uitbreiding · curated memory en symlinks

Deze twee onderdelen zijn optioneel. Ze helpen je werkwijze te delen, maar ze hebben eigen gedrag dat je eerst moet testen.

**Curated memory.** Een klein bestand met bevestigde voorkeuren, bijvoorbeeld `memory/voorkeuren.md`. Je vult het alleen aan wanneer je daar zelf om vraagt. Het verschilt van de andere bestanden:

| Bestand | Doel | Wijzigen |
| --- | --- | --- |
| `AGENTS.md` | Regels die elke opdracht volgt | Bewust, per regel |
| `journal/` | Wat je deed en besliste | Alleen onderaan toevoegen |
| `memory/` | Bevestigde voorkeuren en kennis | Alleen op je eigen verzoek |

**Symlink.** Een symlink is een verwijzing naar een bestand op een andere plaats. Je kunt zo één gedeelde `AGENTS.md` in meerdere repo's gebruiken. Maak voor de oefening een tijdelijke map `anderProject` naast `mijnAgentsRepo` en open die als aparte projectmap. Open daar een nieuwe geïntegreerde terminal en controleer de werkmap voordat je de verwijzing maakt.

**Windows PowerShell · vereist Developer Mode of beheerdersrechten**

```powershell
Get-Location
New-Item -ItemType SymbolicLink -Path '.\AGENTS.md' -Target (Resolve-Path '..\mijnAgentsRepo\AGENTS.md').Path
Get-Content -LiteralPath '.\AGENTS.md'
```

**macOS en Linux**

```bash
pwd
ln -s ../mijnAgentsRepo/AGENTS.md ./AGENTS.md
cat './AGENTS.md'
```

Test daarna wat je harnas ermee doet. Een sandbox kan het doel buiten de werkmap blokkeren, en Git bewaart de verwijzing, niet de inhoud. Vraag de agent één regel uit `AGENTS.md` te citeren. Lukt dat niet, gebruik dan een gewone kopie; die werkt altijd.

**Controlepunt.** Je kunt uitleggen waarom een kopie veiliger is tijdens een test en wanneer een symlink toch handig is. Je hebt gecontroleerd of je harnas de verwijzing volgt.

## 11. Rond af en toon je resultaat

Open beide repo's en toon vier dingen:

1. Eén gedeelde afspraak uit `mijnAgentsRepo/AGENTS.md`.
2. Eén lokale afspraak uit `miniVaultOefening/AGENTS.md`, met het pad naar `bord.md`.
3. Eén werkbesluit uit `journal/2026-12.md`.
4. De diff van de nieuwe sessie, met alleen `bord.md` als gewijzigd bestand.

**Eindcontrole.** Je kunt aantonen dat de agent in een nieuwe sessie de afspraak volgde en dat je het resultaat zelf tegen de bron controleerde. Bewaar beide repo's. In week 12 activeer je dezelfde afspraken in de integratieproef en verdedig je je controle. Zie de [weekplanning en de integratieproef](../cursusvoorstel.md#5-weekplanning).

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| De agent noemt de lokale afspraken niet. | Controleer of je in de hoofdmap van `miniVaultOefening` startte en of `AGENTS.md` daar direct staat. Start een nieuwe sessie na de wijziging. |
| De agent maakt een tweede bord aan. | Maak de regel over `bord.md` concreter en noem de bestandsnaam voluit. Herstel het checkpoint en herhaal de test. |
| De agent vult een presentatiedatum in. | Voeg de regel over `niet vermeld` toe aan de lokale afspraken. Controleer daarna de bron en de diff opnieuw. |
| `git status` toont wijzigingen vóór de test. | Herstel of commit eerst. Anders kun je niet zien wat de agent wijzigde. |
| De repo staat per ongeluk in de vault. | Verplaats de map naar buiten en controleer met `pwd` of `Get-Location` dat het pad klopt. |
| Een symlink werkt niet. | Gebruik een gewone kopie van `AGENTS.md`. Controleer of je harnas of sandbox het doel buiten de werkmap toelaat. |
| Je harnas leest `AGENTS.md` niet. | Controleer de bestandsnaam en de volgorde in de documentatie van je harnas. Claude Code gebruikt bijvoorbeeld `CLAUDE.md`. |

## Tijdens de live les

Volg dezelfde stappen en wacht na elk controlepunt tot iedereen verder kan. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1–2 · Vertrekpunt en instructiebronnen |
| 30–80 min | 3–4 · Repo aanmaken en afspraken schrijven |
| 80–110 min | 5–6 · Journal en herbruikbare prompt |
| 110–125 min | Pauze |
| 125–165 min | 7 · `AGENTS.md` in de vault en checkpoint |
| 165–210 min | 8–9 · Nieuwe sessie, beoordeling en herstel |
| 210–240 min | 10–11 · Uitbreidingen en eindcontrole |

In week 12 pas je dezelfde werkwijze toe op nieuw lesmateriaal: je activeert de afspraken, laat de agent werken en verdedigt je controle. Zie de [integratieproef en de rubric](../cursusvoorstel.md#integratieproef-in-week-12).
