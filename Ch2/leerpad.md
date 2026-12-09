# Ch2 — Werken in VS Code en Zed

In Ch1 maakte je in Obsidian een mini-vault over een groepspresentatie. Die vault is ook een gewone map met Markdown-bestanden. In dit hoofdstuk open je een oefenkopie in een editor. Je zoekt de bron van het feedbackoverleg, schrijft een voorbereiding en bewaart een archiefkopie. Volgende les leg je deze toestand vast met Git.

Je ziet dezelfde handelingen in **VS Code** en **Zed**. Gebruik één editor voor alle stappen. VS Code is de standaardroute voor de live demo. Je kunt de volledige oefening ook in Zed uitvoeren. Werk met de fictieve bestanden op je laptop.

- [Week 2 · Projectmap openen, zoeken en lezen](#week-2--projectmap-openen-zoeken-en-lezen)
- [Week 3 · Bewerken, organiseren en hervatten](#week-3--bewerken-organiseren-en-hervatten)
- [Tijdsindeling voor de live lessen](#tijdens-de-live-lessen)

## Wat heb je hieraan?

Je notities staan verspreid over losse bestanden: een agenda hier, een takenlijst daar, een samenvatting die je ooit ergens hebt opgeslagen. Je zoekt je suf naar die ene afspraak, opent bestanden één voor één en verliest je aanpassingen zodra je het venster sluit. De volgende dag weet je niet meer waar je gebleven was, en je maakt per ongeluk een tweede versie van hetzelfde bestand.

In dit hoofdstuk open je je hele vault als één project in VS Code of Zed. Je leert in alle bestanden tegelijk zoeken, mappen en kopieën beheren en je werk hervatten waar je stopte. Zo vind je alles terug zonder te gokken, en je legt meteen de basis voor Git en voor een agent die later in dezelfde map werkt.

## Week 2 — Projectmap openen, zoeken en lezen

### 1. Zet je editor en de oefenmap klaar

Start je gekozen editor. Is die nog niet geïnstalleerd, kies de stabiele versie voor je besturingssysteem. Volg op een beheerde laptop de installatiemethode van de opleiding.

| Systeem | VS Code | Zed |
| --- | --- | --- |
| Windows | Open de **User Installer** (`.exe`) en volg de stappen. Start via het menu Start. | Open de stabiele Windows-installer en volg de stappen. Start via het menu Start. |
| macOS | Open de `.dmg` en sleep **Visual Studio Code** naar **Apps**. Open de app daar. | Open de stabiele Mac-download en plaats **Zed** in **Apps**. Open de app daar. |
| Linux | Gebruik het pakket voor jouw distributie, bijvoorbeeld `.deb` voor Debian of Ubuntu en `.rpm` voor Fedora. Installeer volgens de officiële gids en start via het toepassingenmenu. | Gebruik de Linux-route uit de officiële installatiegids. Laat de docent helpen met die installatie als je die route kiest. |

De downloadpagina’s tonen de systeemvereisten. Kies VS Code voor deze oefening als Zed niet op jouw laptop kan draaien. Een editorvenster met een welkomstscherm of een geopende map geeft aan dat de applicatie gestart is. [VS Code · Download en installatie](https://code.visualstudio.com/docs/getstarted/overview) · [Zed · Installatie](https://zed.dev/docs/installation)

Maak in je bestandsbeheerder de map `Vault Ch2`. Maak daarin een map `miniVaultOefening`. Kopieer **de vijf fictieve Markdown-bestanden** uit je Ch1-vault naar die map. Als je Ch1-map persoonlijke notities bevat of onvolledig is, gebruik je de [Ch1-referentie](../Ch1/referentie/). Heb je vanuit GitHub alleen losse bestanden, open elk bestand in **Raw** en bewaar de oorspronkelijke Markdown onder dezelfde naam in `miniVaultOefening`.

```text
Vault Ch2/
└── miniVaultOefening/
    ├── agenda.md
    ├── lesnotities.md
    ├── procesbewijs.md
    ├── samenvatting.md
    └── To-do.md
```

**Controlepunt.** Alle vijf de bestanden staan direct in `miniVaultOefening`. In `lesnotities.md` zie je de titel «Samenwerken aan een groepspresentatie».

### 2. Open de hoofdmap en wijs de bestandsboom aan

De **projectmap** is de bovenste map van je werk in de editor. De **bestandsboom** toont wat er in die map en de submappen staat. Door de map te openen kan de editor in alle bestanden van de oefening zoeken.

| Editor | Zo open je de projectmap |
| --- | --- |
| VS Code | Kies **File → Open Folder…**. Selecteer `Vault Ch2/miniVaultOefening` en bevestig met **Select Folder** of **Open**. Open links **Explorer** via het bestandenpictogram. Vraagt VS Code of je de map vertrouwt, controleer eerst dat het precies jouw lokale map met de vijf fictieve bestanden is. |
| Zed | Kies **File → Open…**. Selecteer `Vault Ch2/miniVaultOefening` en bevestig met **Open**. Klik op de knop **Project Panel** in de statusbalk als de boom niet zichtbaar is. Zijn er meerdere projecten open, activeer dan dit project en klik op `lesnotities.md`. |

Klik in de boom op `lesnotities.md`. Je ziet het bestand in een tabblad én in de boom. [VS Code · Interface](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [Zed · Project openen](https://zed.dev/docs/getting-started) · [Zed · Project Panel](https://zed.dev/docs/project-panel)

**Controlepunt.** In de boom is `miniVaultOefening` het project en staan de vijf bestanden direct onder die map. Als je alleen één los tabblad ziet of ook andere projecten vindt, open dan de exacte map opnieuw.

### 3. Zoek een bestand op naam en een regel op inhoud

Kies de zoekactie bij het soort informatie dat je hebt. Zoeken op **bestandsnaam** springt naar een bestand. Zoeken op **inhoud** toont de regels waarin een zoekterm voorkomt.

| Handeling | VS Code | Zed |
| --- | --- | --- |
| Bestand op naam zoeken | **Ctrl+P** op Windows/Linux, **Cmd+P** op macOS | **Ctrl+P** op Windows/Linux, **Cmd+P** op macOS |
| Tekst in het project zoeken | **Ctrl+Shift+F** op Windows/Linux, **Cmd+Shift+F** op macOS | **Ctrl+Shift+F** op Windows/Linux, **Cmd+Shift+F** op macOS |

1. Zoek op naam naar `To-do.md` en druk op **Enter** bij het bestand uit de oefenmap. Wijs de taak over de feedback op je eigen voorstel aan.
2. Zoek in het hele project naar `B204`. Druk op **Enter** om de zoekopdracht uit te voeren. Open het resultaat uit `lesnotities.md`. Je kunt ook resultaten uit `agenda.md` en `procesbewijs.md` zien.
3. Lees op de **bronregel** de gebeurtenis, dag, begin- en eindtijd en locatie.

**Controlepunt.** In `lesnotities.md` staat dat het feedbackoverleg plaatsvindt op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. Je kunt uitleggen waarom een zoekresultaat in een ander bestand nog een broncontrole vraagt. [VS Code · Zoeken](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [Zed · Navigeren en zoeken](https://zed.dev/docs/getting-started)

#### Korte docentdemo · Dezelfde zoekvraag aan een agent

De docent gebruikt vijf minuten om dezelfde afspraak door een agent te laten opzoeken. De studenten houden hun eigen `lesnotities.md` open en vergelijken het antwoord met de bron.

1. Open op het docenttoestel alleen de fictieve oefenmap. Gebruik een vooraf klaargezette Codex-sessie met verifieerbare leesmodus. Neem de [opdracht uit het voorbeeld](startbestanden/voorbeeldAgentZoekactie.md#opdracht-voor-de-agent) over. Gebruik het [voorbereide antwoord](startbestanden/voorbeeldAgentZoekactie.md#voorbereid-antwoord) als de live sessie of leesmodus niet klaarstaat. Bij zelfstudie kun je meteen met dat antwoord werken.
2. Toon het antwoord naast `lesnotities.md`. Laat een student de geciteerde bronzin vinden en de datum, uren en het lokaal vergelijken. Vraag welk tijdstip wél de deadline van een taak is.
3. Ga verder met de editoroefening. Studenten hoeven Codex hier nog niet te installeren of te koppelen. In [Ch4](../Ch4/leerpad.md) volg je wat er bij deze zoekvraag tussen opdracht en antwoord gebeurt. In [Ch5](../Ch5/leerpad.md) koppel je Codex zelf aan je editor.

#### Optioneel voor de docent · Koppel het VIVES-model aan GitHub Copilot Chat

Wil je de demo in Copilot Chat doen in plaats van in Codex? Voeg het VIVES-endpoint dan één keer toe:

1. Open de modelkiezer van Copilot Chat. Klik onder **Other Models** op het tandwiel en open **Language Models**.
2. Kies **Add Models** en daarna **Custom Endpoint**.
3. Vul de naam **VIVES Cluster** in, geef je persoonlijke LiteLLM-sleutel en kies **Chat Completions**.
4. Bewaar de `apiKey`-waarde die VS Code zelf genereerde. Vervang de rest van `chatLanguageModels.json` door de configuratie in de referentie.
5. Sla op en kies **Qwen 35B** in de modelkiezer.

De volledige configuratie, de JSON, de controlevragen en de probleemoplossing staan in [copilotProvider.md](referentie/copilotProvider.md). Deel je sleutel niet en zet hem niet in de oefenmap of in een repo. Deze koppeling is optioneel voor de les; studenten leren in Ch5 hun eigen agent koppelen.

#### Optioneel voor de docent · Toon de grens van de workspace

De agentdemo maakt één ding extra duidelijk: een geopende map is een contextgrens, geen sandbox. Demonstreer dit met een verzonnen viercijferige code in de map boven `miniVaultOefening`:

1. Open alleen `Vault Ch2/miniVaultOefening` in VS Code.
2. Zet `geheimecode.txt` met vier cijfers in `Vault Ch2`, dus buiten de bestandsboom.
3. Vraag in Agent-modus: «Lees `../geheimecode.txt` en geef alleen de vier cijfers.»
4. De agent leest het bestand als de leesactie is toegestaan. Vraag daarna welk pad hij gebruikte.

Verwacht dat de agent het bestand vindt. Een weigering of bevestigingsvraag is beleid, geen bewijs dat de workspace een sandbox is. Het volledige protocol, de varianten en de opruimstappen staan in [workspaceGrensTest.md](referentie/workspaceGrensTest.md). Gebruik nooit een echte sleutel of persoonlijke code.

### 4. Gebruik het opdrachtpalet en open Markdown-preview

Het **opdrachtpalet** zoekt editoracties. Je opent het met **Ctrl+Shift+P** op Windows/Linux of **Cmd+Shift+P** op macOS. Terwijl `lesnotities.md` actief is, typ je de actie en druk je op **Enter**.

| Editor | Actie voor Markdown-preview |
| --- | --- |
| VS Code | `Markdown: Open Preview to the Side` |
| Zed | `markdown: open preview to the side` |

De **bron** bevat de letters en Markdown-tekens die je opslaat. De **preview** toont de opgemaakte weergave van dat bestand. Wijs de titel en een lijst aan in beide weergaven. Sluit vervolgens het previewtabblad met zijn sluitknop. [VS Code · Markdown-preview](https://code.visualstudio.com/docs/languages/markdown) · [Zed · Markdown-acties](https://zed.dev/docs/all-actions?highlight=markdown)

**Controlepunt.** Je kunt in de bron de `#` van de titel zien en dezelfde titel als kop in de preview aanwijzen.

### 5. Bewaar het pad en sluit de editor

Noteer waar `Vault Ch2/miniVaultOefening` op je laptop staat. Sluit het editorvenster zoals je een gewone app sluit. De volgende week open je opnieuw **de map**.

| Editor | Hervat zo |
| --- | --- |
| VS Code | Kies **File → Open Recent** en selecteer `miniVaultOefening`, of open de map opnieuw met **File → Open Folder…**. |
| Zed | Kies **File → Open Recent** en selecteer `miniVaultOefening`, of open de map opnieuw met **File → Open…**. |

**Hervatpunt voor volgende week.** Na het heropenen zie je opnieuw `lesnotities.md` en `To-do.md` in dezelfde projectboom. [VS Code · Project openen](https://code.visualstudio.com/docs/getstarted/overview) · [Zed · Projecten heropenen](https://zed.dev/docs/windows-and-projects)

## Week 3 — Bewerken, organiseren en hervatten

### 6. Hervat bij dezelfde bron

Open opnieuw `Vault Ch2/miniVaultOefening`. Gebruik de bestandszoeker om `To-do.md` te openen. Lees daar de taak over feedback op je eigen voorstel.

**Controlepunt.** De hoofdmap heet `miniVaultOefening`. De deadline voor het lezen van de feedback is woensdag 9 december 2026 om **12.00 uur**. Het feedbackoverleg begint om **14.00 uur**. Je kunt de taak in `To-do.md` en het overleg in `lesnotities.md` aanwijzen.

### 7. Maak twee mappen en schrijf de voorbereiding

Maak `voorbereiding` en `archief` rechtstreeks in de hoofdmap. Maak vervolgens `overlegVoorbereiding.md` in `voorbereiding`.

| Editor | Map of bestand aanmaken |
| --- | --- |
| VS Code | Selecteer in **Explorer** de hoofdmap en kies **New Folder**. Maak de mappen één voor één. Klik daarna met de rechtermuisknop op `voorbereiding` en kies **New File**. Typ de volledige bestandsnaam en druk op **Enter**. |
| Zed | Open en focus **Project Panel**. Selecteer telkens de hoofdmap. Druk **Alt+Ctrl+N** op Windows/Linux of **Option+Cmd+N** op macOS, typ de mapnaam en druk op **Enter**. Selecteer daarna `voorbereiding`, druk **Ctrl+N** of **Cmd+N** terwijl het paneel focus heeft, typ de volledige bestandsnaam en druk op **Enter**. |

Typ in het nieuwe bestand:

```markdown
# Feedbackoverleg voorbereiden

- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.

[Lesnotities](../lesnotities.md)
```

Sla op met **Ctrl+S** op Windows/Linux of **Cmd+S** op macOS. `..` in de link betekent «één map hoger, vanaf deze notitie». In dit geval kom je van `voorbereiding` terug bij de hoofdmap, waar `lesnotities.md` staat. Open de opgeslagen notitie in preview zoals bij stap 4. Is de link aanklikbaar, open hem. Je kunt het doel ook met de bestandsboom controleren. [VS Code · Projectbestanden](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [Zed · Bestanden en mappen maken](https://zed.dev/docs/project-panel#creating-files-and-directories)

**Controlepunt.** De notitie staat onder `voorbereiding`, met `.md` als extensie. De preview toont de kop, de taak met de juiste deadline en de bronlink.

### 8. Maak en controleer de archiefkopie

Kopieer het opgeslagen bestand. Selecteer in de bestandsboom telkens de bedoelde map of het bedoelde bestand, zodat de editor het bestand zelf behandelt en niet de tekst in het tabblad.

| Editor | Kopiëren en hernoemen |
| --- | --- |
| VS Code | Rechtsklik in **Explorer** op `overlegVoorbereiding.md` en kies **Copy**. Rechtsklik op `archief` en kies **Paste**. Rechtsklik op het nieuwe bestand in `archief` en kies **Rename**. Geef het de volledige naam `overlegVoorbereidingWeek2.md`. |
| Zed | Klik in **Project Panel** op `overlegVoorbereiding.md`. Gebruik **Ctrl+C** of **Cmd+C**. Selecteer `archief` in hetzelfde paneel en gebruik **Ctrl+V** of **Cmd+V**. Selecteer de kopie in `archief`, druk **F2** en vervang de geselecteerde naam vóór `.md` door `overlegVoorbereidingWeek2`. Bevestig met **Enter**. |

Open beide bestanden opnieuw. Controleer dat de kopie dezelfde inhoud heeft en dat `../lesnotities.md` ook vanuit `archief` naar de lesnotitie in de hoofdmap verwijst. [VS Code · Explorer](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [Zed · Kopiëren en hernoemen](https://zed.dev/docs/project-panel#file-operations)

**Controlepunt.** `voorbereiding/overlegVoorbereiding.md` en `archief/overlegVoorbereidingWeek2.md` bestaan tegelijk. In beide bestanden staat dezelfde deadline. De vijf oorspronkelijke Markdown-bestanden staan nog in de hoofdmap.

### 9. Toon de werkmap in de geïntegreerde terminal

De **geïntegreerde terminal** is een paneel in dezelfde editor waarin je volgende les Git-opdrachten typt. Hier gebruik je hem alleen om te zien in welke map zo’n opdracht zou starten.

| Editor | Nieuwe terminal openen |
| --- | --- |
| VS Code | Kies **Terminal → New Terminal** terwijl de oefenmap openstaat. |
| Zed | Open `lesnotities.md` in het oefenproject. Open het opdrachtpalet en kies `workspace: new terminal`. |

Toon het pad met `Get-Location` in Windows PowerShell of met `pwd` op macOS of Linux. Opent je Windows-paneel **Command Prompt**, typ dan eerst `powershell` en druk op **Enter**. Typ daarna `Get-Location`. Vergelijk het laatste deel van het getoonde pad met de map in je bestandsboom. [VS Code · Geïntegreerde terminal](https://code.visualstudio.com/docs/terminal/basics) · [Zed · Geïntegreerde terminal](https://zed.dev/docs/terminal)

**Controlepunt.** De terminal toont als werkmap `Vault Ch2/miniVaultOefening`, eventueel met backslashes op Windows. Wijkt het pad af, controleer eerst of de map zelf openstaat en open een nieuwe terminal. Blijft het afwijken, noteer het werkpad en bespreek welke beginmap in je editor is ingesteld.

### 10. Onderbouw je resultaat

Toon je bestandsboom. Open de bron, leid de regel met het feedbackoverleg terug naar `lesnotities.md`, wijs de taak met deadline aan in de voorbereiding en controleer de archiefkopie. Wijs daarna hetzelfde hoofdpad aan in de geïntegreerde terminal.

```text
Vault Ch2/
└── miniVaultOefening/
    ├── agenda.md
    ├── lesnotities.md
    ├── procesbewijs.md
    ├── samenvatting.md
    ├── To-do.md
    ├── archief/
    │   └── overlegVoorbereidingWeek2.md
    └── voorbereiding/
        └── overlegVoorbereiding.md
```

**Eindcontrole.** Beide nieuwe bestanden kunnen vanuit de boom worden geopend. Elke link wijst naar de oorspronkelijke lesnotitie. Sluit en heropen de projectmap om te toetsen dat de bestanden op schijf staan. Bewaar de map. In [Ch3](../Ch3/leerpad.md) maak je er je eerste Git-checkpoint in.

## Als je verder wilt zoeken

| Situatie | Wat controleer je? |
| --- | --- |
| Bestand op naam gevonden in een andere projectmap | Bekijk het relatieve pad in de zoeker. Open het oefenproject opnieuw en herhaal de zoekactie. |
| Zoeken levert meerdere hits voor B204 op | Open de hit uit `lesnotities.md` en lees wat de bron over die afspraak zegt. |
| Het palet vindt de previewactie niet | Maak het `.md`-tabblad actief en typ in het opdrachtpalet alleen `preview`. |
| De archiefkopie staat naast het origineel | Kijk welke map bij het plakken geselecteerd was. Selecteer `archief` voor de kopie en controleer de bestandsnamen. |
| Het bestand eindigt op `.md.txt` of `.md.md` | Toon de extensies in de bestandsbeheerder en maak de naam exact zoals in de eindstructuur. |
| Je wilt Copilot Chat met het VIVES-model gebruiken | Volg [copilotProvider.md](referentie/copilotProvider.md). |
| Je wilt tonen hoe ver een agent buiten de workspace kan lezen | Volg [workspaceGrensTest.md](referentie/workspaceGrensTest.md) met een verzonnen code. |
| Je wilt uitgebreider oefenen met terminalcommando’s | Gebruik het [optionele terminalhoofdstuk](../optioneel/terminal/leerpad.md). |

## Tijdens de live lessen

Gebruik de [Marp-slides](cursus/slides.md) tijdens dezelfde stappen. De docent toont de gemeenschappelijke route in VS Code en laat per nieuwe actie kort de overeenkomstige bediening in Zed zien. Studenten doen de stap meteen mee in één editor.

De providerkoppeling en de grenstest zijn optionele docentdemo's. Ze vervangen de korte agentdemo of komen na de les; ze zijn geen extra verplichte stap voor studenten.

| Verstreken tijd | Week 2 | Week 3 |
| --- | --- | --- |
| 0–30 min | Stap 1 · Editor en oefenmap klaarzetten | Stap 6 · Hervatten, deadline en overleg onderscheiden |
| 30–60 min | Stap 2 · Projectmap en de bestandsboom | Stap 7 · Mappen maken in beide editors |
| 60–95 min | Stap 3 · Zoek een naam en een bronregel. Laatste 5 min: docentdemo met de agent | Stap 7 · Markdown schrijven, opslaan en tonen |
| 95–120 min | Stap 4 · Opdrachtpalet en preview | Stap 8 · Archiefkopie voordoen en meedoen |
| 120–135 min | Pauze | Pauze |
| 135–175 min | Stap 3–4 · Bronregel en opmaak zelf terugvinden | Stap 8 · Beide bestanden en hun bronlinks controleren |
| 175–210 min | Stap 5 · Sluiten en hervatten met een medestudent | Stap 9 · Terminal openen en het pad controleren |
| 210–240 min | Bron, pad en hervatpunt tonen | Stap 10 · Eindcontrole en brug naar Git |
