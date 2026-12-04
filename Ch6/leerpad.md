# Ch6 — Geavanceerd prompten en review organiseren

In Ch5 liet je één agent één afgebakende wijziging uitvoeren. Je bekeek eerst het voorstel, controleerde daarna de diff en herstelde wat niet klopte. Nu krijgt de agent een grotere opdracht met drie deelresultaten: een studiefiche, een bijgewerkt Kanban-bord en een voorstel voor links. Je splitst die opdracht op, bakent de rollen af en laat een tweede, onafhankelijke reviewer controleren. Daarna beslis je zelf welke correcties meegaan.

Je werkt in `miniVaultOefening`, de oefenvault die je in Ch2 aanmaakte en in Ch3 onder Git plaatste. De vault heeft een checkpoint. Je voegt in deze twee weken twee bestanden toe: een tweede fictieve les en een Kanban-bord.

- [Week 9 · Uitvoeren en zelf controleren](#week-9--uitvoeren-en-zelf-controleren)
- [Week 10 · Onafhankelijk reviewen en beslissen](#week-10--onafhankelijk-reviewen-en-beslissen)
- [Tijdsindeling voor de live lessen](#tijdens-de-live-lessen)

| Bestand | Wat vind je erin? |
| --- | --- |
| `lesnotitiesPresentatie.md` | De tweede fictieve les met expliciete taken en verwijzingen |
| `bord.md` | Het Kanban-bord met de kolommen Te doen, Bezig en Klaar |
| `uitvoeringsPrompt.md` | De prompt die jij aan de uitvoerende agent geeft |
| `reviewPrompt.md` | De prompt die jij aan de reviewer geeft |
| `studiefichePresentatie.md` | Het resultaat van de uitvoerende agent |
| `reviewVerslag.md` | Het verslag van de onafhankelijke reviewer |
| `procesbewijs.md` | Je eigen controles en beslissingen |

## Wat heb je hieraan?

Je agent levert een nette studiefiche en een bijgewerkt bord, en het ziet er allemaal verzorgd uit. Maar je hebt geen idee of de taken echt uit de les komen, of de deadlines kloppen en of er ergens een dubbel staat. Zelf alles nalezen is veel werk, en een tweede agent zomaar vertrouwen voelt ook niet veilig: die klinkt minstens even overtuigend.

In dit hoofdstuk splits je de opdracht op in deelresultaten met elk een eigen criterium. Je zet een onafhankelijke reviewer in die alleen leest en per bevinding een vindplaats en herstelvoorstel geeft. Daarna verifieer je elke bevinding zelf en beslis je wat er meegaat. Zo houd jij de beslissing, ook als de reviewer fout zit.

## Begin met een checkpoint

Een **checkpoint** is een commit waarvan je later de diff kunt bekijken. De reviewer heeft een vaste baseline nodig. Zonder checkpoint weet je niet welke regels de agent heeft toegevoegd en welke al in de vault stonden.

1. Open de hoofdmap van `miniVaultOefening` in VS Code of Zed. Open de geïntegreerde terminal en controleer met `git rev-parse --show-toplevel` of de Git-hoofdmap overeenkomt met de geopende map. Begin bij een schone Git-status, zoals aan het eind van [Ch5](../Ch5/leerpad.md).
2. Kopieer [`lesnotitiesPresentatie.md`](startbestanden/lesnotitiesPresentatie.md) en [`bord.md`](startbestanden/bord.md) naar de hoofdmap van de vault. Kopieer [`reviewPrompt.md`](startbestanden/reviewPrompt.md) ook naar de vault. Dat laatste bestand is nog een template; je vult het in week 10 aan.
3. Controleer dat de drie bestanden naast `lesnotities.md` staan en dat `git status` hen als nieuwe bestanden toont.

```bash
git status --short
git log --oneline -n 3
```

4. Voeg de drie startbestanden toe en leg het checkpoint vast. De reviewprompt is nog een template; je past hem in week 10 aan. Door hem nu mee te committen, blijft de Git-status proper.

```bash
git add lesnotitiesPresentatie.md bord.md reviewPrompt.md
git commit -m "Ch6: startbestanden toevoegen"
git log --oneline -n 2
```

**Controlepunt.** `git status` is proper. De bovenste commit heet «Ch6: startbestanden toevoegen». Je kunt in de vault `lesnotitiesPresentatie.md`, `bord.md` en `reviewPrompt.md` aanwijzen. Noteer de korte hash van elke commit; je gebruikt ze in week 10 om de diff te controleren.

## Week 9 — Uitvoeren en zelf controleren

### 1. Lees de nieuwe les en benoem de deelresultaten

Open `lesnotitiesPresentatie.md`. De les bevat drie expliciete taken. Eén daarvan bestaat al in je vault. Eén verwijzing wijst naar een bestand dat niet bestaat.

| Taak in de les | Deadline in de les | Bestaat al? |
| --- | --- | --- |
| Maak per dia een spreeknotitie van maximaal vijf steekwoorden. | Vrijdag 11 december 2026, 17.00 uur | Nee |
| Lees de feedback op je eigen voorstel. | Woensdag 9 december 2026, 12.00 uur | Ja, in `To-do.md` en in `bord.md` |
| Oefen de volledige presentatie minstens één keer met een timer. | Niet vermeld | Nee |

| Verwijzing in de les | Bestaat het doel? | Relevant voor deze les? |
| --- | --- | --- |
| `lesnotities.md` | Ja | Ja, de eerste les |
| `voorbereiding/overlegVoorbereiding.md` | Ja | Ja, de actuele voorbereiding |
| `presentatierichtlijnen.md` | Nee | Onbekend, de inhoud ontbreekt |
| `bord.md` | Ja | Ja, het bord dat je bijwerkt |

De les zegt ook dat datum, tijd en plaats van de definitieve presentatie nog niet bevestigd zijn. Dat is een **open punt**, geen ontbrekende taak.

**Controlepunt.** Je kunt de dubbele taak aanwijzen, de dode link benoemen en zeggen welke presentatiegegevens niet bevestigd zijn. Je hebt nog niets gewijzigd.

### 2. Verdeel de rollen en de bestanden

Bij een grotere opdracht splits je het werk in **deelresultaten**. Elk deelresultaat krijgt een uitvoerder, een toegelaten bestand en een criterium. Zo weet je achteraf wie wat mocht doen.

| Deelresultaat | Uitvoerder | Toegelaten bestand | Criterium |
| --- | --- | --- | --- |
| Studiefiche met de lesinhoud en taken | Uitvoerende agent | `studiefichePresentatie.md` (nieuw) | Elke taak en deadline komt uit de les. |
| Bord bijwerken | Uitvoerende agent | `bord.md` (bestaand) | Elke taak staat hoogstens één keer in het bord. |
| Links voorstellen | Uitvoerende agent | Sectie in de studiefiche | Elke link bestaat en is relevant. |
| Onafhankelijke review | Reviewer-subagent | Geen, alleen lezen | Elke bevinding heeft een vindplaats en een herstelvoorstel. |
| Beslissing en eindcontrole | Jij | Alle bestanden | Je kunt elke correctie aan de bron koppelen. |

De agent mag **niet** aan `To-do.md`, `agenda.md`, `lesnotities.md` of `lesnotitiesPresentatie.md` komen. `To-do.md` leest hij alleen om dubbels te herkennen.

**Controlepunt.** Je kunt twee schrijfbare bestanden aanwijzen en per deelresultaat één toetsbaar criterium noemen. Je kunt uitleggen waarom de reviewer niets schrijft.

### 3. Schrijf de uitvoeringsprompt

Een goede uitvoeringsprompt bevat meer dan een doel. Ze legt ook vast welke context telt, welke bestanden gewijzigd mogen worden en waaraan elk deelresultaat moet voldoen.

| Bouwsteen | Wat leg je vast? |
| --- | --- |
| Rol | Een uitvoerende agent in deze vault, geen onderzoeker en geen reviewer. |
| Doel | De les verwerken in een studiefiche en het bord bijwerken. |
| Context | `lesnotitiesPresentatie.md` als enige inhoudelijke bron, `bord.md` voor bestaande taken, `To-do.md` alleen lezen. |
| Toegelaten wijzigingen | `studiefichePresentatie.md` aanmaken en `bord.md` wijzigen. |
| Criteria per resultaat | Taken één keer, deadlines letterlijk, geen onbevestigde gegevens, alleen bestaande en relevante links. |
| Werkwijze | Eerst een plan tonen, dan pas schrijven. |
| Stopvoorwaarde | Stop en meld het als een bestand buiten de lijst nodig is. |
| Voorbeelden | Eén goede bordregel en één dubbel dat hij moet vermijden. |

Maak `uitvoeringsPrompt.md` in de vault en vul de bouwstenen in. Gebruik dit skelet en vervang de delen tussen vierkante haken.

```text
Rol: Je bent een uitvoerende agent in de oefenvault miniVaultOefening.

Doel: [wat de agent moet opleveren]

Context:
- Lees [bronbestand] als enige inhoudelijke bron.
- Lees [bordbestand] om bestaande taken te herkennen.
- Lees [takenbestand] alleen om dubbels te herkennen. Wijzig het niet.

Toegelaten wijzigingen:
- [nieuw bestand]
- [bestaand bestand]
- Wijzig geen ander bestand en maak geen nieuwe notities aan.

Resultaat 1 · [bestandsnaam]
- [criterium]
- [criterium]

Resultaat 2 · [bestandsnaam]
- [criterium]
- [criterium]

Werkwijze:
1. Toon eerst een plan.
2. Wacht op goedkeuring.
3. Voer daarna alleen de toegelaten wijzigingen uit.
4. Stop en meld het als je een bestand buiten de lijst nodig hebt.

Voorbeeld van een goede bordregel:
[één regel]

Voorbeeld van een fout die je moet vermijden:
[één regel met uitleg]
```

Een volledig uitgewerkt voorbeeld staat in [`voorbeeldUitvoeringsPrompt.md`](referentie/voorbeeldUitvoeringsPrompt.md). Vergelijk het met je eigen prompt en niet omgekeerd: jouw prompt moet bij jouw vault passen.

Leg de prompt vast vóór je de agent start. Zo bevat de latere diff van het agentresultaat alleen de bestanden die de agent mocht wijzigen.

```bash
git add uitvoeringsPrompt.md
git commit -m "Ch6: uitvoeringsprompt"
```

**Controlepunt.** Een medestudent kan in jouw prompt de rol, de bron, de twee toegelaten bestanden, minstens één criterium per resultaat en de stopvoorwaarde aanwijzen. De prompt staat in een eigen commit. Staat er alleen een doel, dan is de prompt nog niet klaar.

### 4. Laat de agent eerst plannen en dan uitvoeren

Start een nieuwe lokale Codex-sessie voor `miniVaultOefening`, in de Codex-zijbalk van VS Code of als **External Agent** in Zed. Gebruik de modus voor alleen lezen uit [Ch5](../Ch5/leerpad.md#3-stel-de-leesgrens-in-vóór-je-de-opdracht-verstuurt). Is die modus in je editor niet verifieerbaar, gebruik de [CLI-route](../Ch5/startbestanden/leesMij.md#codex-cli-in-de-geïntegreerde-terminal) in de geïntegreerde terminal. Geef de prompt uit `uitvoeringsPrompt.md` en vraag eerst het plan.

Controleer het plan vóór je goedkeurt:

- Noemt hij de dubbele taak en slaat hij ze over?
- Noemt hij de dode link en stelt hij voor om ze niet over te nemen?
- Blijft hij binnen de twee toegelaten bestanden?
- Gebruikt hij `lesnotitiesPresentatie.md` als inhoudelijke bron?

Kies pas na je controle een modus die binnen de workspace mag schrijven. Stuur in een tweede bericht dat de agent het beoordeelde plan mag uitvoeren en alleen `bord.md` en `studiefichePresentatie.md` mag wijzigen. Weiger verzoeken om ruimere rechten. Bekijk na de uitvoering in de geïntegreerde terminal wat er veranderd is.

```bash
git status --short
git diff --stat
git diff -- bord.md
```

`studiefichePresentatie.md` is nieuw en staat nog niet in Git. `git diff` toont dat bestand dus niet. Open het rechtstreeks in je editor. `git diff -- bord.md` toont de regels die in het bord zijn toegevoegd of verwijderd.

Werk je zonder agentaccount, zet dan zelf de studiefiche en het bord uit de bijlage van het [voorbeeldreviewverslag](referentie/voorbeeldReview.md#bijlage--beoordeeld-resultaat) in je oefenkopie. Sla de voorbeeldwijziging aan `To-do.md` over. Laat de fouten in de twee oefenbestanden staan voor de review en noteer dat je de uitvoer hebt nagebootst.

**Controlepunt.** Alleen `studiefichePresentatie.md` en `bord.md` zijn gewijzigd. Is er een bestand buiten de lijst gewijzigd, noteer dat als bevinding voor de review; corrigeer het nog niet. Het plan noemde minstens één risico uit de les. Je kunt de nieuwe studiefiche openen en de gewijzigde bordregels aanwijzen.

### 5. Controleer het eerste resultaat zelf tegen de bron

Een eerste resultaat ziet er vaak overtuigend uit. Controleer het toch regel per regel. Gebruik dezelfde criteria die je in de prompt hebt gezet.

| Wat controleer je? | Waar? | Verwachte uitkomst |
| --- | --- | --- |
| Aantal taken | Studiefiche | Drie expliciete taken, elk één keer |
| Deadlines | Studiefiche | Twee datums letterlijk, één keer `deadline niet vermeld` |
| Onbevestigde gegevens | Studiefiche | Geen datum, tijd of plaats voor de definitieve presentatie |
| Dubbels | Bord | «Lees de feedback» staat één keer |
| Verzonnen taken | Bord | Elke bordtaak komt uit een les of uit `To-do.md` |
| Links | Studiefiche | Elk doel bestaat en is relevant |

Open `bord.md` in je editor en zoek binnen het bestand naar «Lees de feedback» met **Ctrl+F** of **Cmd+F**. Bekijk hoeveel overeenkomsten in het bord staan. Zoek daarna `presentatierichtlijnen.md` met de bestandszoeker van je editor. Geen resultaat is hier de verwachte uitkomst. Zoek ook desgewenst via de geïntegreerde terminal:

**macOS en Linux**

```bash
grep -n 'Lees de feedback' bord.md
ls presentatierichtlijnen.md
```

**Windows PowerShell**

```powershell
Select-String -LiteralPath '.\bord.md' -Pattern 'Lees de feedback' -SimpleMatch
Test-Path -LiteralPath '.\presentatierichtlijnen.md'
```

**Controlepunt.** Je hebt minstens één afwijking zelf gevonden en genoteerd met de vindplaats. Je weet ook wat je zelf niet zeker weet. Dat laatste is precies wat de review straks moet aanvullen.

### 6. Leg het agentresultaat vast als checkpoint

Leg het resultaat vast zoals het is. Corrigeer nu nog niets. Zo krijgt de reviewer een vaste diff en kun je later aantonen wat de review heeft opgeleverd.

```bash
git add -A
git commit -m "Ch6: eerste agentresultaat"
git log --oneline -n 2
```

**Controlepunt.** `git status` is proper. De bovenste commit heet «Ch6: eerste agentresultaat». Je kunt met `git show --stat HEAD` tonen welke bestanden in dat resultaat zitten.

## Week 10 — Onafhankelijk reviewen en beslissen

### 7. Schrijf de reviewprompt

Een **onafhankelijke review** betekent dat de reviewer niet meeschreef aan het resultaat. Hij krijgt alleen de bron, de gewijzigde bestanden, de diff en jouw criteria. Zijn oordeel is een voorstel; jij beslist.

Open `reviewPrompt.md` en vul de plaatsen tussen vierkante haken aan. De criteria staan er al in. Controleer of elk criterium toetsbaar is: je moet het aan een bestand of een regel kunnen koppelen.

| Criterium | Toetsbaar omdat je kunt aanwijzen… |
| --- | --- |
| 1 · Taken komen uit de bron | de taakzin in de les en dezelfde taak in de studiefiche |
| 2 · Deadlines komen uit de bron | de datum in de les en de overgenomen datum |
| 3 · Geen onbevestigde gegevens | de zin die de presentatie onbevestigd noemt |
| 4 · Geen dubbels in het bord | twee gelijke regels of het ontbreken daarvan |
| 5 · Links bestaan en zijn relevant | het doelbestand en de context waarin de link staat |
| 6 · Alleen toegelaten bestanden | de lijst uit `git show --stat` |

Voeg in de prompt de korte hash van je agentresultaat en de uitvoer van de diff toe. Kan de reviewer zelf Git lezen, verwijs dan naar de commit. Kan hij dat niet, plak de diff in de prompt.

**Controlepunt.** Je prompt zegt dat de reviewer alleen leest, welke bestanden hij beoordeelt, welke zes criteria gelden en welk formaat elke bevinding heeft. Elke bevinding moet een vindplaats en een herstelvoorstel krijgen.

### 8. Laat een subagent onafhankelijk reviewen

Gebruik een **subagent** voor de review als jouw Codex-sessie die mogelijkheid aanbiedt. Geef de reviewer alleen de reviewprompt, de bron en de diff. Kun je geen subagent apart begrenzen of ondersteunt jouw editorroute dat niet, open dan een nieuwe lokale Codex-sessie in leesmodus in de editor of via de CLI-route uit Ch5. Gebruik het gesprek van de uitvoerende agent alleen voor de uitvoering. De reviewer krijgt de bron en de diff als afzonderlijke opdracht. Zonder toegang kun je dezelfde criteria handmatig doorlopen en in je procesbewijs vermelden welke route je volgde.

Vraag per bevinding:

- de **vindplaats**: bestand, kop en de letterlijke regel;
- het **bewijs** uit de bron;
- een **herstelvoorstel** dat concreet genoeg is om uit te voeren;
- het **criterium** waarop de bevinding berust.

Bewaar het antwoord als `reviewVerslag.md`. De reviewer schrijft zelf niets; jij bewaart zijn verslag.

**Controlepunt.** `reviewVerslag.md` bevat per bevinding een vindplaats en een herstelvoorstel. `git status --short` toont geen wijziging die de reviewer zelf aanbracht. Je kunt het aantal bevindingen en de ernst per bevinding noemen.

### 9. Verifieer elke bevinding zelf

Een review kan fouten bevatten. Je neemt geen bevinding over omdat ze overtuigend klinkt. Je controleert ze aan de bron, het bord en de diff.

| Stap | Wat je doet |
| --- | --- |
| 1 | Open de vindplaats in het genoemde bestand. |
| 2 | Zoek de tegenhanger in `lesnotitiesPresentatie.md` of `To-do.md`. |
| 3 | Bekijk de diff van het agentresultaat. |
| 4 | Noteer: terecht, gedeeltelijk terecht of onterecht. |

```bash
git show --stat HEAD
git show HEAD -- bord.md
```

`git show --stat HEAD` toont welke bestanden in het agentresultaat zitten. `git show HEAD -- bord.md` toont de wijziging in het bord. Vergelijk die met de vindplaats in het reviewverslag.

**Controlepunt.** Je hebt elke bevinding een eigen oordeel gegeven met bewijs. Je kunt per bevinding zeggen of je ze zelf al had gezien of niet.

Vergelijk de vorm van je verslag daarna met [`referentie/voorbeeldReview.md`](referentie/voorbeeldReview.md). Gebruik dat bestand als voorbeeld van de opbouw, niet als antwoordsleutel: jouw agentresultaat kan andere bevindingen hebben.

### 10. Beslis en voer de correcties uit

Maak een beslissingstabel. Niet elke suggestie is een correctie.

| Bevinding | Beslissing | Reden | Actie |
| --- | --- | --- | --- |
| [ID] | Toegepast of niet toegepast | [verwijzing naar de bron] | [concrete wijziging] |

Voer de correcties uit. Dat mag manueel of met een nieuwe, eng afgebakende agentopdracht. Geef die agent alleen de aanvaarde correcties en dezelfde twee bestanden. Wil je een bestand terugzetten naar de toestand vóór het agentresultaat, gebruik dan Git met de vorige commit als bron.

```bash
git restore --source=HEAD~1 -- To-do.md
git diff HEAD~1 -- To-do.md
```

Controleer na elke correctie opnieuw de diff. Een correctie mag geen nieuwe afwijking invoeren.

**Controlepunt.** Elke aanvaarde bevinding is uitgevoerd. Elke afgewezen bevinding heeft een reden die je aan de bron kunt uitleggen. Vergelijk een hersteld bestand met de commit van vóór de agentwijziging. Tegenover de laatste commit kan Git het herstel nog als wijziging tonen.

Een uitgewerkt voorbeeld van de beslissing en het gecorrigeerde resultaat staat in [`referentie/voorbeeldCorrectie.md`](referentie/voorbeeldCorrectie.md).

### 11. Toon het eindresultaat en werk je procesbewijs bij

Bekijk de volledige wijziging. `git show --stat HEAD` toont het agentresultaat. `git diff HEAD` toont de correcties die je nu nog niet hebt gecommit. Open daarna de studiefiche en het bord en test de links.

```bash
git show --stat HEAD
git diff HEAD
```

Vul `procesbewijs.md` aan:

```markdown
# Procesbewijs Ch6

- Uitvoeringsprompt en toegelaten bestanden:
- Reviewcriteria en opdracht aan de reviewer:
- Zelf geverifieerde bevinding, met vindplaats:
- Beslissing en reden:
- Einddiff en controle:
```

Leg daarna de correctie vast.

```bash
git add -A
git commit -m "Ch6: review verwerken"
```

**Eindcontrole.** Je kunt de uitvoeringsprompt, de reviewprompt, het reviewverslag en de einddiff tonen. Je kunt één bevinding aanwijzen die je zelf hebt geverifieerd en uitleggen waarom je ze wel of niet hebt verwerkt. De vault bevat `bord.md` met de kolommen Te doen, Bezig en Klaar. In [Ch7](../Ch7/leerpad.md) pas je dezelfde controle toe op je eigen vakken. In [Ch8](../Ch8/leerpad.md) gebruik je dat bord als vaste afspraak in je persoonlijke AGENTS-repo.

## Verdieping · Van lokale agent naar pull request

Volg in het laatste uur van week 10 het [GitHub-leerpad](githubLeerpad.md). Je gebruikt Codex CLI of Claude Code in een aparte oefenrepo. Je laat de agent op een eigen branch werken, controleert de diff en geeft apart toestemming voor de push en de concept-pull-request. Daarna review je de wijziging in duo’s. Doe de voorbereiding uit dat leerpad vóór de les. Zonder live toegang kun je de workflow lokaal oefenen.

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| De agent wijzigt een bestand buiten de lijst. | Bekijk `git status --short`. Zet het bestand terug met `git restore <bestand>` zolang je het agentresultaat nog niet hebt gecommit. Is het al gecommit, gebruik dan `git restore --source=HEAD~1 -- <bestand>`. Herhaal de prompt met de toegelaten bestanden expliciet. |
| De agent voegt een dubbele taak toe. | Wijs de bestaande regel aan en vraag om de nieuwe regel te verwijderen. Controleer daarna het volledige bord. |
| De agent verzint een datum of lokaal. | Zoek de bewering in de bron. Ontbreekt ze, verwijder ze en noteer het open punt. |
| De reviewer vindt niets. | Controleer of je de diff echt hebt meegegeven en of elk criterium toetsbaar is. Vraag anders per criterium een expliciet oordeel. |
| De reviewer geeft een onterechte bevinding. | Verwijs naar de bronregel en noteer «niet toegepast» met reden. Pas niets aan op basis van een onbewezen claim. |
| Een voorgestelde link bestaat niet. | Test het doel met `ls` of `Test-Path`. Verwijder de link. Maak alleen een nieuwe notitie als de bron de inhoud levert. |
| De subagent is niet beschikbaar. | Voer de review zelf uit met dezelfde criteria en hetzelfde uitvoerformaat. Noteer in `procesbewijs.md` dat je zelf hebt gereviewd. |
| De diff is te groot of wijst naar de verkeerde commit. | Controleer `git log --oneline` en `git show --stat`. Herbegin vanaf het checkpoint als de baseline niet klopt. |
| Je hebt per ongeluk het agentresultaat al gecorrigeerd vóór de review. | Vergelijk met het checkpoint en leg vast welke regels je zelf al had aangepast. De review beoordeelt dan de rest. |

## Tijdens de live lessen

Volg dezelfde stappen en wacht na elk controlepunt. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Week 9 | Week 10 |
| --- | --- |
| 0–30 min · Checkpoint en startbestanden toevoegen | 0–30 min · Hervatten en reviewprompt aanvullen |
| 30–60 min · Stap 1 · Les lezen en deelresultaten benoemen | 30–60 min · Stap 8 · Subagent starten en review lezen |
| 60–90 min · Stap 2 · Rollen en bestanden afbakenen | 60–90 min · Stap 9 · Bevindingen verifiëren |
| 90–120 min · Stap 3 · Uitvoeringsprompt schrijven | 90–120 min · Stap 10 · Beslissen en corrigeren |
| 120–135 min · Pauze | 120–135 min · Pauze |
| 135–180 min · Stap 4 · Plan controleren en uitvoeren | 135–180 min · Stap 11 · Eindresultaat en procesbewijs |
| 180–215 min · Stap 5 · Eerste resultaat tegen de bron controleren | 180–217 min · GitHub · Issue, lokale branch en eerste publicatie |
| 215–240 min · Stap 6 · Agentresultaat als checkpoint vastleggen | 217–240 min · GitHub · Peerreview, tweede commit en besluit |
