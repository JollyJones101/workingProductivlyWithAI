# Ch7 — Een persoonlijke AGENTS-repo

In Ch6 gaf je een agent een les om samen te vatten, vulde hij het bord aan en stelde hij links voor. Je controleerde dat met een review. Wat je toen in de prompt zette, zou je volgende week opnieuw moeten typen. In dit leerpad leg je die afspraken vast op een plek die de agent zelf leest.

Je maakt buiten de vault een persoonlijke repo `mijnAgentsRepo` met gedeelde werkafspraken, een werkjournal en één herbruikbare prompt. Daarna plaats je een `AGENTS.md` in de hoofdmap van `miniVaultCli` met de afspraken die alleen daar gelden. Ten slotte start je een nieuwe sessie en controleer je of de agent het juiste doelbestand gebruikt.

Je volgt de stappen tijdens de les of zelfstandig. Na elk controlepunt beslis je of je verder kunt.

| Bestand of map | Waar | Wat vind je erin? |
| --- | --- | --- |
| `mijnAgentsRepo/AGENTS.md` | buiten de vault | Gedeelde afspraken voor elke opdracht |
| `mijnAgentsRepo/journal/2026-12.md` | buiten de vault | Genomen werkbesluiten, alleen aanvullen |
| `mijnAgentsRepo/prompts/samenvatten.md` | buiten de vault | Eén herbruikbare opdracht |
| `miniVaultCli/AGENTS.md` | in de vault | Gedeelde en lokale afspraken voor deze vault |

## 1. Controleer je vertrekpunt

Je werkt verder in de oefenvault `miniVaultCli` uit Ch2 en Ch3. Daar staan sinds Ch6 ook `bord.md` en `lesnotitiesPresentatie.md`. Open de terminal in de hoofdmap van de vault en controleer de toestand.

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

| Niveau | Codex CLI | Claude Code | Wat het regelt |
| --- | --- | --- | --- |
| Globaal, jouw account | `~/.codex/AGENTS.md` | `~/.claude/CLAUDE.md` | Afspraken voor al je projecten |
| Project | `AGENTS.md` in de werkmap en in bovenliggende mappen tot de repo-root | `CLAUDE.md` op dezelfde plaatsen | Afspraken voor dit project |
| Sessie | je prompt | je prompt | Deze ene opdracht |

Het harnas voegt de gevonden bestanden samen. Bij tegenspraak geldt de regel uit het bestand dat het dichtst bij je werkmap staat. Een `AGENTS.md` in de vault heeft dus geen effect als je de agent buiten de vault start. Controleer de exacte volgorde en bestandsnamen per versie in de documentatie van je harnas: [AGENTS.md](https://agents.md/) en [Codex CLI](https://developers.openai.com/codex/cli/).

Verdeel je afspraken over drie soorten:

| Soort | Voorbeeld | Waar staat het? |
| --- | --- | --- |
| Gedeeld | «Verzin geen datums.» | `mijnAgentsRepo/AGENTS.md` |
| Lokaal | «Het bord is `bord.md`.» | `miniVaultCli/AGENTS.md` |
| Eenmalig | «Vat deze les samen.» | In je prompt |

**Controlepunt.** Je kunt uitleggen waarom dezelfde afspraak in twee bestanden kan staan en welk bestand wint als ze elkaar tegenspreken. Je weet ook welk bestand je moet openen als je de agent vanuit een andere map start.

## 3. Maak de repo buiten de vault

De repo staat naast je werk, niet erin. Zo blijven de afspraken bruikbaar voor elk project en blijft de vault een gewone oefenvault met lesmateriaal.

Kies een map buiten `miniVaultCli`, bijvoorbeeld je documentenmap. Maak de repo en de twee submappen aan.

**Windows PowerShell**

```powershell
Set-Location -LiteralPath "$HOME\Documents"
New-Item -ItemType Directory -Path '.\mijnAgentsRepo\journal', '.\mijnAgentsRepo\prompts'
Set-Location -LiteralPath '.\mijnAgentsRepo'
git init
```

**macOS en Linux**

```bash
cd ~/Documents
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

**Controlepunt.** `git status` toont de drie bestanden als untracked. Het pad van `Get-Location` of `pwd` eindigt op `mijnAgentsRepo` en ligt niet binnen `miniVaultCli`. Staat de repo toch in de vault, verplaats de map dan voor je verder werkt.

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
    '## 2026-12-02 · Ch7 · Repo buiten de vault'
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

## 2026-12-02 · Ch7 · Repo buiten de vault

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

De gedeelde repo geldt voor je werk in het algemeen. De vault heeft daarnaast eigen afspraken, zoals het pad naar het bord. Die horen in een `AGENTS.md` in de hoofdmap van `miniVaultCli`, want daar start de agent.

Maak het bestand in de hoofdmap van de vault en neem twee secties op:

1. **Gedeelde afspraken.** Kopieer de relevante regels uit `mijnAgentsRepo/AGENTS.md`. Een kopie is hier bewust: de agent leest alleen bestanden binnen zijn werkmap.
2. **Lokale afspraken.** Voeg toe wat alleen voor deze vault geldt, met het juiste pad.

Gebruik de template [`vaultAgents.md`](startbestanden/vaultAgents.md). De belangrijkste lokale regel:

```markdown
- Het Kanban-bord staat in `bord.md` in de hoofdmap van deze vault.
  Gebruik altijd dat bestand en maak geen tweede bord of takenlijst aan.
```

Controleer daarna de plaats van het bestand en leg een checkpoint vast. Zo zie je straks in de diff alleen wat de agent wijzigde.

**Windows PowerShell**

```powershell
Get-ChildItem -Name 'AGENTS.md'
git add 'AGENTS.md'
git commit -m "Werkafspraken voor de oefenvault"
git status
```

**macOS en Linux**

```bash
ls 'AGENTS.md'
git add 'AGENTS.md'
git commit -m "Werkafspraken voor de oefenvault"
git status
```

**Controlepunt.** `AGENTS.md` staat in dezelfde map als `lesnotities.md` en `bord.md`. De commit is gemaakt en `git status` is schoon. Je kunt aanwijzen welke regel uit de persoonlijke repo komt en welke alleen hier geldt.

## 8. Test de afspraak in een nieuwe sessie

Een nieuwe sessie leest de bestanden opnieuw. Start je agent daarom in de hoofdmap van de vault, niet in `mijnAgentsRepo`.

Voor deze test begin je van een verse bordtoestand. Kopieer [`../Ch6/startbestanden/bord.md`](../Ch6/startbestanden/bord.md) naar `bord.md` in de vault en leg een checkpoint vast. Je Ch6-resultaat blijft in de Git-geschiedenis; je test nu of de agent het juiste doelbestand gebruikt en geen dubbel maakt.

**Windows PowerShell**

```powershell
Copy-Item -LiteralPath '..\Ch6\startbestanden\bord.md' -Destination '.\bord.md'
git add bord.md
git commit -m "Ch7: vers bord voor de test"
git status
```

**macOS en Linux**

```bash
cp '../Ch6/startbestanden/bord.md' './bord.md'
git add bord.md
git commit -m "Ch7: vers bord voor de test"
git status
```

1. Open een nieuwe sessie in `miniVaultCli`.
2. Vraag eerst om de afspraken te noemen die voor deze map gelden. Zo zie je of het juiste bestand gelezen is.
3. Geef daarna een kleine, afgebakende opdracht waarin het bord en de bron allebei voorkomen.

```text
Noem eerst de lokale afspraken die in deze map gelden.
Controleer daarna of de drie taken uit lesnotitiesPresentatie.md in het bord staan.
Voeg alleen een ontbrekende taak toe en maak geen dubbel.
Wijzig alleen het bord en laat de bron ongemoeid.
```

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

Loopt de test goed, behoud dan de wijziging. Loopt hij fout, herstel dan eerst het checkpoint en pas daarna de afspraak aan. Een fout in de uitvoer is meestal een fout in de instructie, niet in het model.

**Windows PowerShell**

```powershell
git diff -- 'bord.md'
git restore -- 'bord.md'
git status
```

**macOS en Linux**

```bash
git diff -- 'bord.md'
git restore -- 'bord.md'
git status
```

Pas `AGENTS.md` aan met één concretere regel, bijvoorbeeld «Maak geen nieuw bestand aan als de opdracht een bestaand bestand noemt.» Start daarna opnieuw een nieuwe sessie en herhaal stap 8. Leg het resultaat vast in het journal: wat liep mis, welke regel hielp en waarom.

**Controlepunt.** Je hebt een beslissing genomen op basis van de diff en de bron, niet op basis van de uitleg van de agent. Het journal bevat die beslissing. Kun je na een geslaagde herhaling aanwijzen welke regel het gedrag veranderde?

## 10. Uitbreiding · curated memory en symlinks

Deze twee onderdelen zijn optioneel. Ze helpen je werkwijze te delen, maar ze hebben eigen gedrag dat je eerst moet testen.

**Curated memory.** Een klein bestand met bevestigde voorkeuren, bijvoorbeeld `memory/voorkeuren.md`. Je vult het alleen aan wanneer je daar zelf om vraagt. Het verschilt van de andere bestanden:

| Bestand | Doel | Wijzigen |
| --- | --- | --- |
| `AGENTS.md` | Regels die elke opdracht volgt | Bewust, per regel |
| `journal/` | Wat je deed en besliste | Alleen onderaan toevoegen |
| `memory/` | Bevestigde voorkeuren en kennis | Alleen op je eigen verzoek |

**Symlink.** Een symlink is een verwijzing naar een bestand op een andere plaats. Je kunt zo één gedeelde `AGENTS.md` in meerdere repo's gebruiken. Doe dit in een andere repo dan de vault: daar staat sinds stap 7 al een eigen bestand. Maak voor de oefening eerst een tijdelijke map `anderProject` aan, bijvoorbeeld in je documentenmap.

**Windows PowerShell · vereist Developer Mode of beheerdersrechten**

```powershell
Set-Location -LiteralPath "$HOME\Documents\anderProject"
New-Item -ItemType SymbolicLink -Path '.\AGENTS.md' -Target "$HOME\Documents\mijnAgentsRepo\AGENTS.md"
Get-Content -LiteralPath '.\AGENTS.md'
```

**macOS en Linux**

```bash
cd ~/Documents/anderProject
ln -s ../mijnAgentsRepo/AGENTS.md ./AGENTS.md
cat './AGENTS.md'
```

Test daarna wat je harnas ermee doet. Een sandbox kan het doel buiten de werkmap blokkeren, en Git bewaart de verwijzing, niet de inhoud. Vraag de agent één regel uit `AGENTS.md` te citeren. Lukt dat niet, gebruik dan een gewone kopie; die werkt altijd.

**Controlepunt.** Je kunt uitleggen waarom een kopie veiliger is tijdens een test en wanneer een symlink toch handig is. Je hebt gecontroleerd of je harnas de verwijzing volgt.

## 11. Rond af en toon je resultaat

Open beide repo's en toon vier dingen:

1. Eén gedeelde afspraak uit `mijnAgentsRepo/AGENTS.md`.
2. Eén lokale afspraak uit `miniVaultCli/AGENTS.md`, met het pad naar `bord.md`.
3. Eén werkbesluit uit `journal/2026-12.md`.
4. De diff van de nieuwe sessie, met alleen `bord.md` als gewijzigd bestand.

**Eindcontrole.** Je kunt aantonen dat de agent in een nieuwe sessie de afspraak volgde en dat je het resultaat zelf tegen de bron controleerde. Bewaar beide repo's. In week 12 activeer je dezelfde afspraken in de integratieproef en verdedig je je controle. Zie de [weekplanning en de integratieproef](../cursusvoorstel.md#5-weekplanning).

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| De agent noemt de lokale afspraken niet. | Controleer of je in de hoofdmap van `miniVaultCli` startte en of `AGENTS.md` daar direct staat. Start een nieuwe sessie na de wijziging. |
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
