# Cursusvoorstel — Productief werken met AI en basistools

- **Doelgroep** · Eerste jaar bachelor Elektronica-ICT, VIVES Brugge
- **Omvang** · Voorstel van 5 ECTS, met 12 lesweken van telkens 4 contacturen
- **Werkvorm** · Eén doorlopende live build op de laptop van de student
- **Status** · Voorstel ter bespreking, 2 december 2026

## 1. Samenvatting

Studenten leren AI inzetten om een concreet resultaat te bereiken. Ze beschrijven wat ze willen opleveren, geven relevante context mee, kiezen een bruikbaar bestandsformaat en controleren de uitkomst. Ze starten met een eenvoudige opdracht aan een chatassistent en groeien naar een agent in hun editor die binnen afgesproken grenzen bestanden kan lezen en wijzigen.

De docent bouwt vooraan een **Life Organization Platform (LOP)** waarin studenten lesnotities, taken en verbanden tussen onderwerpen kunnen bijhouden. Studenten voeren iedere stap direct uit op hun eigen laptop. Obsidian maakt het resultaat zichtbaar. Dezelfde map met Markdown-bestanden is ook toegankelijk vanuit de terminal en kan met Git worden beheerd. Zo oefenen studenten één werkwijze die ze later ook in een codeproject, een documentatiemap of een andere editor kunnen toepassen.

## 2. Aanleiding en positionering

Een student die een assistent vraagt om «de les samen te vatten», laat het publiek, het gewenste eindproduct en de kwaliteitscriteria impliciet. Wie dat resultaat meteen overneemt of een agent een hele map laat bewerken, merkt fouten en ongewenste wijzigingen vaak pas achteraf op. De cursus maakt die keuzes expliciet. Studenten oefenen met opdrachten waarbij ze aan de hand van bronmateriaal en bestandswijzigingen kunnen zien of de uitkomst bruikbaar is.

De cursus start bij basiscomputergebruik. VS Code of Zed en de Git-basis worden vanaf nul behandeld. De uitgebreide terminaloefening staat achteraan als facultatief hoofdstuk. Semester 2 blijft de voorkeur van het voorstel. Stem bij de uitwerking af met B3N162 over de Git-basis en met B3N163 over de overdracht naar projectwerk. Hou bij de semesterkeuze rekening met de plek waar studenten AI-vaardigheden voor het eerst nodig hebben. Programmeerervaring en voorafgaande kennis van modelarchitectuur zijn overbodig voor de kernopdrachten.

## 3. Eindcompetenties

Na de cursus kan de student:

1. **Een AI-opdracht specificeren.** Bepalen wanneer AI geschikt is, doel en kwaliteitscriteria formuleren, relevante gegevens selecteren, een passend formaat vragen en de output tegen een bron controleren.
2. **In een projectmap werken.** In VS Code of Zed bestanden zoeken, lezen, aanmaken en organiseren. De hoofdmap controleren en de geïntegreerde terminal gebruiken voor de Git-opdrachten.
3. **Werk met Git beheren.** Een lokaal checkpoint maken, een wijziging verklaren op basis van een diff en een ongewenste, nog ongecommitte wijziging gericht herstellen.
4. **De onderdelen van een AI-systeem herkennen.** Bij een concrete taak onderscheiden welke rol het model, de context, de agent, het harnas, een tool en een skill spelen.
5. **Een agent veilig inzetten in de editor.** De werkmap en toegelaten bewerkingen afbakenen, sandbox en goedkeuring onderscheiden, een wijziging beoordelen en zo nodig terugdraaien.
6. **Uitvoering en review organiseren.** Een opdracht opsplitsen, een subagent een controle met eigen criteria geven en beslissen welke bevindingen een correctie vereisen.
7. **Herbruikbare agentinstructies beheren.** Een persoonlijke instructierepo inrichten, gedeelde en projectspecifieke afspraken toepassen en controleren welk gedrag die afspraken opleveren.

## 4. Didactiek en doorlopende case

### Live bouwen

Per les werkt de docent in een referentievault en toont een korte handeling met een zichtbaar resultaat. Studenten doen ze meteen na, controleren hun uitkomst en krijgen vervolgens een kleine variant om zelfstandig op te lossen. Gebruik per les één controlepunt waarop studenten duidelijk kunnen zien of ze klaar zijn voor de volgende stap. Met een checkpoint kunnen ze vanaf dezelfde beginsituatie hervatten.

Een les van vier uur kan bestaan uit 15 minuten terugblik, 105 minuten afwisselend demonstreren en bouwen, 15 minuten pauze, 75 minuten verder toepassen tijdens de les en 30 minuten controle en bespreking. In Ch1 staan ook de vervolgstappen in dezelfde begeleide live build. In de eerste weken krijgen studenten concrete stappen. Later krijgen ze vooral het doel, de grenzen en de criteria. Het naslagwerk bevat begrippen, commando’s, platformvarianten en uitgewerkte voorbeelden om tijdens of na de oefening te raadplegen.

### Life Organization Platform

- **Start met een mini-vault.** Open een gewone map met fictieve notities over een groepspresentatie in Obsidian. Maak in de eerste les vanuit die bron een gecontroleerde samenvatting, takenlijst en agenda in Markdown.
- **Gebruik tekst als werkmateriaal.** Markdown houdt notities leesbaar in de editor, de terminal en een Git-diff. Vergelijk in de eerste les dezelfde inhoud kort met HTML voor gestructureerde webpublicatie en Word voor een gevraagde documentoplevering.
- **Laat de case meegroeien met de opdrachten.** Studenten bewaren samenvattingen, leggen controleerbare links tussen lesnotities en verwerken expliciet vermelde taken in een eenvoudig Kanban-bord. Het bord blijft bruikbaar als Markdown met kolommen en afvinkbare taken. Een Obsidian-plugin kan het bord visueel weergeven. Graph view, uitgebreide metadata en bijkomende plugins dienen als verdieping.
- **Gebruik fictieve of gesaneerde les- en projectgegevens.** Studenten mogen de methode later op hun eigen notities toepassen. Voor demonstraties, agentopdrachten en beoordeling volstaat de oefenvault. Persoonlijke notities hoeven de oefenomgeving nooit in.

### Procesbewijs

Bij een AI-opdracht noteert de student kort het gewenste resultaat, de prompt of een veilige samenvatting ervan, de relevante output of diff en de eigen controle en correctie. Bij een basisopdracht zonder AI volstaat zichtbaar bewijs van de handeling, zoals een correcte bestandslocatie of een verklaarde Git-diff. Vanaf Ch3 kan een commit als checkpoint dienen.

## 5. Weekplanning

| Week | Hoofdstuk | Live handeling en controlepunt |
| --- | --- | --- |
| 1 | Ch1 · Doelgericht werken met AI | Open de mini-vault, vergelijk twee prompts en controleer de samenvatting, takenlijst en agenda tegen de lesnotities. |
| 2 | Ch2 · VS Code en Zed | Open de vault als projectmap. Zoek een bronregel en bekijk kort hoe een agent diezelfde afspraak opzoekt en de bron aanwijst. |
| 3 | Ch2 · VS Code en Zed | Maak een voorbereidingsnotitie, archiveer een kopie en controleer het pad in de geïntegreerde terminal. |
| 4 | Ch3 · Basis Git | Zet de vault onder lokaal versiebeheer. Toon een eerste commit en verklaar wat staged is. |
| 5 | Ch3 · Basis Git | Bekijk en herstel een ongewenste wijziging. Bekijk vervolgens de GitHub-remote, een aparte branch en een pull request. |
| 6 | Ch4 · Onderdelen van een AI-systeem | Neem de zoekdemo uit Ch2 opnieuw op. Volg de taak van opdracht tot toolresultaat en wijs de onderdelen aan. |
| 7 | Ch5 · Codex in de editor | Koppel Codex in VS Code of Zed. Controleer de werkmap en leesmodus en laat één bron verifiëren. |
| 8 | Ch5 · Codex in de editor | Laat één bestand wijzigen, controleer de diff en herstel het checkpoint. Vergelijk ook hoeveel werk de editor- en agentroute kosten. |
| 9 | Ch6 · Geavanceerd prompten en review organiseren | Laat een agent een les samenvatten, taken in het bord verwerken en links voorstellen. Controleer een eerste resultaat tegen de bron. |
| 10 | Ch6 · Geavanceerd prompten en review organiseren | Verifieer de bevindingen van een subagent en neem een besluit. Oefen daarna hoe een lokale agent een branch en concept-pull-request oplevert voor peerreview. |
| 11 | Ch7 · Een persoonlijke AGENTS-repo | Activeer gedeelde afspraken in de oefenvault en check of de agent een concrete afspraak in een nieuwe sessie toepast. |
| 12 | Integratieproef | Werk met nieuw fictief lesmateriaal en pas dezelfde werkwijze kort toe op een projectlogboek buiten Obsidian. |

## 6. Hoofdstukfiches

### Ch1 — Doelgericht werken met AI

**Live demo.** Open de mini-vault met fictieve notities over een groepspresentatie. Vergelijk «Vat deze les samen» met een precieze opdracht voor drie bestanden: `samenvatting.md`, `To-do.md` en `agenda.md`. Controleer in de bron de kernbegrippen, expliciete taken en het afgesproken overleg. Laat zien hoe je een onbevestigde presentatiedatum herkent, corrigeert en buiten de agenda houdt.

**Student doet en toont.** Voer de stappen meteen uit terwijl de docent ze voordoet. Kies bij drie korte taken of AI nuttig is en bouw samen een opdracht met doel, publiek, context, formaat en acceptatiecriteria. Sla de drie gecontroleerde Markdown-bestanden lokaal op. Wijs aan welke tekst, bijlagen en via tools opgehaalde gegevens een clouddienst kan verwerken. Zoek samen in de voorwaarden van de gekozen dienst op of en waarvoor die gegevens kunnen worden bewaard of hergebruikt.

**Naslag.** Promptopbouw, iteratie, broncontrole, dataminimalisatie, account- en aanbiederinstellingen, academische integriteit en formaatkeuze. Voeg een korte vergelijking van Markdown, HTML en Word toe met hetzelfde bronfragment.

### Ch2 — Werken in VS Code en Zed

**Live demo.** Open de fictieve vault als projectmap in beide editors. Toon de bestandsboom, zoeken op naam en inhoud, het opdrachtpalet, Markdown-preview en de geïntegreerde terminal. Studenten kiezen één editor voor de oefening. Toon in de eerste les ook kort hoe een agent een afspraak opzoekt en de bron aanwijst. Studenten vergelijken dat antwoord met wat ze zelf vonden. Bij zelfstudie is er een voorbereide uitvoer.

**Student doet en toont.** Zoek de bronregel van het overleg, maak de voorbereidingsnotitie en archiveer een kopie. Toon in de bestandsboom en de terminal dezelfde hoofdmap. In Ch5 koppel je Codex aan die editor.

**Naslag.** Projectmap, relatieve bestandslinks en dagelijkse editorhandelingen. Uitgebreide terminalvaardigheden staan in het [optionele terminalhoofdstuk](optioneel/terminal/leerpad.md).

### Ch3 — Basis Git

**Live demo.** Initialiseer de oefenvault en leg met `git status`, `git add` en `git commit` een checkpoint vast. Bekijk geschiedenis en verschillen met `git log` en `git diff`. Breng een gewenste en een ongewenste wijziging aan in twee verschillende oefenbestanden. Bekijk de diff en herstel alleen het ongewenst gewijzigde bestand met `git restore`. Toon hoe `.gitignore` lokale werkbestanden buiten volgende commits houdt en waarom je vóór een commit de inhoud controleert.

**Student doet en toont.** Maak lokaal een checkpoint, leg uit wat de werkmap, staging en commit van elkaar onderscheidt en laat met een diff zien dat de gewenste wijziging behouden bleef. De docent toont daarna op GitHub hoe een remote werkt met push, pull en clone, en hoe een wijzigingsbranch via een pull request nagekeken kan worden. De lokale kernopdracht is zelfstandig uitvoerbaar zonder GitHub-account.

**Naslag.** Git en GitHub, staging, geschiedenis, diff, herstel, ignore-regels, remotes, branches en pull requests. Mergeconflicten kunnen kort aan bod komen als aansluiting op het projectvak.

### Ch4 — Onderdelen van een AI-systeem

**Live demo.** Neem de zoektaak uit Ch2 opnieuw op. Maak zichtbaar welke opdracht en context het model krijgt, hoe het harnas tools en rechten beschikbaar stelt, welke tool de bestanden doorzoekt en hoe de agent het resultaat gebruikt in een volgende stap. Toon bij dezelfde taak een skill met herbruikbare instructies voor de aanpak. Gebruik een vooraf voorbereide sessie zodat studenten zich op de onderdelen kunnen concentreren.

**Student doet en toont.** Label in één kort uitvoeringsspoor het model, de context, de agent, het harnas, de tool en de skill. Leg uit waar een bestandsinstructie vandaan kwam, welke component de toegang begrenst en wat er verandert als de relevante lesnotitie uit de context ontbreekt.

**Naslag.** Tokens, contextvenster, tools, skills, agentlus en instructiebronnen. Modeltraining, embeddings, RAG, MCP en verschillen tussen lokaal en cloud kunnen als verdieping worden geraadpleegd.

### Ch5 — Codex veilig gebruiken in de editor

**Live demo.** Koppel de officiële Codex-extensie in VS Code of externe Codex via ACP in Zed. Start in de fictieve projectmap met verifieerbare leesmodus. Controleer een bronantwoord en bespreek welke gegevens de dienst verwerkt.

**Student doet en toont.** Maak een checkpoint, lees in leesmodus een wijzigingsvoorstel en geef één wijziging met een aparte opdracht vrij. Controleer de diff en herstel het testbestand. Onderscheid werkmap, sandbox, goedkeuringsbeleid en eigen vrijgave. Vergelijk een gewone bronzin met een onverwachte instructie in fictieve brondata.

**Keuzeoefening.** Vergelijk een snelle zoekactie in de editor met het verwerken van meerdere notities. Weeg voor dat tweede type taak de handmatige en de agentroute af. Tel de tijd voor opdracht, broncontrole en eventuele correcties mee. Motiveer welke aanpak je zou herhalen.

**Uitwijkroute.** Gebruik Codex CLI in de geïntegreerde terminal als de editorintegratie ontbreekt. Gebruik een lokale voorbeeldsessie met diff wanneer een lesaccount of verifieerbare begrenzing ontbreekt.

### Ch6 — Geavanceerd prompten en review organiseren

**Live demo.** Geef een uitvoerende agent een fictieve lesnotitie met expliciete taken en enkele verwante notities. Laat hem een studiefiche maken, de taken aan het Kanban-bord toevoegen en mogelijke links voorstellen. Leg vooraf vast welke bestanden hij mag wijzigen en aan welke criteria elk resultaat voldoet. Laat een subagent vervolgens in een aparte, leesgerichte review de bron en de wijzigingen beoordelen. Geef die reviewer het doel en de controlecriteria en laat hem per bevinding de vindplaats en een herstelvoorstel geven.

**Student doet en toont.** Schrijf een uitvoeringsprompt en een reviewprompt. Laat de reviewer controleren of de samenvatting de bron volgt, de taken werkelijk in de lesnotitie staan, het bord geen dubbels heeft en de links naar bestaande, relevante notities wijzen. Verifieer een bevinding zelf aan de hand van bron, bord en diff. Beslis onderbouwd welke correcties je verwerkt en bekijk de uiteindelijke wijziging.

**GitHub-verdieping.** Trek het laatste lesuur uit voor het [leerpad met een lokale GitHub-workflow](Ch6/githubLeerpad.md). In een aparte fictieve oefenrepo werkt Codex CLI of Claude Code aan een issue op een eigen branch. De student controleert de lokale diff en geeft de push en de concept-pull-request apart vrij. Een medestudent reviewt, waarna de auteur een tweede commit naar dezelfde branch pusht en het team over opname beslist. De werkrepo en GitHub CLI staan vóór de les klaar. Met een lokale uitwijkroute blijven de Git-diff en het reviewbesluit oefenbaar.

**Naslag.** Taakdecompositie, rolafbakening, subagents, onafhankelijke review, voorbeelden in prompts, contextselectie en criteria per deelresultaat.

### Ch7 — Een persoonlijke AGENTS-repo

**Live demo.** Maak buiten de vault een aparte persoonlijke repo met een `AGENTS.md` voor gedeelde werkafspraken, een `journal/` voor genomen werkbesluiten en `prompts/` voor herbruikbare opdrachten. Plaats voor de Codex-route een eigen `AGENTS.md` in de hoofdmap van de oefenvault. Neem daarin de relevante gedeelde afspraken op en voeg lokale afspraken toe, zoals het pad naar het bord. Controleer in een nieuwe sessie of de agent het correcte doelbestand gebruikt.

**Student doet en toont.** Stel een eigen repo samen, leg een werkbesluit vast en maak één prompt herbruikbaar. Toon welke afspraak algemeen geldt en welke bij de oefenvault hoort. Laat in een nieuwe sessie zien dat de agent die afspraken volgt door een concreet resultaat te beoordelen.

**Naslag.** Instructiebronnen en volgorde per harnas, korte testbare instructies, een append-only werkjournal, curated memory en symlinks. Behandel curated memory en symlinks als uitbreidingen, met aandacht voor toolgedrag en bestandstoegang.

## 7. Conceptdekkingsmatrix

| Competentie | Eerste toepassing | Hergebruik | Bewijs |
| --- | --- | --- | --- |
| 1 · AI-opdracht, data, formaat en verificatie | Ch1 | Ch5–Ch7 en integratie | Herschreven opdracht, gecontroleerde output en datakeuze |
| 2 · Editor, projectmap en bestanden | Ch2 | Ch3, Ch5 en examen | Correcte projectmap, gevonden bronregel en opgeslagen bestanden |
| 3 · Git-checkpoint, diff en herstel | Ch3 | Ch5–Ch6, integratie en examen | Commit, verklaarde diff en aantoonbaar gericht herstel |
| 4 · Model, context, agent, harnas, tool en skill | Ch4 | Ch5 en integratie | Gelabeld uitvoeringsspoor en uitleg van de rol van elk onderdeel |
| 5 · Workspace, sandbox en toestemming | Ch5 | Ch6, integratie en examen | Gekozen instellingen, beoordeling van een actie en gecontroleerde bestandswijziging |
| 6 · Decompositie, subagent en review | Ch6 | Integratie | Uitvoeringsprompt, reviewprompt en beslissingen met controlebewijs |
| 7 · Gedeelde instructies, journal en prompts | Ch7 | Integratie | Instructierepo en aangetoond gedrag in een nieuwe sessie |

## 8. Evaluatie

### Voorgestelde weging

| Onderdeel | Gewicht | Wat het meet |
| --- | --- | --- |
| Portfolio | 30% | Opdrachten en controles uit Ch1–Ch7, met korte procesbewijzen bij AI-gebruik |
| Integratieproject | 30% | Zelfstandige toepassing in week 12, met gecontroleerde wijzigingen en een korte mondelinge verdediging |
| Individueel praktijkexamen | 40% | Zelfstandig werken in de editor en met Git, en veilige inzet van AI op een kleine nieuwe taak |

Deel A van het praktijkexamen (50% van het examen) is zonder AI. De student navigeert naar een oefenvault, vindt een bestand, maakt een lokaal checkpoint en herstelt een ongewenste wijziging. In deel B (50%) stelt de student een afgebakende AI-opdracht op, kiest passende agentinstellingen, controleert de diff en motiveert de eindbeslissing. De beoordelaar krijgt uitsluitend fictief of gesaneerd werkmateriaal en relevant procesbewijs.

### Integratieproef in week 12

De student krijgt een fictieve lesnotitie met taken en verwijzingen naar enkele bestaande notities. Vanuit een lokaal checkpoint stelt de student een opdracht op om de les samen te vatten, het bord bij te werken en relevante links toe te voegen. De student activeert projectafspraken, legt toegestane bestanden en acties vast, laat de resultaten gericht reviewen en levert een gecontroleerde diff op. In de korte verdediging legt de student uit welk deel van het werk het model, de agent en een tool uitvoerden, welke reviewbevinding werd nagekeken en waarom de uiteindelijke wijziging aanvaardbaar is.

De [korte transferopdracht](integratie/leerpad.md) gebruikt een Elektronica-ICT-projectmap buiten Obsidian. De student selecteert de relevante bronnen bij tegenstrijdige afspraken, werkt alleen `openPunten.md` bij en verklaart een bronkeuze en de gecontroleerde diff.

### Rubric

| Criterium | Voldoende | Sterk |
| --- | --- | --- |
| Opdrachtkwaliteit en datakeuze | Doel, relevante context, formaat en criteria zijn duidelijk. Alleen toegelaten oefengegevens worden gebruikt. | De student onderbouwt waarom AI voor deze taak past, welke context nodig is en hoe de gekozen uitvoer verder gebruikt wordt. |
| Zelfstandig werken met de editor en Git | Vindt en beheert de juiste bestanden, maakt een checkpoint en verklaart een diff. | Kan een specifieke wijziging veilig herstellen en toont met Git dat ander werk behouden bleef. |
| Agentveiligheid en systeembegrip | Werkt binnen de afgesproken map en acties en licht workspace, sandbox en goedkeuring toe. | Verbindt de ingestelde grenzen met een waargenomen toolactie en motiveert de beslissing bij een onverwacht verzoek. |
| Review en verificatie | Controleert de relevante output tegen bron, links, taken en diff. | Geeft de reviewer concrete criteria en onderbouwt per relevante bevinding de acceptatie of correctie. |
| Herbruikbare instructies | Toont een gedeelde afspraak, een projectafspraak en het effect in de oefenvault. | Kan de werkwijze in een nieuwe sessie reproduceren en toelichten welke instructie het gedrag bepaalde. |

## 9. Werkbelasting en randvoorwaarden

| Activiteit | Voorgestelde uren |
| --- | --- |
| Contactonderwijs (12 × 4 uur) | 48 |
| Zelfstandig oefenen | 30 |
| Integratieproject | 30 |
| Examenvoorbereiding en examen | 20 |
| Herhaling, feedback en buffer | 10 |
| **Totaal** | **138** |

- **Werkplek.** Laptop met Obsidian, VS Code of Zed en Git. Gebruik de geïntegreerde terminal voor de voorgedane Git-commando’s. Voorzie bruikbare startbestanden en checkpoints voor elk platform.
- **Toegang.** De gezamenlijke agentroute gebruikt Codex in VS Code of Zed. Codex CLI in de geïntegreerde terminal dient als alternatief. Bevestig vóór de lesuitwerking hoe alle studenten toegang krijgen tot de benodigde CLI- en subagentfuncties en welke accounts en instellingen de opleiding kan aanbieden. Voorzie bij tijdelijke uitval een reeds opgenomen sessie en diff waarmee studenten de controle kunnen oefenen. Plan de praktische uitvoering zodra de toegang hersteld is.
- **Gegevens.** Gebruik fictieve of gesaneerde voorbeelden, inclusief in prompts, remotes, sessielogs en ingeleverd bewijs. Leg voor de gekozen lesaccounts uit welke gegevens naar de aanbieder gaan en welke voorwaarden en bewaartermijnen gelden. Volg het geldende schoolbeleid.
- **Versies.** Leg bij de lessen vast met welke versies de commando’s en agentmodi zijn getest. Controleer de hoofdroute op Windows, macOS en Linux, inclusief de mogelijkheden voor lees- en schrijfbegrenzing en subagentreview.

## 10. Lesmaterialen en verdere uitwerking

Voorzie een mini-vault en checkpoints voor de tussenstappen. Gebruik fictieve lessen, een eenvoudig Markdown-bord en een tweede set lesmateriaal voor de integratieproef. Werk per hoofdstuk een stapsgewijs leerpad uit met beknopte uitleg, handelingen en controlepunten. Studenten kunnen zelfstandig werken en de docent volgt dezelfde stappen live. Publiceer het beproefde studentenmateriaal en de rubric via Toledo.

De leerpaden van [Ch1](Ch1/leerpad.md) tot en met [Ch7](Ch7/leerpad.md) bouwen op elkaar voort. Elk leerpad kan zelfstandig worden doorlopen en heeft Marp-slides voor de live les. Ch3, Ch5 en Ch6 beslaan twee lesweken; Ch4 en Ch7 één week. De bijhorende startbestanden en referentiebestanden staan per hoofdstuk in dezelfde map.

Begin met een proef van Ch1–Ch3 op de drie platformroutes. Kijk in Ch2 hoeveel lestijd studenten nodig hebben om zelfstandig een bron terug te vinden en hun projectmap te hervatten. Als dat vlot lukt, gebruik dan een deel van de tweede editorles voor een zelfstandige variant. Test daarna beide editorintegraties en de Codex-route voor Ch5–Ch7 met de beoogde accounts. Beproef daarna het volledige leerpad met een pilot.

De semesterkeuze, de schoolaccounts en het definitieve evaluatiegewicht en examenformat blijven open voor afstemming met de opleiding. Stem ook de overlap met Git en projectwerk af.

## 11. Naslagbronnen voor de uitwerking

- Obsidian en Markdown in de vault. [Obsidian Help](https://help.obsidian.md/)
- Basis Git en remotes. [Git-documentatie](https://git-scm.com/doc) en [GitHub Docs](https://docs.github.com/)
- Editors en agentintegraties. [VS Code](https://code.visualstudio.com/docs), [Codex in de IDE](https://learn.chatgpt.com/docs/ide) en [externe agents in Zed](https://zed.dev/docs/ai/external-agents).
- Projectinstructies voor agents. [AGENTS.md](https://agents.md/)

## Optioneel — Werken met de terminal

Na het kerntraject kunnen studenten het [optionele leerpad](optioneel/terminal/leerpad.md) volgen. Daar oefenen ze navigeren, zoeken, aanmaken, kopiëren en verplaatsen in PowerShell of de shell van macOS/Linux. De kernhoofdstukken en het examen veronderstellen alleen de opdrachten die in de betrokken hoofdstukken worden getoond.
