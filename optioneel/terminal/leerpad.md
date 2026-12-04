# Optioneel — Werken met de terminal

Je groepsgenoten vragen je waar het feedbackoverleg doorgaat. In Ch1 zette je de afspraak in je agenda. Nu zoek je de bronzin in je mini-vault via de terminal. Daarna maak je een korte voorbereiding voor het overleg en bewaar je een kopie in een archiefmap. Dit is een optionele verdieping na de kernhoofdstukken. Je kunt beide delen zelfstandig doorlopen met een aparte kopie.

- [Deel 1 · Navigeren, lezen en zoeken](#deel-1--navigeren-lezen-en-zoeken)
- [Deel 2 · Bestanden maken, kopiëren en verplaatsen](#deel-2--bestanden-maken-kopiëren-en-verplaatsen)
- [Tijdsindeling voor de live lessen](#tijdens-de-live-lessen)

Na dit hoofdstuk kun je zien waar een commando werkt, een bestand bereiken via een relatief pad en aantonen wat er na een bestandsbewerking is veranderd. Je gebruikt alleen lokale bestanden. Zodra je de startbestanden hebt, kun je offline verder.

## Wat heb je hieraan?

Je moet snel iets opzoeken of een bestand verplaatsen, maar je editor opent traag of je zit op een machine zonder grafische interface. Je typt een commando en krijgt een foutmelding, of erger: je verplaatst iets en je weet niet eens in welke map je terechtkwam. Een verkeerd commando kan zonder waarschuwing een bestand wissen.

In dit hoofdstuk leer je met absolute en relatieve paden werken, zodat je altijd weet waar je bent. Je leert bestanden lezen, kopiëren en verplaatsen, en je oefent voorzichtig omgaan met commando's die iets wijzigen of verwijderen. Zo wordt de terminal een snel hulpmiddel in plaats van een bron van ongelukken.

## Begin met een oefenkopie

1. Maak via je bestandsbeheerder in een lokale werkmap een map met de naam `Vault Terminal`. De spatie helpt je straks oefenen met aanhalingstekens.
2. Kopieer **de volledige map** met je fictieve Ch1-vault naar `Vault Terminal`. Hernoem de kopie naar `miniVaultCli`. Als je Ch1-vault onvolledig is of inmiddels persoonlijke notities bevat, gebruik dan een kopie van de [referentievault van Ch1](../../Ch1/referentie/). Heb je vanuit GitHub alleen losse bestanden, maak dan `miniVaultCli` zelf en plaats er alle vijf Markdown-bestanden uit de referentievault in. Open vanuit GitHub zo nodig **Raw** om de oorspronkelijke Markdown te kopiëren.
3. Controleer in de bestandsbeheerder de structuur hieronder. Laat je oorspronkelijke Ch1-map open als je die wilt vergelijken, en doe alle terminaloefeningen in de kopie.

```text
Vault Terminal/
└── miniVaultCli/
    ├── agenda.md
    ├── lesnotities.md
    ├── procesbewijs.md
    ├── samenvatting.md
    └── To-do.md
```

**Controlepunt.** Je kunt `miniVaultCli` aanwijzen. `lesnotities.md` staat er direct in. Als er nog een maplaag omheen zit, kopieer dan de binnenste map met de bestanden. Gebruik voor deel 2 een kopie waarin `voorbereiding` en `archief` nog niet bestaan.

## Deel 1 — Navigeren, lezen en zoeken

### 1. Open je terminal en toon je vertrekpunt

De **terminal** is het venster waarin je opdrachten typt en uitvoer leest. De **shell** ontvangt je opdrachten en voert ze uit of start daarvoor een programma. Met **CLI** bedoelen we de manier van werken via getypte opdrachten.

| Systeem | Open dit |
| --- | --- |
| Windows | Zoek **Windows PowerShell** via Start. Gebruik je Windows Terminal, kies dan in het menu naast het plusteken het profiel **PowerShell** of **Windows PowerShell**. |
| macOS | Zoek **Terminal** via Spotlight. |
| Linux | Open **Terminal** via het toepassingenmenu van je desktop. |

Volg vanaf hier telkens **één** codeblok, passend bij je shell. In de codeblokken staan alleen de commando’s die je intypt. Druk op **Enter** na een opdracht. Typ prompttekens zoals `PS>` of `$` niet mee.

**Windows PowerShell**

```powershell
Get-Location
Get-ChildItem
```

**macOS en Linux**

```bash
pwd
ls
```

De eerste opdracht toont je **huidige werkmap**. De tweede toont de inhoud van die map. Een terminal kan in je thuismap starten, in de map van een editor of elders. Noteer het pad dat jouw terminal geeft. Een commando kan extra informatie krijgen, zoals een bestandsnaam of een optie die de uitvoer aanpast.

**Controlepunt.** Wijs het pad van je vertrekpunt en één naam uit de lijst aan. De namen kunnen op verschillende laptops afwijken.

### 2. Open de vault via een absoluut pad

Een **absoluut pad** wijst vanaf een vast vertrekpunt naar een locatie. In Windows start dat voor een lokaal pad bijvoorbeeld met `C:\`; in macOS en Linux met `/`. Zo kun je je vault bereiken vanuit een andere werkmap.

1. Open `miniVaultCli` in je bestandsbeheerder. Gebruik het **volledige pad naar die map**. In Windows Verkenner kun je in de adresbalk klikken om het pad te selecteren. In macOS Finder kun je op de map rechtsklikken, **Option** ingedrukt houden en de optie kiezen om de padnaam te kopiëren. In Linux kun je de locatie in je bestandsbeheerder raadplegen. Biedt die **Openen in terminal** aan, dan kun je van daaruit `pwd` gebruiken om het absolute pad te lezen. [Apple · Bestands- en mappaden in Terminal](https://support.apple.com/en-az/guide/terminal/apd3cf6fe02-3ec8-48f1-951f-866e52955fc8/mac)
2. Vervang in het voorbeeld het pad tussen de aanhalingstekens door je eigen pad. Laat de aanhalingstekens rond het pad staan. Door de spatie in `Vault Terminal` zou de shell een ongequote pad anders in meerdere argumenten splitsen.
3. Voer de navigatieopdracht uit. Toon daarna de werkmap en de inhoud.

**Windows PowerShell · pas het voorbeeldpad aan**

```powershell
Set-Location -LiteralPath 'C:\Users\Noor\Documents\Vault Terminal\miniVaultCli'
Get-Location
Get-ChildItem -Name
```

**macOS en Linux · pas het voorbeeldpad aan**

```bash
cd '/Users/noor/Documents/Vault Terminal/miniVaultCli'
pwd
ls
```

Op Linux lijkt je pad bijvoorbeeld op `/home/noor/Documenten/Vault Terminal/miniVaultCli`. In PowerShell geeft `-LiteralPath` aan dat de naam letterlijk genomen wordt. In macOS en Linux neemt `cd` een pad naar een map.

**Controlepunt.** Het getoonde pad eindigt op `Vault Terminal` gevolgd door `miniVaultCli`. Je ziet onder andere `lesnotities.md` en `To-do.md`. Kreeg je een fout na `cd` of `Set-Location`, controleer dan eerst je huidige map. Een mislukte navigatie laat je doorgaans op je vorige locatie staan. Vergelijk je opdracht met het echte pad en controleer de aanhalingstekens.

### 3. Navigeer met relatieve paden

Een **relatief pad** vertrekt vanuit de huidige werkmap. Eén punt (`.`) staat voor die werkmap, twee punten (`..`) voor de bovenliggende map. Je kunt vanuit `miniVaultCli` dus één niveau omhoog en vanuit `Vault Terminal` weer naar de oefenvault. Voorspel vóór elk navigatiecommando welke map je daarna zal zien.

**Windows PowerShell**

```powershell
Set-Location -LiteralPath '..'
Get-Location
Get-ChildItem -Name
Set-Location -LiteralPath '.\miniVaultCli'
Get-Location
```

**macOS en Linux**

```bash
cd ..
pwd
ls
cd './miniVaultCli'
pwd
```

**Controlepunt.** De eerste locatie eindigt op `Vault Terminal`. De tweede eindigt weer op `miniVaultCli`. Zie je in de bovenliggende map geen `miniVaultCli`, ga via je absolute pad uit stap 2 terug.

### 4. Lees een notitie zonder Obsidian te openen

Gebruik in de vault het relatieve pad van `lesnotities.md`. De shell toont de opgeslagen tekst in het terminalvenster. Je kunt dus zoeken in de notitie zonder ze te openen in een grafische editor.

**Windows PowerShell**

```powershell
Get-Content -LiteralPath '.\lesnotities.md' -Encoding UTF8
```

**macOS en Linux**

```bash
cat './lesnotities.md'
```

Open daarna op dezelfde manier `To-do.md` door de bestandsnaam in het commando te vervangen. `-Encoding UTF8` vertelt PowerShell hoe de tekens in de Markdown-bestanden zijn opgeslagen. Let op de hoofdletter **T** in `To-do.md`. Op sommige bestandssystemen maken hoofdletters een verschil. Gebruik daarom altijd de spelling van de bestandslijst.

**Controlepunt.** In de eerste uitvoer zie je `# Samenwerken aan een groepspresentatie`. In de tweede staat een regel die met `- [ ]` begint. Krijg je een melding dat een pad ontbreekt, toon dan eerst je werkmap en de bestandslijst in plaats van de naam te gokken.

### 5. Zoek een passage en controleer de betekenis

Zoek in `lesnotities.md` naar `B204`. Lees de volledige gevonden regel. Voor welke afspraak geldt dit lokaal?

**Windows PowerShell**

```powershell
Select-String -LiteralPath '.\lesnotities.md' -Pattern 'B204' -SimpleMatch
```

**macOS en Linux**

```bash
grep -n 'B204' './lesnotities.md'
```

`-SimpleMatch` laat PowerShell zoeken naar de letterlijke tekst. `-n` laat `grep` het regelnummer tonen. Probeer daarna zelf de woorden `deadline niet vermeld` terug te vinden in `To-do.md`. Pas zowel de zoektekst als het bestand aan.

**Controlepunt.** Je vindt B204 bij het feedbackoverleg op woensdag 9 december 2026 van 14.00 tot 14.30 uur. Je kunt tonen in welk bestand de zoekopdracht werkte. Krijg je geen treffer, controleer eerst dat het bestand bestaat en dat de zoektekst exact in de notitie staat.

**Hervatpunt voor het tweede deel.** Noteer het absolute pad van `miniVaultCli` en bewaar de map. Je kunt de terminal sluiten. In deel 2 begin je opnieuw met stap 2 om de oefenvault te bereiken.

## Deel 2 — Bestanden maken, kopiëren en verplaatsen

### 6. Hervat in de vault en maak twee oefenmappen

Open je terminal en ga via je absolute pad naar `miniVaultCli`. Vanaf hier voer je alle codeblokken uit vanuit de **hoofdmap van deze oefenvault**. Navigeer dus tijdens de bewerkingen niet naar een van de submappen.

Controleer de werkmap en de inhoud.

**Windows PowerShell**

```powershell
Get-Location
Get-ChildItem -Name
```

**macOS en Linux**

```bash
pwd
ls
```

Controleer vóór het aanmaken dat je `lesnotities.md` ziet en dat `voorbereiding` en `archief` afwezig zijn. Heb je de oefening al gedeeltelijk gedaan, kijk dan in de [hervattabel](#als-een-opdracht-anders-loopt) welke regels je nog moet uitvoeren.

**Windows PowerShell**

```powershell
New-Item -ItemType Directory -Path '.\voorbereiding', '.\archief'
Get-ChildItem -Name
```

**macOS en Linux**

```bash
mkdir './voorbereiding' './archief'
ls
```

**Controlepunt.** In een verse oefenkopie staan de vijf Ch1-bestanden en twee lege submappen. In een hervatte oefenkopie geldt de toestand uit de hervattabel.

### 7. Maak je voorbereiding en een kladbestand

Je maakt een korte notitie met de herinnering om de feedback op je eigen voorstel te lezen. De bronlink gebruikt `../lesnotities.md`. Vanuit de map `voorbereiding` ga je eerst één niveau omhoog.

Bekijk vóór dit blok de inhoud van `voorbereiding` in je bestandsbeheerder. Gebruik deze opdrachten als `oefenklad.md` en `overlegVoorbereiding.md` daar nog niet bestaan. Laat het kladbestand leeg. Het dient straks om gericht te oefenen met verwijderen.

**Windows PowerShell**

```powershell
New-Item -ItemType File -Path '.\voorbereiding\oefenklad.md'
New-Item -ItemType File -Path '.\voorbereiding\overlegVoorbereiding.md'
Set-Content -LiteralPath '.\voorbereiding\overlegVoorbereiding.md' -Encoding UTF8 -Value @(
    '# Feedbackoverleg voorbereiden'
    ''
    '- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.'
    ''
    '[Lesnotities](../lesnotities.md)'
)
Get-Content -LiteralPath '.\voorbereiding\overlegVoorbereiding.md' -Encoding UTF8
```

Voer de regels van `Set-Content` tot en met het afsluitende haakje samen uit. De shell wacht op de rest zolang het blok nog open is. `-Value` geeft de regels die in het bestand komen.

**macOS en Linux**

```bash
touch './voorbereiding/oefenklad.md'
touch './voorbereiding/overlegVoorbereiding.md'
printf '%s\n' '# Feedbackoverleg voorbereiden' '' '- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.' '' '[Lesnotities](../lesnotities.md)' > './voorbereiding/overlegVoorbereiding.md'
cat './voorbereiding/overlegVoorbereiding.md'
```

`printf` schrijft hier elk tekstargument op een eigen regel. Het teken `>` stuurt de uitvoer naar het bestand rechts. Zowel die omleiding als `Set-Content` kan bestaande tekst vervangen. Controleer dus eerst de doelnaam. Als je in een onafgewerkt commando vastzit, annuleer dan met **Ctrl+C** en controleer wat al geschreven is.

**Controlepunt.** `voorbereiding` bevat twee bestanden. Je leest in `overlegVoorbereiding.md` een titel, een taakzin en een bronlink. `oefenklad.md` bestaat en is leeg.

### 8. Kopieer de voorbereiding en verplaats de kopie

Bij **kopiëren** blijven twee exemplaren bestaan. Bij **verplaatsen** verdwijnt het bronbestand van die verplaatsing op de oude locatie. In deze stap verplaats je de **kopie**. Schrijf vooraf op welk pad het oorspronkelijke bestand houdt en waar de kopie eindigt.

Controleer dat `voorbereiding/overlegVoorbereidingKopie.md` en `archief/overlegVoorbereidingWeek2.md` nog niet bestaan. Zolang een doelnaam al gebruikt wordt, ga je niet verder met dat commando. Een lijst van de doelmap toont wat daar nu staat.

**Windows PowerShell**

```powershell
Get-ChildItem -LiteralPath '.\voorbereiding' -Name
Get-ChildItem -LiteralPath '.\archief' -Name
```

```powershell
Copy-Item -LiteralPath '.\voorbereiding\overlegVoorbereiding.md' -Destination '.\voorbereiding\overlegVoorbereidingKopie.md'
Get-ChildItem -LiteralPath '.\voorbereiding' -Name
Move-Item -LiteralPath '.\voorbereiding\overlegVoorbereidingKopie.md' -Destination '.\archief\overlegVoorbereidingWeek2.md'
Get-ChildItem -LiteralPath '.\voorbereiding' -Name
Get-ChildItem -LiteralPath '.\archief' -Name
Get-Content -LiteralPath '.\archief\overlegVoorbereidingWeek2.md' -Encoding UTF8
```

**macOS en Linux**

```bash
ls './voorbereiding' './archief'
```

```bash
cp -i './voorbereiding/overlegVoorbereiding.md' './voorbereiding/overlegVoorbereidingKopie.md'
ls './voorbereiding'
mv -i './voorbereiding/overlegVoorbereidingKopie.md' './archief/overlegVoorbereidingWeek2.md'
ls './voorbereiding' './archief'
cat './archief/overlegVoorbereidingWeek2.md'
```

Voer de regels één voor één uit. Vergelijk het resultaat van de lijst tussen de kopieer- en verplaatsopdracht met je voorspelling. In macOS en Linux vraagt `-i` om bevestiging als het doel bestaat. Weiger overschrijven en controleer de namen opnieuw als je die vraag krijgt.

**Controlepunt.** `voorbereiding/overlegVoorbereiding.md` bestaat nog. De tijdelijke kopienaam is weg en in `archief` staat `overlegVoorbereidingWeek2.md` met dezelfde inhoud. De bronlink blijft gelden: vanuit zowel `voorbereiding` als `archief` wijst `..` naar de hoofdmap met `lesnotities.md`.

### 9. Ruim alleen je eigen lege kladbestand op

Controleer eerst de locatie. Toon daarna het **specifieke** bestand en lees het. Ga alleen verder als het pad naar jouw `miniVaultCli` wijst en je eigen kladbestand leeg is. Een verwijderopdracht in de terminal kan buiten de prullenbak om werken.

**Windows PowerShell**

```powershell
Get-Location
Get-Item -LiteralPath '.\voorbereiding\oefenklad.md'
Get-Content -LiteralPath '.\voorbereiding\oefenklad.md'
```

```powershell
Remove-Item -LiteralPath '.\voorbereiding\oefenklad.md' -Confirm
Test-Path -LiteralPath '.\voorbereiding\oefenklad.md'
Get-ChildItem -LiteralPath '.\voorbereiding' -Name
```

**macOS en Linux**

```bash
pwd
ls -l './voorbereiding/oefenklad.md'
cat './voorbereiding/oefenklad.md'
```

```bash
rm -i './voorbereiding/oefenklad.md'
ls './voorbereiding'
```

Lees de bevestigingsvraag. Bevestig alleen als de opdracht het bedoelde lege kladbestand toont. Als het bestand al ontbreekt, sla je de verwijderopdracht over en controleer je de overige bestanden.

**Controlepunt.** `Test-Path` geeft `False` in PowerShell of de lijst in macOS/Linux toont geen `oefenklad.md`. `overlegVoorbereiding.md` staat er nog, en de vijf bestanden uit Ch1 staan nog in de hoofdmap.

### 10. Laat je resultaat zien

Een **pipe** (`|`) geeft uitvoer van de opdracht links door aan de opdracht rechts. Gebruik dit om in de uitvoer van een leesopdracht de regel met de ontbrekende deadline te vinden. Dit verandert geen bestanden.

**Windows PowerShell**

```powershell
Get-Content -LiteralPath '.\To-do.md' -Encoding UTF8 | Select-String -Pattern 'deadline niet vermeld' -SimpleMatch
```

**macOS en Linux**

```bash
cat './To-do.md' | grep -F 'deadline niet vermeld'
```

Met `grep -F` zoek je de tekenreeks letterlijk. Voor dit ene bestand kan `grep` het bestand ook rechtstreeks lezen zoals in stap 5. Hier maakt de pipe zichtbaar hoe twee opdrachten samenwerken.

Herhaal daarna zelfstandig drie handelingen en bewaar desgewenst de drie uitkomsten bij je eigen notities:

1. Toon de absolute werkmap. Leg uit waarom een relatief pad naar `lesnotities.md` vanuit die map werkt.
2. Zoek in de lesnotitie opnieuw het lokaal. Benoem de bijbehorende afspraak.
3. Toon de nieuwe locatie van de archiefkopie, lees de inhoud en wijs het oorspronkelijke voorbereidingsbestand aan. Vergelijk je werkmap met de verwachte structuur:

```text
miniVaultCli/
├── agenda.md
├── lesnotities.md
├── procesbewijs.md
├── samenvatting.md
├── To-do.md
├── voorbereiding/
│   └── overlegVoorbereiding.md
└── archief/
    └── overlegVoorbereidingWeek2.md
```

**Eindcontrole.** Je kunt het vertrekpunt, de gevonden passage en het nieuwe bestandspad tonen. De bronbestanden die je uit Ch1 hebt gekopieerd, staan nog op hun plek. Bewaar `miniVaultCli`. Je kunt deze oefenkopie bewaren voor extra terminaloefeningen.

Wil je dezelfde zoekroute nog eens toepassen, zoek dan `B204` in `agenda.md`. Leg uit hoe de agendarij en de oorspronkelijke bronzin bij elkaar horen.

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| Het commando wordt niet herkend. | Kijk of je het codeblok koos voor de shell die openstaat. In PowerShell geeft `Get-Help Copy-Item` een beginpunt. Op macOS of Linux kun je bijvoorbeeld `man cp` gebruiken als de handleiding is geïnstalleerd. Sluit de handleiding met `q`. |
| Een pad of bestand wordt niet gevonden. | Toon de huidige map, lijst de inhoud en neem de bestandsnaam letterlijk over. Ga bij twijfel via het absolute pad terug naar de vault. |
| Een pad met spaties geeft een foutmelding. | Zet één paar rechte aanhalingstekens om het volledige pad. Bevat het pad ook een enkel aanhalingsteken, gebruik in PowerShell `Set-Location -LiteralPath (Read-Host 'Plak het volledige pad')`. In Bash of Zsh typ je `IFS= read -r vaultPad`, druk je op Enter, plak je het pad en druk je nog eens op Enter. Voer daarna `cd "$vaultPad"` uit. Plak in beide gevallen het volledige pad zonder extra aanhalingstekens. |
| In stap 6 bestaat maar één oefenmap. | Maak alleen de ontbrekende map aan. Behoud in het aanmaakcommando van je shell alleen het pad van die map. Als beide mappen er al zijn, controleer je hun inhoud en ga je verder naar stap 7. |
| In stap 7 bestaat al een klad- of voorbereidingsbestand. | Voer alleen de aanmaakregels voor ontbrekende bestanden uit. Is de bestaande voorbereiding leeg en herken je die als jouw oefenbestand, voer dan de schrijfopdracht uit. Staat de juiste tekst er al, lees die terug en ga naar stap 8. |
| In stap 8 bestaat de tussenkopie of het archiefbestand al. | Is alleen de juiste tussenkopie aanwezig, voer dan enkel de verplaatsing uit. Is de juiste archiefkopie aanwezig en de tussenkopie verdwenen, controleer de eindlocaties en ga naar stap 9. |
| De voorbereiding en archiefkopie zijn al correct en de tussenkopie is weg. | Ga direct naar stap 9 als het kladbestand nog bestaat, of naar stap 10 als je het al hebt opgeruimd. |
| Je herkent een bestand niet of beide namen van de kopie bestaan. | Bewaar je huidige werk. Maak voor een volledige herhaling een verse kopie van de Ch1-vault. |

Meer over padnotatie en shellgedrag vind je in de documentatie over [PowerShell-locaties](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-location?view=powershell-5.1), [PowerShell-bestandspaden controleren](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-path?view=powershell-5.1) en [aanhalingstekens in Bash](https://www.gnu.org/software/bash/manual/html_node/Quoting.html).

## Tijdens de live lessen

Volg dezelfde stappen als in het leerpad. Laat na elk controlepunt een student de werkmap, gevonden regel of bestandslocatie aanwijzen. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Verstreken tijd | Deel 1 | Deel 2 |
| --- | --- | --- |
| 0–40 min | Oefenkopie en stap 1 | Hervatten en stap 6 |
| 40–90 min | Stap 2 · Absoluut pad | Stap 7 · Voorbereiding schrijven |
| 90–120 min | Stap 3 · Relatief pad | Stap 8 · Kopie maken en eerste controle |
| 120–135 min | Pauze | Pauze |
| 135–180 min | Stap 4 · Notities lezen | Stap 8 afronden en stap 9 · Klad opruimen |
| 180–215 min | Stap 5 · Passage zoeken en zoekvraag variëren | Stap 10 · Pipe en zelfstandig terugvinden |
| 215–240 min | Werkmap, bronregel en hervatpunt controleren | Bestandsstructuur en bewerkingen toelichten |
