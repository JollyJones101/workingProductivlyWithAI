# Ch4 — Onderdelen van een AI-systeem

In Ch3 heb je `miniVaultCli` onder Git geplaatst en een checkpoint vastgelegd. In Ch5 laat je een CLI-agent zelf binnen die vault werken. Voor je een agent toestemming geeft, moet je weten uit welke onderdelen zo'n systeem bestaat en welk onderdeel op elk moment iets doet.

In dit leerpad volg je één voorbereide zoektaak van opdracht tot toolresultaat. Je labelt elk onderdeel en verklaart waarom het antwoord verandert wanneer de bron uit de context verdwijnt. Je hebt geen account, sleutel of netwerkverbinding nodig.

- [Uitvoeringsspoor met labels om in te vullen](startbestanden/uitvoeringsspoor.md)
- [Skill met de aanpak](startbestanden/skills/deadlineOverzicht/SKILL.md)
- [Controleversie van het spoor](referentie/uitvoeringsspoor-ingevuld.md)
- [Naslag over de begrippen](referentie/begrippen.md)

| Bestand | Wat vind je erin? |
| --- | --- |
| `startbestanden/uitvoeringsspoor.md` | De voorbereide sessie, met lege labels |
| `startbestanden/skills/deadlineOverzicht/SKILL.md` | Herbruikbare instructies voor de aanpak |
| `referentie/uitvoeringsspoor-ingevuld.md` | Dezelfde sessie met de labels en het waarom |
| `referentie/begrippen.md` | Definities, tokens, contextvenster, agentlus en verdieping |

## 1. Hervat bij je Git-checkpoint

Je vertrekt van de vault zoals je die in Ch3 hebt bewaard. Open een terminal in `miniVaultCli` en controleer de toestand.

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
| **Skill** | Herbruikbare instructies die het harnas in de context laadt om de aanpak te sturen. Een skill voert niets uit. |

Drie begrippen bepalen hoe groot en hoe bruikbaar de context is:

- Een **token** is een stukje tekst waarmee het model rekent, ongeveer een woorddeel.
- Het **contextvenster** is het maximum aantal tokens dat het model in één beurt kan verwerken.
- De **agentlus** is de herhaling: context samenstellen, actie voorstellen, rechten controleren, uitvoeren, resultaat teruggeven.

**Controlepunt.** Je kunt in eigen woorden het verschil uitleggen tussen model en agent, en tussen harnas en tool. Lukt dat niet, lees dan de twee paren onderaan [`referentie/begrippen.md`](referentie/begrippen.md).

## 3. Lees het uitvoeringsspoor

Open [`startbestanden/uitvoeringsspoor.md`](startbestanden/uitvoeringsspoor.md). De sessie is vooraf voorbereid, zodat je je op de onderdelen kunt concentreren in plaats van op de installatie van een agent.

De taak luidt:

```text
Maak een overzicht van de drie taken uit deze vault. Zet bij elke taak
de deadline zoals die in de bron staat, of 'deadline niet vermeld'.
```

Het bestand bevat twee sporen. **Spoor A** werkt met de skill en met toegang tot de hele vault. **Spoor B** werkt met dezelfde opdracht, maar zonder `lesnotities.md` in de workspace. Lees beide sporen volledig door voordat je iets invult.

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

- In stap 4 controleert het harnas de rechten. Lezen mag, schrijven niet. Daarna voert het de actie uit.
- In stap 5 geeft de leesfunctie de inhoud van `lesnotities.md` terug. Dat is de **tool**.
- In stap 8 voert de zoekfunctie de tweede actie uit. Ook dat is een tool.
- In stap 10 stopt het harnas de lus en toont het antwoord.

De begrenzing zit bij het harnas, niet bij het model en niet bij de tool. Een tool doet alleen wat het harnas toelaat. Daarom kun je in Ch5 met dezelfde agent veilig werken door de workspace en de rechten in te stellen.

**Controlepunt.** Je kunt aanwijzen welk onderdeel de toegang tot de bestanden begrenst en welk onderdeel de bestandsinhoud levert.

## 7. Label de skill en het toolresultaat

Vul stap 6 in en lees de skill in stap 2 opnieuw.

- De skill staat in stap 2. Ze is geen aparte stap in de lus, maar een tekstblok in de context. Ze bepaalde de volgorde: eerst de bron lezen, dan één rij per taak.
- Het **toolresultaat** is de inhoud die na stap 5 terug in de context komt. In stap 6 staat dat expliciet.

Vergelijk de skill met de systeeminstructie. De systeeminstructie zegt «noem geen datum die niet in een bestand staat». De skill zegt hoe je te werk gaat. Beide zijn instructies, maar ze komen uit een andere bron en hebben een ander doel.

**Controlepunt.** Je kunt uitleggen waarom de skill geen tool is. Een skill voert niets uit; ze verandert alleen wat het model in de context leest.

## 8. Vergelijk met de controleversie

Open [`referentie/uitvoeringsspoor-ingevuld.md`](referentie/uitvoeringsspoor-ingevuld.md). Vergelijk je labels stap voor stap.

Het verwachte overzicht uit spoor A ziet er zo uit:

| Taak | Deadline volgens de bron |
| --- | --- |
| 1 · Voorstel voor één dia plaatsen | Dinsdag 8 december 2026, 18.00 uur |
| 2 · Feedback op je eigen voorstel lezen | Woensdag 9 december 2026, 12.00 uur |
| 3 · Gekozen feedback verwerken | deadline niet vermeld |

Wijk je af, zoek dan in de controleversie de reden op. Een veelgemaakte fout is stap 4 bij de tool plaatsen. De tool voert uit, maar het harnas beslist eerst of de actie mag.

**Controlepunt.** Je labels komen overeen met de controleversie, of je kunt per afwijking uitleggen waarom je jouw label verdedigbaar vindt.

## 9. Haal de lesnotitie uit de context

Lees spoor B opnieuw. De workspace bevat alleen `agenda.md` en `samenvatting.md`. De agent vraagt `lesnotities.md` op, het harnas weigert en de zoekactie vindt geen deadline.

Het model schrijft dan bij alle drie de taken `deadline niet vermeld`. Dat is plausibel, maar fout voor taak 1 en taak 2.

1. Vergelijk het antwoord uit spoor B met de bron. Noteer welke twee taken een deadline hebben.
2. Leg uit welk onderdeel de lesnotitie buiten de context hield.
3. Leg uit waarom het model geen technische fout maakte.

Wat het model niet in de context heeft, kan het niet weten. Het vult de leemte met waarschijnlijke tekst. Daarom controleer je elk agentresultaat tegen de bron, ook als het antwoord netjes geformatteerd is.

**Controlepunt.** Je kunt in één zin zeggen wat er ontbrak en welk onderdeel dat veroorzaakte.

## 10. Benoem de instructiebronnen en de begrenzing

Beantwoord de drie vragen onderaan het uitvoeringsspoor schriftelijk.

| Vraag | Waar je het antwoord vindt |
| --- | --- |
| Waar kwam «lees eerst de bron» vandaan? | De skill `deadlineOverzicht`, geladen door het harnas |
| Welk onderdeel begrenst de toegang? | Het harnas, via de workspace en de rechten |
| Waarom is spoor B fout zonder modelfout? | De context miste de bron; het model vulde de leemte op |

Instructies kunnen uit meerdere lagen komen: de systeeminstructie van het harnas, een skill, jouw opdracht, een toolresultaat en vanaf Ch7 een projectinstructie zoals `AGENTS.md`. Wijs bij een resultaat altijd de bron van de aanpak aan.

**Controlepunt.** Je kunt voor elk van de drie vragen een bron of onderdeel aanwijzen, niet alleen een vermoeden.

## 11. Bewaar je procesbewijs en rond af

Open `procesbewijs.md` in je vault en voeg een korte Ch4-sectie toe. Je hoeft niets te versturen; de sessie was voorbereid.

```markdown
## Ch4 · Onderdelen van een AI-systeem

- Gelabeld spoor: opdracht, context, model, agent, harnas, tool, skill, toolresultaat.
- Instructiebron van de aanpak: de skill `deadlineOverzicht`.
- Begrenzing: het harnas bepaalde de workspace en de leesrechten.
- Zonder `lesnotities.md` in de context gaf het model `deadline niet vermeld` bij alle taken; taak 1 en 2 hebben wel een deadline.
```

**Eindcontrole.** Je kunt de zes onderdelen aanwijzen in één uitvoeringsspoor, uitleggen waar een bestandsinstructie vandaan kwam en benoemen welk onderdeel de toegang begrenst. Bewaar `miniVaultCli` op dezelfde plaats. In [Ch5](../Ch5/leerpad.md) laat je een CLI-agent zelf een afgebakende leesopdracht uitvoeren en stel je de grenzen in.

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| Je hebt geen werkende Git-repo. | Sla stap 1 over en controleer alleen de bestanden. Het hoofdstuk gebruikt een voorbereide sessie, geen eigen repo. |
| Je kunt de CLI-sessie niet openen. | Lees het spoor als tekst. Alle stappen staan uitgeschreven; je hebt geen agent nodig om te labelen. |
| Je twijfelt tussen model en agent. | Het model levert één voorstel per beurt. De agent is de lus die het voorstel opvolgt en opnieuw laat beslissen. |
| Je twijfelt tussen harnas en tool. | Het harnas bepaalt de regels en de rechten. De tool is één concrete functie binnen die regels. |
| Je twijfelt tussen skill en tool. | Een skill is tekst met instructies. Een tool voert een actie uit. |
| Je antwoord wijkt af van de controleversie. | Zoek de reden per stap op in `referentie/uitvoeringsspoor-ingevuld.md`. Een verdedigbaar alternatief mag, als je het kunt uitleggen. |
| Spoor B geeft een ander antwoord dan je verwachtte. | Controleer welke bestanden in de workspace zaten. Ontbreekt de bron, dan kan het model de deadline niet kennen. |

## Tijdens de live les

De docent toont de voorbereide sessie stap voor stap. Vul zelf de labels in en wacht na elk controlepunt. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1–2 · Hervatten en de zes onderdelen |
| 30–70 min | 3–4 · Spoor lezen, opdracht en context labelen |
| 70–110 min | 5–7 · Model, agent, harnas, tool, skill en toolresultaat |
| 110–125 min | Pauze |
| 125–175 min | 8–9 · Vergelijken en de bron uit de context halen |
| 175–215 min | 10 · Instructiebronnen en begrenzing benoemen |
| 215–240 min | 11 · Procesbewijs en bespreking |
