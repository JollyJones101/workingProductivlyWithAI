# Ch? — AI als privéleraar: je eigen kennis versterken

> **Voorlopige draft.** De titel en het nummer zijn nog niet definitief. Voorstel: dit hoofdstuk invoegen **tussen Ch6 en Ch7**. Dan wordt dit Ch7 en schuift de huidige Ch7 op naar Ch8. Pas na jouw goedkeuring hernummer ik de mappen, de `README.md` en de kruisverwijzingen.

In Ch1 leerde je een vage opdracht omzetten in een precieze prompt en het antwoord tegen de bron controleren. In Ch6 leerde je een grotere opdracht opsplitsen en laten reviewen. Die vaardigheden gebruik je hier voor iets anders dan een vault bouwen: je eigen vakken leren.

Een AI-agent weet veel meer dan jij en kan je bijna alles uitleggen. Dat maakt hem gevaarlijk handig. Je kunt een antwoord kopiëren zonder er iets van te begrijpen. Het examen leg je dan alleen af met wat je zelf hebt opgestoken. Dit hoofdstuk toont het verschil tussen AI als **antwoordenmachine** en AI als **privéleraar**. Bij de tweede blijft de kennis uiteindelijk bij jou.

Je werkt met fictieve opgaven uit elektronica en ICT. Je hebt geen account nodig: elk voorbeeld bevat een slechte en een goede route, en je kunt de gesprekken ook op papier of in de oefenuitvoer volgen.

- [Waarom «los dit op» niet werkt](#waarom-los-dit-op-niet-werkt)
- [Het leergesprek in vijf stappen](#het-leergesprek-in-vijf-stappen)
- [Volledig uitgewerkt · Theorievraag elektronica](#volledig-uitgewerkt--theorievraag-elektronica)
- [De andere vijf voorbeelden](#de-andere-vijf-voorbeelden)
- [Herbruikbare prompt](#herbruikbare-prompt)
- [Afronden](#afronden)

## Waarom «los dit op» niet werkt

De meeste studenten sturen één van deze drie dingen:

| Wat je typt | Wat je terugkrijgt | Waarom je er weinig van leert |
| --- | --- | --- |
| «Los dit op.» | Een volledige uitwerking. | Je leest het resultaat, niet de redenering. Je eigen denkfout blijft verborgen. |
| «Maak geen fouten.» | Een antwoord dat zelfzeker klinkt. | De agent weet niet waar jij twijfelt. «Geen fouten» is geen opdracht die je achteraf kunt controleren. |
| «Is dit juist? Ja of nee.» | «Ja.» of «Nee.» | Je leert niet waarom. Bij «nee» weet je nog niet welke stap fout liep. |

Daar komt een tweede gewoonte bij: de oplossing niet nalezen en niet doorvragen. Je krijgt een antwoord, je knikt, je sluit het venster. De agent heeft dan gewerkt; jij niet.

Een **privéleraar** werkt anders. Die stelt eerst vragen, laat jou proberen, wijst je denkfout aan en vraagt je op het einde om het zelf uit te leggen. De agent kan dat ook. Je moet hem alleen zo opdracht geven.

| Antwoordenmachine | Privéleraar |
| --- | --- |
| Jij vraagt, hij antwoordt. | Hij vraagt, jij denkt, hij reageert. |
| Het antwoord is het eindpunt. | Jouw begrip is het eindpunt. |
| Je controleert niets. | Je controleert de uitleg tegen je cursus. |
| Je kunt het niet zonder de AI. | Je kunt het uitleggen zonder de AI. |

**Controlepunt.** Je kunt in eigen woorden uitleggen waarom «los dit op» en «maak geen fouten» allebei te weinig informatie geven om iets van te leren.

## Het leergesprek in vijf stappen

Elk voorbeeld in dit hoofdstuk volgt dezelfde vijf stappen. Je hoeft ze niet allemaal in één bericht te stoppen; het is een gesprek.

| Stap | Wat je doet | Voorbeeldvraag |
| --- | --- | --- |
| 1 · Activeer wat je al weet | Zeg eerst zelf wat je denkt. Zo ziet de agent je vertrekpunt. | «Ik denk dat de stroom overal gelijk blijft omdat… Klopt mijn redenering?» |
| 2 · Vraag om hints, niet om de oplossing | Laat je stap voor stap bijsturen. | «Geef me nog geen uitwerking. Welke wet moet ik hier als eerste gebruiken?» |
| 3 · Los zelf op of formuleer zelf | Jij doet het denkwerk, de agent wacht. | «Ik reken nu zelf verder. Zeg alleen of mijn tussenstap klopt.» |
| 4 · Vraag naar de fout en het waarom | Niet «is dit juist», maar «waar zit de denkfout». | «Waar zit de fout in mijn redenering, en waarom is die stap fout?» |
| 5 · Leg terug uit en laat je toetsen | Bewijs dat de kennis bij jou zit. | «Ik leg het nu in eigen woorden uit. Beoordeel mijn uitleg en stel één examenvraag.» |

Twee doorvragen gebruik je bijna altijd, ongeacht het vak:

- **«Waarom?»** — laat de agent de redenering achter een formule of regel tonen.
- **«Wat als…?»** — laat je zien of je de regel ook in een nieuwe situatie herkent. Dat is precies wat een examen vraagt.

**Controlepunt.** Je kunt de vijf stappen in volgorde noemen en bij elke stap één vraag formuleren die je zelf zou stellen.

## Volledig uitgewerkt · Theorievraag elektronica

### De opgave

> Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp op de uitgang aan. De spanning over R2 zakt naar 4,2 V. Verklaar waarom de spanning daalt.

Dit is een **theorievraag**: je moet een verschijnsel uitleggen, niet alleen een getal berekenen. De valkuil is dat een net antwoord over «inwendige weerstand» of «Thevenin» overtuigend klinkt, terwijl je zelf nog steeds niet weet waarom de belasting de deler verandert.

### Route 1 · De slechte vraag

```text
Leg uit waarom de spanning van een spanningsdeler daalt bij belasting.
```

Je krijgt waarschijnlijk een alinea zoals: «De belasting staat parallel aan R2, waardoor de vervangingsweerstand daalt. Daardoor verandert de verhouding van de deler en daalt de uitgangsspanning. Dit kun je modelleren met de inwendige weerstand of de Thevenin-vervangschakeling.»

Dat antwoord is niet fout. Toch leert het je weinig:

- Je ziet niet **waar jouw eigen denkfout** zat, want je hebt niets over je eigen redenering verteld.
- Je leest «vervangingsweerstand daalt» en denkt dat je het snapt, maar je kunt het waarschijnlijk niet opnieuw uitleggen.
- Je hebt geen idee of je dit op het examen in een **andere** schakeling herkent.
- Je hebt de uitleg niet tegen je cursus gecontroleerd.

### Route 2 · Het leergesprek

Hieronder staat hetzelfde onderwerp als gesprek. De prompts zijn wat jij typt; de cursieve regels zijn wat je van de agent verwacht.

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar elektronica voor een eerstejaars. Ik leer voor een
examen. Geef me nog geen uitleg en geen oplossing.

Stel me eerst drie korte vragen om te peilen wat ik al weet over
spanningsdelers en over wat er gebeurt als je een belasting aansluit.
Wacht daarna op mijn antwoorden.
```

*De agent stelt vragen zoals: «Wat is de formule voor de uitgangsspanning van een onbelaste deler?», «Wat betekent het dat de lamp parallel aan R2 staat?» en «Wat gebeurt er met de totale weerstand als je twee weerstanden parallel zet?»*

Je antwoordt zelf, ook als je twijfelt. Twijfel is hier nuttig: dat is precies wat de agent moet zien.

**Prompt 2 · laat je denkfout zoeken**

```text
Dit zijn mijn antwoorden: [plak je eigen antwoorden].
Waar zit mijn denkfout of mijn ontbrekende stap? Stel één gerichte tegenvraag
die me zelf laat inzien wat er met de weerstand gebeurt als de lamp
parallel aan R2 komt. Geef nog steeds geen volledige uitleg.
```

*De agent wijst bijvoorbeeld aan dat je de lamp als een extra weerstand naast R2 vergat, en vraagt: «Als de lamp een weerstand heeft, wordt de totale weerstand tussen de uitgangsklemmen groter of kleiner dan R2 alleen?»*

**Prompt 3 · jij rekent of redeneert, de agent controleert**

```text
Ik denk nu: de lamp staat parallel aan R2, dus de vervangingsweerstand van dat
deel wordt kleiner dan R2. Daardoor krijgt dat deel een kleiner aandeel van de
totale spanning. Klopt deze tussenstap? Geef alleen een hint als ik fout zit.
```

*De agent bevestigt of corrigeert alleen die ene stap. Jij gaat zelf verder.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom daalt de spanning juist, en niet gewoon de stroom? En wat als de lamp
een veel grotere weerstand had dan R2 — zou de daling dan groot of klein zijn?
```

*De agent legt de spanningsverhouding uit en laat je zien dat een «lichte» belasting (grote weerstand) de deler bijna niet verstoort. Dit is de «wat als»-vraag waarmee je de regel leert toepassen.*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik leg het nu in eigen woorden uit: [jouw uitleg].
Beoordeel mijn uitleg: wat is juist, wat ontbreekt, en welke zin zou een
examinator te vaag vinden? Stel daarna één examenvraag over een andere
belasting, zonder het antwoord te geven.
```

*De agent beoordeelt je uitleg en geeft je een nieuwe oefening. Jij lost die eerst zelf op.*

### Wat je hiermee wint

| Route 1 | Route 2 |
| --- | --- |
| Je leest een correcte alinea. | Je vindt je eigen denkfout. |
| Je kunt het misschien navertellen. | Je kunt het uitleggen en toepassen. |
| Je controleert niets. | Je toetst je uitleg en krijgt een nieuwe vraag. |
| De kennis blijft bij de AI. | De kennis komt bij jou. |

**Verificatie.** Een agent kan ook in de elektronica zelfzeker fout zitten. Controleer de kern altijd tegen je cursus of handboek: de formule van de deler, de regel voor parallelle weerstanden en de conclusie over de spanningsverhouding. Klopt de uitleg van de agent niet met je bron, dan geldt je bron. Noteer het verschil.

**Controlepunt.** Je kunt zonder de AI in drie zinnen uitleggen waarom de spanning daalt, en je kunt één situatie noemen waarin de daling klein blijft. Je hebt minstens één bewering van de agent tegen je cursus gecontroleerd.

## De andere vijf voorbeelden

Dezelfde vijf stappen werken voor elk vak en elk type opgave. Hieronder staat per voorbeeld de slechte vraag, een goede startvraag en de belangrijkste doorvraag. Na jouw feedback werk ik er nog enkele volledig uit zoals hierboven.

| Type | Slechte vraag | Goede startvraag | Belangrijkste doorvraag |
| --- | --- | --- | --- |
| **Theorie ICT/netwerken** | «Leg het OSI-model uit.» | «Ik leer voor een examen netwerken. Vraag me eerst waarom een switch een broadcast-domein verkleint maar een router ook een netwerk scheidt. Geef nog geen uitleg.» | «Waarom op die laag, en wat als je twee switches zonder router verbindt?» |
| **Kleine oefening elektronica** | «Los op: bereken de stroom door R3.» | «Geef geen oplossing. Vraag me eerst welke wet ik als eerste moet gebruiken en laat me stap voor stap rekenen. Controleer alleen mijn tussenstappen.» | «Waar zit mijn rekenfout, en waarom is die stap fout?» |
| **Kleine oefening ICT/netwerken** | «Bereken het subnet.» | «Laat me eerst mijn eigen stappen voor subnetting uitleggen. Geef alleen een hint bij een fout, geen volledige berekening.» | «Hoe zou ik dit herkennen als het subnetmasker anders is?» |
| **Grote taak elektronica** | «Maak dit ontwerp.» | «Ik moet een kleine voeding ontwerpen. Help me eerst de eisen en deelstappen te benoemen. Ik maak het plan en de berekeningen; jij controleert per stap.» | «Welke aanname is riskant, en hoe test ik die?» |
| **Grote taak ICT/netwerken** | «Ontwerp een netwerk.» | «Ik ontwerp een klein netwerk voor [situatie]. Stel eerst vragen over de eisen. Daarna maak ik het plan en de keuzes; jij reviewt per onderdeel.» | «Welke trade-off maakte ik, en wat als de school groeit?» |

Merk het patroon op: bij een **grote taak** verschuif je het zwaartepunt naar **eisen, plan en review per deelstap**. Je laat de agent niet het hele ontwerp maken. Bij een **kleine oefening** laat je hem vooral je tussenstappen controleren. Bij een **theorievraag** laat je hem je eigen uitleg bevragen en toetsen.

**Controlepunt.** Je kunt voor elk type opgave zeggen wie het denkwerk doet en waar de agent alleen controleert of vragen stelt.

## Herbruikbare prompt

Bewaar deze opdracht als startpunt. Vervang de delen tussen vierkante haken.

```text
Je bent mijn privéleraar [vak] voor een eerstejaars. Ik leer voor een examen.
Mijn doel is dat ik het op het einde zelf kan uitleggen en toepassen, niet dat
ik een antwoord kopieer.

Regels:
- Geef nog geen volledige oplossing of uitwerking.
- Stel me eerst vragen om te peilen wat ik al weet.
- Geef hints en tegenvragen in plaats van het antwoord.
- Wijs mijn denkfout aan en leg uit waarom die stap fout is.
- Laat mij zelf rekenen of redeneren en controleer alleen mijn tussenstappen.
- Sluit af met één examenvraag of variant, zonder het antwoord te geven.

Mijn opgave: [plak hier de opgave of je vraag].
Mijn eigen eerste idee: [wat je zelf al denkt].
```

**Controlepunt.** Je kunt deze prompt invullen zonder de agent als antwoordenmachine te gebruiken, en je weet welke twee doorvragen («waarom?» en «wat als…?») je daarna zeker stelt.

## Afronden

Noteer in je procesbewijs kort:

```markdown
# Procesbewijs · AI als privéleraar

- Vak en type opgave:
- Mijn eigen eerste idee vóór de uitleg:
- De denkfout die de agent mij liet vinden:
- Eén bewering die ik tegen mijn cursus controleerde:
- Mijn uitleg in eigen woorden, en de examenvraag die ik kreeg:
```

**Eindcontrole.** Je kunt één voorbeeld tonen waarin je eerst zelf dacht, daarna een hint kreeg, je fout vond en het op het einde zelf uitlegde. Je kunt ook één bewering van de agent aan je cursus koppelen. Lukt dat niet, dan heb je vooral een antwoord gekopieerd en nog niet geleerd.

## Tijdens de live les

De docent doorloopt route 1 en route 2 van de theorievraag elektronica. Studenten schrijven daarna zelf de vijf prompts uit voor één opgave uit hun eigen vak en testen die in een toegelaten chatdienst of met de oefenuitvoer.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1 · Waarom «los dit op» niet werkt |
| 30–60 min | 2 · Het leergesprek in vijf stappen |
| 60–120 min | 3 · Route 1 en route 2 naast elkaar |
| 120–135 min | Pauze |
| 135–180 min | 4 · Zelf een opgave uitwerken met de vijf stappen |
| 180–210 min | 5 · Uitleg teruggeven en examenvraag beantwoorden |
| 210–240 min | 6 · Procesbewijs en nabespreking |
