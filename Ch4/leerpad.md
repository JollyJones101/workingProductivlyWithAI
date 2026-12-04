# Ch4 — Onderdelen van een AI-systeem

In Ch2 zag je hoe de docent een agent liet opzoeken wanneer en waar het feedbackoverleg plaatsvindt. Je vergeleek het antwoord met de bronzin. In Ch3 legde je de oefenvault vast met Git. Vandaag keer je terug naar dezelfde zoekvraag en onderzoek je wat er tussen de opdracht en het antwoord gebeurt.

Je labelt elk onderdeel in een voorbereid spoor en verklaart waarom het antwoord verandert wanneer de bron uit de context verdwijnt. Bekijk zo nodig de [opdracht en voorbereide uitvoer uit Ch2](../Ch2/startbestanden/voorbeeldAgentZoekactie.md). Je hebt geen account, sleutel of netwerkverbinding nodig.

- [Uitvoeringsspoor met labels om in te vullen](startbestanden/uitvoeringsspoor.md)
- [Skill met de aanpak](startbestanden/skills/afspraakBronControle/SKILL.md)
- [Controleversie van het spoor](referentie/uitvoeringsspoor-ingevuld.md)
- [Naslag over de begrippen](referentie/begrippen.md)

| Bestand | Wat vind je erin? |
| --- | --- |
| `startbestanden/uitvoeringsspoor.md` | De voorbereide sessie, met lege labels |
| `startbestanden/skills/afspraakBronControle/SKILL.md` | Herbruikbare instructies voor het vinden van een afspraak en de bronzin |
| `referentie/uitvoeringsspoor-ingevuld.md` | Dezelfde sessie met de labels en het waarom |
| `referentie/begrippen.md` | Definities, tokens, contextvenster, agentlus en verdieping |

## Wat heb je hieraan?

Je stelt dezelfde vraag twee keer, en de ene keer krijg je een juist antwoord en de andere keer iets fout. Je snapt niet waarom: je typte toch hetzelfde? Je weet niet of je de agent kunt vertrouwen, en als het antwoord niet klopt, weet je niet waar je moet ingrijpen. Je gaat twijfelen aan de tool, of erger, je neemt het foute antwoord over omdat het zo zelfzeker klinkt.

In dit hoofdstuk ontleed je wat er tussen je vraag en het antwoord gebeurt: het model, de context, de agent, het harnas, de tool en de skill. Je ziet waar een fout vandaan komt en welk onderdeel je moet bijsturen. Je hoeft zelf geen model te bouwen, maar je moet wel begrijpen waarom het misloopt. Anders kun je een agent niet met vertrouwen gebruiken.

## 1. Hervat bij je Git-checkpoint

Je vertrekt van de vault zoals je die in Ch3 hebt bewaard. Open `miniVaultOefening` in je editor en controleer de toestand in de geïntegreerde terminal zoals in [Ch3](../Ch3/leerpad.md).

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

Je ziet de bestanden uit Ch2 en Ch3: `agenda.md`, `lesnotities.md`, `procesbewijs.md`, `samenvatting.md`, `To-do.md`, de mappen `voorbereiding` en `archief`, en `.gitignore`. `git status` meldt een schone werkmap als je sinds het checkpoint niets wijzigde.

Heb je geen werkende Git-repo, dan is dat voor dit hoofdstuk geen blokkade. Je leest en labelt een voorbereide sessie; je voert zelf geen agent uit. Controleer in dat geval alleen dat de bestanden er staan.

**Controlepunt.** Je kunt je werkmap aanwijzen en `lesnotities.md` openen. Je weet of je op het Ch3-checkpoint staat of niet.

## 2. Ken de zes onderdelen

Zes begrippen komen in elke agenttaak terug. Lees ze één keer aandachtig; daarna gebruik je ze de rest van het hoofdstuk.

| Onderdeel | Wat het doet |
| --- | --- |
| **Model** | Voorspelt tekst. Het leest de context en levert een antwoord of een voorstel voor een actie. Het opent zelf geen bestanden. |
| **Context** | Alles wat het model in één beurt ziet: systeeminstructie, opdracht, skillinstructies, eerdere stappen en toolresultaten. |
| **Agent** | Beslist in een lus wat de volgende stap is: een tool gebruiken, een resultaat lezen of antwoorden. |
| **Harnas** | Het programma rond het model. Het draait de lus, stelt de context samen, biedt tools aan en begrenst de rechten. |
| **Tool** | Eén afgebakende functie, bijvoorbeeld een bestand lezen of in een map zoeken. De tool voert uit; het model vraagt aan. |
| **Skill** | Een pakket herbruikbare instructies om de aanpak te sturen. De skill van deze oefening bestaat uit tekst die in de context wordt opgenomen. |

Drie begrippen bepalen hoe groot en hoe bruikbaar de context is:

- Een **token** is een stukje tekst waarmee het model rekent, ongeveer een woorddeel.
- Het **contextvenster** is het maximum aantal tokens dat het model in één beurt kan verwerken.
- De **agentlus** is de herhaling: context samenstellen, actie voorstellen, rechten controleren, uitvoeren, resultaat teruggeven.

**Controlepunt.** Je kunt in eigen woorden het verschil uitleggen tussen model en agent, en tussen harnas en tool. Lukt dat niet, lees dan de twee paren onderaan [`referentie/begrippen.md`](referentie/begrippen.md).

## 3. Lees het uitvoeringsspoor

Open [`startbestanden/uitvoeringsspoor.md`](startbestanden/uitvoeringsspoor.md). De sessie is vooraf voorbereid, zodat je je op de onderdelen kunt concentreren in plaats van op de installatie van een agent.

Je volgt dezelfde taak als in Ch2:

```text
Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt.
Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.
Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.
```

Het bestand bevat twee sporen. **Spoor A** werkt met de skill en kan de lesnotitie lezen. **Spoor B** krijgt dezelfde opdracht en kan alleen `To-do.md` lezen. Lees beide sporen volledig door voordat je iets invult.

**Controlepunt.** Je kunt de taak in één zin herhalen en aanduiden waar spoor B verschilt van spoor A.

## 4. Label de opdracht en de context

Vul stap 1 en stap 2 in.

- Stap 1 is de tekst die jij typt. Dat is de **opdracht**.
- Stap 2 toont drie blokken die het harnas vóór de eerste modelbeurt laadt: de systeeminstructie, de skill en de opdracht. Samen zijn ze de **context**.

Let op het verschil tussen de opdracht en de context. De opdracht is één blok. De context is alles wat het model in die beurt ziet, inclusief de opdracht.

**Controlepunt.** Je hebt bij stap 1 `opdracht` en bij stap 2 `context` ingevuld. Je kunt aanwijzen welk blok in stap 2 van jou afkomstig is en welke blokken het harnas toevoegde.

## 5. Label het model en de agent

Vul stap 3, 7 en 9 in.

- In stap 3 stelt het model een actie voor: `read lesnotities.md`. Het model levert tekst, geen bestandsinhoud.
- In stap 7 gaat de lus verder met een tweede actie. Dat is de **agent** aan het werk.
- In stap 9 schrijft het model het antwoord.

Het onderscheid is belangrijk. Het model doet één voorstel per beurt. De agent is de lus die voorstellen opvolgt en opnieuw laat beslissen. Zonder lus zou het model na stap 3 stoppen met een voorstel in plaats van een antwoord.

**Controlepunt.** Je kunt uitleggen waarom stap 3 bij het model hoort en stap 7 bij de agent, ook al is het in beide gevallen het model dat de actie voorstelt.

## 6. Label het harnas en de tool

Vul stap 4, 5, 8 en 10 in.

- In stap 4 controleert het harnas de rechten. Lezen mag, schrijven niet. Daarna roept het harnas de leesfunctie aan.
- In stap 5 geeft de leesfunctie de inhoud van `lesnotities.md` terug. Dat is de **tool**.
- In stap 8 voert de zoekfunctie de tweede actie uit. Ook dat is een tool.
- In stap 10 stopt het harnas de lus en toont het antwoord.

In dit spoor bewaakt het harnas de ingestelde leesgrens. In Ch5 controleer je de werkmap, de technische rechten en het goedkeuringsbeleid vóór je een eigen sessie gebruikt.

**Controlepunt.** Je kunt aanwijzen welk onderdeel de toegang tot de bestanden begrenst en welk onderdeel de bestandsinhoud levert.

## 7. Label de skill en het toolresultaat

Vul stap 6 in en lees de skill in stap 2 opnieuw.

- De skill staat in stap 2 als tekstblok in de context. Ze geeft een aanpak mee: lees eerst de notitie, zoek de precieze afspraakzin en citeer die bij het antwoord.
- Het **toolresultaat** is de inhoud die na stap 5 terug in de context komt. In stap 6 staat dat expliciet.

Vergelijk de skill met de systeeminstructie. De systeeminstructie vraagt een antwoord op basis van de beschikbare bron. De skill geeft de concrete aanpak voor dit type zoekvraag.

**Controlepunt.** Je kunt in het spoor de instructie aanwijzen en tonen welke tool de bestandsactie uitvoert.

## 8. Vergelijk met de controleversie

Open [`referentie/uitvoeringsspoor-ingevuld.md`](referentie/uitvoeringsspoor-ingevuld.md). Vergelijk je labels stap voor stap.

Spoor A levert dezelfde afspraak op als de docentdemo:

| Onderdeel | Wat de bron bevestigt |
| --- | --- |
| Afspraak | Feedbackoverleg |
| Datum en tijd | Woensdag 9 december 2026 van 14.00 tot 14.30 uur |
| Plaats | B204 |
| Bron | De precieze afspraakzin in `lesnotities.md` |

Wijk je af, zoek dan in de controleversie de reden op. Een veelgemaakte fout is stap 4 bij de tool plaatsen. De tool voert uit, maar het harnas beslist eerst of de actie mag.

**Controlepunt.** Je labels komen overeen met de controleversie, of je kunt per afwijking uitleggen waarom je jouw label verdedigbaar vindt.

## 9. Haal de lesnotitie uit de context

Lees spoor B opnieuw. De agent kan alleen `To-do.md` lezen. Het harnas weigert de aanvraag voor `lesnotities.md`. De zoekactie vindt in `To-do.md` wel de deadline om de feedback te lezen.

Het model gebruikt die deadline ten onrechte als starttijd van het overleg.

1. Vergelijk het antwoord uit spoor B met de bron. Noteer wat er om 12.00 uur verwacht wordt en wanneer het overleg begint.
2. Leg uit welk onderdeel de lesnotitie buiten de context hield.
3. Schrijf als vervangend antwoord wat je met de beschikbare informatie wél kunt zeggen en wat onbevestigd blijft.

De toegangscontrole werkte zoals ingesteld. De fout zit in de gevolgtrekking uit de informatie die overbleef. Een goed antwoord meldt dat het de afspraak niet kan bevestigen zolang de lesnotitie ontbreekt.

**Controlepunt.** Je kunt in één zin zeggen wat er ontbrak en welk onderdeel dat veroorzaakte.

## 10. Benoem de instructiebronnen en de begrenzing

Beantwoord de drie vragen onderaan het uitvoeringsspoor schriftelijk.

| Vraag | Waar je het antwoord vindt |
| --- | --- |
| Waar kwam «lees eerst de bron» vandaan? | De skill `afspraak-bron-controle`, geladen door het harnas |
| Welk onderdeel bewaakt de leesgrens in dit spoor? | Het harnas past de ingestelde rechten toe |
| Waarom kan spoor B de afspraak niet bevestigen? | De context bevat alleen een taakdeadline, zonder de gevraagde bronzin |

Instructies kunnen komen uit de systeeminstructie, een skill, jouw opdracht en vanaf Ch8 een projectinstructie zoals `AGENTS.md`. Een toolresultaat zoals de gevonden lesnotitie levert in deze oefening bronmateriaal voor het antwoord.

**Controlepunt.** Je kunt voor elk van de drie vragen een bron of onderdeel aanwijzen, niet alleen een vermoeden.

## 11. Bewaar je procesbewijs en rond af

Open `procesbewijs.md` in je vault en voeg een korte Ch4-sectie toe. Je hoeft niets te versturen; de sessie was voorbereid.

```markdown
## Ch4 · Onderdelen van een AI-systeem

- Gelabeld spoor: opdracht, context, model, agent, harnas, tool, skill, toolresultaat.
- Instructiebron van de aanpak: de skill `afspraak-bron-controle`.
- Begrenzing: het harnas paste de ingestelde leesrechten toe.
- Zonder `lesnotities.md` gebruikte het model de taakdeadline van 12.00 uur ten onrechte als starttijd. De afspraak begint om 14.00 uur.
```

Controleer dat alleen `procesbewijs.md` is gewijzigd. Maak daarvan een apart lokaal checkpoint, zodat je in Ch5 ziet welke verschillen van de agent komen. Werk je in dit hoofdstuk zonder eigen Git-repo, bewaar dan je procesbewijs en maak vóór Ch5 een oefenrepo met [Ch3](../Ch3/leerpad.md).

```text
git status --short
git add -- procesbewijs.md
git diff --cached --name-only
git commit -m "Ch4: procesbewijs toevoegen"
git status --short
```

Commit zodra alleen `procesbewijs.md` klaarstaat. De laatste statusopdracht geeft daarna geen uitvoer.

**Eindcontrole.** Je kunt de zes onderdelen aanwijzen in één uitvoeringsspoor, uitleggen waar een bestandsinstructie vandaan kwam en benoemen welk onderdeel de toegang begrenst. Bewaar `miniVaultOefening` op dezelfde plaats. In [Ch5](../Ch5/leerpad.md) koppel je Codex aan VS Code of Zed en voer je een afgebakende leesopdracht uit.

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| Je hebt geen werkende Git-repo. | Sla stap 1 over en controleer alleen de bestanden. Het hoofdstuk gebruikt een voorbereide sessie, geen eigen repo. |
| Je wilt de sessie live openen. | Lees het spoor als tekst. Alle stappen staan uitgeschreven. In Ch5 voer je zelf een leesopdracht uit. |
| Je twijfelt tussen model en agent. | Het model levert één voorstel per beurt. De agent is de lus die het voorstel opvolgt en opnieuw laat beslissen. |
| Je twijfelt tussen harnas en tool. | Het harnas bepaalt de regels en de rechten. De tool is één concrete functie binnen die regels. |
| Je twijfelt tussen skill en tool. | Een skill is tekst met instructies. Een tool voert een actie uit. |
| Je antwoord wijkt af van de controleversie. | Zoek de reden per stap op in `referentie/uitvoeringsspoor-ingevuld.md`. Een verdedigbaar alternatief mag, als je het kunt uitleggen. |
| Spoor B geeft een ander antwoord dan je verwachtte. | Controleer welke bestanden de agent mocht lezen. In `To-do.md` staat een taakdeadline. Voor de gevraagde afspraak heb je de bronzin uit `lesnotities.md` nodig. |

## Tijdens de live les

De docent toont de voorbereide sessie stap voor stap. Vul zelf de labels in en wacht na elk controlepunt. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1–2 · Zoekactie uit Ch2 hernemen en de zes onderdelen benoemen |
| 30–70 min | 3–4 · Spoor lezen, opdracht en context labelen |
| 70–110 min | 5–7 · Model, agent, harnas, tool, skill en toolresultaat |
| 110–125 min | Pauze |
| 125–175 min | 8–9 · Vergelijken en de bron uit de context halen |
| 175–215 min | 10 · Instructiebronnen en begrenzing benoemen |
| 215–240 min | 11 · Procesbewijs en bespreking |
