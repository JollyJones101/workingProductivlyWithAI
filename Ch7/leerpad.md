# Ch7 — AI als privéleraar: je eigen kennis versterken

In Ch1 leerde je een vage opdracht omzetten in een precieze prompt en het antwoord tegen de bron controleren. In Ch6 leerde je een grotere opdracht opsplitsen en laten reviewen. Die vaardigheden gebruik je hier voor iets anders dan een vault bouwen: je eigen vakken leren.

Een AI-agent weet veel meer dan jij en kan je bijna alles uitleggen. Dat maakt hem gevaarlijk handig. Je kunt een antwoord kopiëren zonder er iets van te begrijpen. Het examen leg je dan alleen af met wat je zelf hebt opgestoken. Dit hoofdstuk toont het verschil tussen AI als **antwoordenmachine** en AI als **privéleraar**. Bij de tweede blijft de kennis uiteindelijk bij jou.

Je werkt met fictieve opgaven uit elektronica en ICT, van hetzelfde niveau als in je lessen. Je hebt geen account nodig: elk voorbeeld bevat een slechte en een goede route, en je kunt de gesprekken ook op papier of in de oefenuitvoer volgen.

| # | Type | Vak | Wat je oefent |
| --- | --- | --- | --- |
| 1 | Theorievraag | Elektronica | Je eigen denkfout vinden bij een concept |
| 2 | Theorievraag | ICT/netwerken | Begrip toetsen met «wat als…?» |
| 3 | Kleine oefening | Elektronica | Tussenstappen zelf zetten |
| 4 | Kleine oefening | ICT/netwerken | Een procedure zelf uitleggen |
| 5 | Grote taak | Elektronica | Eisen, plan en review per stap |
| 6 | Grote taak | ICT/netwerken | Ontwerpkeuzes en trade-offs |

- [Waarom «los dit op» niet werkt](#waarom-los-dit-op-niet-werkt)
- [Waarom zelf leren als de AI het al kan?](#waarom-zelf-leren-als-de-ai-het-al-kan)
- [Het leergesprek in vijf stappen](#het-leergesprek-in-vijf-stappen)
- [1 · Theorievraag elektronica](#1--theorievraag-elektronica)
- [2 · Theorievraag ICT/netwerken](#2--theorievraag-ictnetwerken)
- [3 · Kleine oefening elektronica](#3--kleine-oefening-elektronica)
- [4 · Kleine oefening ICT/netwerken](#4--kleine-oefening-ictnetwerken)
- [5 · Grote taak elektronica](#5--grote-taak-elektronica)
- [6 · Grote taak ICT/netwerken](#6--grote-taak-ictnetwerken)
- [Herbruikbare prompt](#herbruikbare-prompt)
- [Afronden](#afronden)

## Wat heb je hieraan?

Je loopt vast op een oefening. Je typt «los dit op», krijgt een volledige uitwerking, kopieert ze netjes over en denkt dat je het snapt. De avond voor het examen probeer je een gelijkaardige oefening en je zit meteen opnieuw vast: je herkent de stappen niet, want je hebt de redenering nooit zelf gezet. De oplossing stond in je schrift, maar niet in je hoofd.

In dit hoofdstuk leer je de AI als privéleraar gebruiken: eerst zelf denken, om hints vragen, je denkfout zoeken en het op het einde zelf uitleggen. Je oefent dat met zes herkenbare opgaven uit elektronica en ICT, van een theorievraag tot een grote taak. Zo blijft de kennis bij jou en niet in de chat.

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

## Waarom zelf leren als de AI het al kan?

Een eerlijke vaststelling: voor veel oefeningen lost een AI-agent het sneller en vaak correcter op dan jij. Dat is geen reden om het niet te leren. Het is de reden om jezelf een andere vraag te stellen: **wat moet jij kunnen wanneer de AI niet naast je zit?**

- **Je moet de uitvoer kunnen beoordelen.** Een agent klinkt zelfzeker, ook wanneer hij fout zit. Zonder eigen kennis kun je een fout niet onderscheiden van een juist antwoord. Je controleert dan alleen of het antwoord mooi geformuleerd is.
- **Je moet kunnen bijsturen en toepassen.** Een examen of lab geeft je een variant die niet in je chatgeschiedenis staat. Je moet de regel herkennen in een nieuwe situatie, niet alleen het voorbeeld van de agent herkennen.
- **De verantwoordelijkheid blijft bij jou.** In het lab, op stage en later in je job onderteken jij de beslissing. Je moet kunnen uitleggen waarom een ontwerp of een meting klopt, ook als de AI het voorstel deed.

| De AI kan… | Jij moet kunnen… |
| --- | --- |
| een uitwerking geven | beoordelen of ze klopt |
| een standaardantwoord geven | een variant herkennen en aanpassen |
| overtuigend klinken | een fout herkennen |
| het werk doen | de verantwoordelijkheid dragen |

Daarom is de agent hier een **privéleraar** en geen antwoordenmachine. Hij weet veel meer dan jij, maar de kennis moet op het einde bij jou zitten. Het examen, het lab en je job meten jou, niet de AI. Gebruik de AI dus om sneller te leren, niet om het leren te vervangen.

**Controlepunt.** Je kunt één situatie noemen waarin een juist AI-antwoord je toch niet helpt, omdat jij het niet kunt beoordelen of toepassen.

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

## 1 · Theorievraag elektronica

### De opgave

> Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp op de uitgang aan. De spanning over R2 zakt naar 4,2 V. Verklaar waarom de spanning daalt.

Dit is een **theorievraag**: je moet een verschijnsel uitleggen, niet alleen een getal berekenen. De valkuil is dat een net antwoord over «inwendige weerstand» of «Thevenin» overtuigend klinkt, terwijl je zelf nog steeds niet weet waarom de belasting de deler verandert.

### Route 1 · de slechte vraag

```text
Leg uit waarom de spanning van een spanningsdeler daalt bij belasting.
```

Je krijgt waarschijnlijk een alinea zoals: «De belasting staat parallel aan R2, waardoor de vervangingsweerstand daalt. Daardoor verandert de verhouding van de deler en daalt de uitgangsspanning. Dit kun je modelleren met de inwendige weerstand of de Thevenin-vervangschakeling.»

Dat antwoord is niet fout. Toch leert het je weinig:

- Je ziet niet **waar jouw eigen denkfout** zat, want je hebt niets over je eigen redenering verteld.
- Je leest «vervangingsweerstand daalt» en denkt dat je het snapt, maar je kunt het waarschijnlijk niet opnieuw uitleggen.
- Je hebt geen idee of je dit op het examen in een **andere** schakeling herkent.
- Je hebt de uitleg niet tegen je cursus gecontroleerd.

### Route 2 · het leergesprek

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

**Prompt 3 · jij redeneert, de agent controleert**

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

### Verificatie en controlepunt

Een agent kan ook in de elektronica zelfzeker fout zitten. Controleer de kern altijd tegen je cursus of handboek: de formule van de deler, de regel voor parallelle weerstanden en de conclusie over de spanningsverhouding. Klopt de uitleg van de agent niet met je bron, dan geldt je bron. Noteer het verschil.

**Controlepunt.** Je kunt zonder de AI in drie zinnen uitleggen waarom de spanning daalt, en je kunt één situatie noemen waarin de daling klein blijft. Je hebt minstens één bewering van de agent tegen je cursus gecontroleerd.

## 2 · Theorievraag ICT/netwerken

### De opgave

> Een schoolnetwerk heeft twee switches die aan elkaar hangen. Op switch 1 staan pc1, pc2 en pc4. Op switch 2 staan pc3 en pc5. pc1 stuurt een ARP-broadcast. Verklaar waarom pc5 die broadcast ontvangt, en waarom je een router nodig hebt om het broadcast-domein te splitsen.

```text
   pc1 ─┐
   pc2 ─┼── switch 1 ────── switch 2 ─┬── pc3
   pc4 ─┘                              └── pc5
```

Dit is opnieuw een **theorievraag**, maar nu over een netwerk. Veel studenten denken dat een switch broadcasts tegenhoudt. De vraag test precies dat misverstand.

### Route 1 · de slechte vraag

```text
Leg het verschil uit tussen een switch en een router.
```

Je krijgt een algemeen antwoord over OSI-lagen: «Een switch werkt op laag 2 met MAC-adressen, een router op laag 3 met IP-adressen.» Dat is juist, maar het zegt niets over de broadcast in **jouw** tekening. Je leert niet waarom pc5 het bericht ziet, en je ontdekt je eigen misvatting niet.

### Route 2 · het leergesprek

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar netwerken voor een eerstejaars. Ik leer over
broadcast- en collision-domeinen. Geef nog geen uitleg.

Stel me eerst drie vragen: wat een switch met een broadcast doet, wat een
router met een broadcast doet, en wat er gebeurt als twee switches aan
elkaar hangen. Wacht op mijn antwoorden.
```

*De agent vraagt bijvoorbeeld: «Naar welke poorten stuurt een switch een broadcast?», «Wat doet een router standaard met een broadcast?» en «Wat is het broadcast-domein van switch 1 als switch 2 eraan hangt?»*

**Prompt 2 · laat je denkfout zoeken**

```text
Mijn antwoorden: [plak je antwoorden].
Waar zit mijn denkfout? Stel één tegenvraag over wat er gebeurt als ik twee
switches zonder router verbind. Geef nog geen volledige uitleg.
```

*De agent merkt bijvoorbeeld op dat je dacht dat switch 2 de broadcast tegenhoudt, en vraagt: «Als switch 2 geen router is, weet hij dan welke pc's achter hem zitten voordat hij een broadcast verstuurt?»*

**Prompt 3 · jij redeneert, de agent controleert**

```text
Ik denk nu: een switch stuurt een broadcast naar alle poorten behalve de
inkomende, dus ook naar de uplink naar switch 2. Switch 2 doet hetzelfde naar
pc3 en pc5. Klopt deze tussenstap? Geef alleen een hint als ik fout zit.
```

*De agent bevestigt of corrigeert alleen die stap.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom splitst een router het broadcast-domein wel en een switch niet?
En wat als ik de twee switches met een VLAN verbind in plaats van met een
router?
```

*De agent legt uit dat een router op laag 3 een broadcast standaard niet doorstuurt, en dat een VLAN een logische scheiding maakt zonder extra router. Dit is de «wat als»-vraag.*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik leg het uit in eigen woorden: [jouw uitleg].
Beoordeel mijn uitleg en stel daarna één examenvraag over een netwerk met
drie switches en één router, zonder het antwoord te geven.
```

### Verificatie en controlepunt

Controleer tegen je cursus: een switch werkt op laag 2 en **floodt** een broadcast naar alle poorten behalve de inkomende. Een router werkt op laag 3 en stuurt broadcasts standaard niet door. Een VLAN splitst logisch. Noteer het verschil als de agent iets anders beweert.

**Controlepunt.** Je kunt in eigen woorden uitleggen waarom pc5 de broadcast ontvangt, en je kunt twee manieren noemen om het broadcast-domein te splitsen.

## 3 · Kleine oefening elektronica

### De opgave

> Bereken de totale stroom en de stroom door R3 in de schakeling hieronder. De bron levert 12 V.

```text
          R1 = 220 Ω
   ┌──────/\/\/──────┬────────────┐
   │                 │            │
   │               R2 = 470 Ω   R3 = 1 kΩ
   │                 │            │
   │                 └─────┬──────┘
   │                       │
  (+)                      │
 12 V                      │
  (−)                      │
   └───────────────────────┘
```

Dit is een **kleine oefening**: R1 staat in serie met de parallelschakeling van R2 en R3. Je moet zelf de stappen zetten: vervangingsweerstand, totale stroom, spanning over de parallelgroep, stroom per tak.

### Route 1 · de slechte vraag

```text
Los op: bereken de stroom door R3.
```

Je krijgt meteen de volledige uitwerking: `R2 || R3`, dan `R_tot`, dan `I_tot`, dan de stroomdeler. Je kopieert het resultaat en leert niet waar de fout zit als je zelf rekent. Op het examen moet je die stappen alleen zetten.

### Route 2 · het leergesprek

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar elektronica. Geef me geen oplossing.
Vraag me eerst welke wet of welke stap ik als eerste moet gebruiken om de
stroom door R3 te vinden, en waarom. Wacht op mijn antwoord.
```

*De agent vraagt: «Welke weerstanden staan in serie en welke parallel?» en «Wat moet je eerst vervangen voordat je de totale stroom kent?»*

**Prompt 2 · jij zet de eerste stap**

```text
Ik denk: eerst R2 en R3 parallel vervangen, dan die vervangingsweerstand
optellen bij R1. Klopt de volgorde? Geef alleen een hint als ik fout zit.
```

*De agent bevestigt de volgorde of wijst op een fout.*

**Prompt 3 · jij rekent, de agent controleert**

```text
Mijn berekening: R2 || R3 = (470 · 1000) / (470 + 1000) = 319,7 Ω.
R_tot = 220 + 319,7 = 539,7 Ω. I_tot = 12 / 539,7 = 22,2 mA.
Controleer alleen mijn tussenstappen.
```

*De agent controleert de tussenstappen en laat jou de rest doen: de spanning over de parallelgroep en de stroomdeler.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom is de stroom door R3 kleiner dan door R2? En wat als R3 veel groter
wordt — wat gebeurt er dan met de stroom door R2?
```

*De agent laat je de stroomdeler uitleggen: de grootste weerstand krijgt de kleinste stroom. Bij een veel grotere R3 gaat bijna alle stroom door R2.*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik leg mijn volledige oplossing stap voor stap uit: [jouw uitwerking].
Beoordeel mijn redenering en stel één variant met andere weerstanden,
zonder het antwoord te geven.
```

### Verificatie en controlepunt

Controleer je rekenwerk tegen de formules uit je cursus: `R_parallel = (R2·R3)/(R2+R3)`, `I = U/R` en de stroomdeler. Een rekenfout van de agent zie je alleen als je zelf de tussenstappen kent.

**Controlepunt.** Je kunt de vier stappen (vervangingsweerstand, totale stroom, spanning over de groep, stroomdeler) zelf uitleggen en je hebt je eigen tussenstappen gecontroleerd.

## 4 · Kleine oefening ICT/netwerken

### De opgave

> Je krijgt het netwerk 192.168.10.0/24. Je moet vier subnetten maken voor vier afdelingen met elk maximaal 50 hosts. Bepaal het subnetmasker, de netwerkadressen, de bruikbare hostrange en het broadcastadres van elk subnet.

Dit is een **kleine oefening** met een vaste procedure. De valkuil is dat je de tabel van de agent overneemt zonder de stappen te begrijpen. Op het examen krijg je een ander masker.

### Route 1 · de slechte vraag

```text
Bereken de subnetten voor 192.168.10.0/24 met vier afdelingen van 50 hosts.
```

Je krijgt een kant-en-klare tabel. Je leert niet waarom je 6 bits kiest, waarom er twee adressen per subnet wegvallen, of hoe je dit met een ander masker aanpakt.

### Route 2 · het leergesprek

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar netwerken. Geef me geen tabel of oplossing.
Vraag me eerst hoeveel hostbits ik nodig heb voor 50 hosts en waarom.
Wacht op mijn antwoord.
```

*De agent vraagt: «Hoeveel hosts moet een subnet aankunnen?» en «Welke macht van 2 past daarbij, en waarom trek je er twee af?»*

**Prompt 2 · jij onderbouwt de keuze**

```text
Ik denk 6 hostbits, want 2^6 = 64 en 64 − 2 = 62 bruikbare hosts.
Klopt dat? Geef alleen een hint als ik fout zit.
```

*De agent bevestigt of corrigeert. Daarna leid je zelf het masker af: /26 = 255.255.255.192.*

**Prompt 3 · jij rekent, de agent controleert**

```text
Ik reken nu zelf de vier netwerkadressen uit: .0, .64, .128, .192.
Mijn eerste hostrange is .1 tot .62 en mijn broadcast is .63.
Controleer alleen mijn tussenstappen.
```

*De agent controleert de stappen en laat jou de resterende subnetten afwerken.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom blijven er twee adressen per subnet onbruikbaar? En wat als ik 60
hosts per afdeling nodig had — verandert mijn masker dan?
```

*De agent laat je uitleggen dat het netwerkadres en het broadcastadres niet aan een host gegeven worden, en dat 60 hosts nog steeds in /26 past (62 bruikbaar).*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik leg mijn IP-plan uit: [jouw tabel en redenering].
Beoordeel mijn plan en geef één examenvraag met een ander masker,
zonder het antwoord te geven.
```

### Verificatie en controlepunt

Controleer tegen je cursus: /26 geeft 64 adressen per subnet, 62 bruikbaar. De vier subnetten zijn .0, .64, .128 en .192, met broadcast .63, .127, .191 en .255. Reken één subnet volledig na.

**Controlepunt.** Je kunt uitleggen waarom je 6 hostbits koos, en je kunt met een ander masker opnieuw beginnen zonder de tabel te kopiëren.

## 5 · Grote taak elektronica

### De opgave

> Ontwerp een eenvoudige 5 V-voeding die maximaal 500 mA levert, gevoed uit 230 V AC. Kies de transformator, de bruggelijkrichter, de afvlakcondensator en de regelaar. Onderbouw elke keuze met een berekening.

```text
┌───────────┐   ┌──────────────┐   ┌───────────────┐   ┌──────────────┐   ┌───────────┐
│ 230 V AC  │──▶│ transformator│──▶│ bruggelijk-   │──▶│ afvlak-      │──▶│ 7805      │──▶ 5 V DC
│           │   │ 230/9 V~     │   │ richter       │   │ condensator  │   │ regelaar  │
└───────────┘   └──────────────┘   └───────────────┘   └──────────────┘   └───────────┘
```

De uitgangstrap met de regelaar ziet er zo uit:

```text
  V_in ──┬────────┐
         │      ┌─┴─┐
        === C1  │IN │
         │      │   ├──┬──── 5 V
        GND     │GND│  │
                └─┬─┘ === C2
                  │    │
                 GND   GND
```

Dit is een **grote taak**: je moet eisen vertalen naar deelstappen, keuzes onderbouwen en het geheel controleren. De agent mag je niet het hele ontwerp geven. Jij maakt het plan en de berekeningen; hij controleert per stap.

### Route 1 · de slechte vraag

```text
Maak dit ontwerp.
```

Je krijgt een volledig schema met waarden. Je kunt het overtekenen, maar je weet niet waarom de transformator 9 V is, waarom de condensator die waarde heeft, of waarom de 7805 minstens 2 V meer nodig heeft aan de ingang. Bij een vraag op het examen of in het lab sta je vast.

### Route 2 · het leergesprek

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar elektronica. Ik moet een 5 V-voeding ontwerpen voor
maximaal 500 mA uit 230 V AC. Geef nog geen ontwerp.

Stel me eerst vragen over de eisen en over de deelstappen die ik nodig heb.
Wacht op mijn antwoorden.
```

*De agent vraagt: «Welke uitgangsspanning en stroom heb je nodig?», «Welke blokken heb je minimaal?» en «Welke marge moet je regelaar hebben?»*

**Prompt 2 · jij maakt het plan**

```text
Mijn plan: transformator 230/9 V, bruggelijkrichter, afvlakcondensator,
7805. Waar zit een risico of een ontbrekende stap? Stel één vraag, geen
volledig ontwerp.
```

*De agent wijst bijvoorbeeld op de spanningsval over de diodes en de dropout van de 7805, en vraagt of je die hebt meegerekend.*

**Prompt 3 · jij rekent, de agent controleert**

```text
Mijn berekening: 9 V RMS geeft ongeveer 12,7 V piek. Na twee diodes
ongeveer 11,3 V. De 7805 heeft minstens 7 V nodig. Klopt mijn tussenstap?
Controleer alleen wat ik schrijf.
```

*De agent controleert de tussenstappen en laat jou de condensator en de dissipatie berekenen.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom heeft de 7805 minstens 2 V meer nodig aan de ingang? En wat als de
stroom 1 A wordt — welke onderdelen moet ik dan opnieuw bekijken?
```

*De agent laat je de dropout en de dissipatie uitleggen, en wijst op de warmte en de transformator bij 1 A.*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik verdedig mijn ontwerp: [jouw blokken, waarden en berekeningen].
Beoordeel mijn onderbouwing en stel één ontwerpvraag, zonder het antwoord
te geven.
```

### Verificatie en controlepunt

Controleer tegen je cursus: de 7805 heeft ongeveer 2 V dropout, dus de ingang moet minstens 7 V zijn. Een 9 V-transformator geeft na gelijkrichting en afvlakking genoeg marge bij 500 mA. Controleer ook de dissipatie: `P = (V_in − 5 V) · I`. Bij 1 A wordt die warmte een echt ontwerpprobleem.

**Controlepunt.** Je kunt elke gekozen waarde aan een berekening of eis koppelen, en je kunt één risico noemen dat je zelf hebt gecontroleerd.

## 6 · Grote taak ICT/netwerken

### De opgave

> Ontwerp het netwerk voor een kleine school met drie lokalen (elk 20 pc's), een serverlokaal en wifi. Je krijgt 192.168.20.0/24 en één internetrouter. Teken de topologie, maak een IP-plan en onderbouw je keuzes.

```text
                     ┌──────────────┐
                     │   Internet   │
                     └──────┬───────┘
                            │
                     ┌──────┴───────┐
                     │    Router    │
                     └──────┬───────┘
                            │
                     ┌──────┴───────┐
                     │ Core switch  │
                     └─┬──┬──┬──┬──┘
        ┌──────────────┘  │  │  └───────────────┐
  ┌─────┴─────┐  ┌────────┴──┐  ┌──────┴─────┐  ┌──────┴───────┐
  │ Lokaal 1  │  │ Lokaal 2  │  │ Lokaal 3   │  │ Serverlokaal │
  │ switch    │  │ switch    │  │ switch     │  │ switch       │
  └─────┬─────┘  └─────┬─────┘  └─────┬──────┘  └──────┬───────┘
    20 pc's        20 pc's        20 pc's         servers + AP
```

Dit is een **grote taak**: je moet eisen verzamelen, een topologie kiezen, een IP-plan maken en je keuzes verdedigen. De agent stelt vragen en reviewt per onderdeel; jij ontwerpt.

### Route 1 · de slechte vraag

```text
Ontwerp een netwerk voor een school met drie lokalen en een serverlokaal.
```

Je krijgt een compleet ontwerp met VLAN's en adressen. Je kunt het overnemen, maar je weet niet waarom je die VLAN's koos, waarom je /27 gebruikt, of wat er gebeurt als er een lokaal bij komt. Op het examen of in een lab moet je die keuzes zelf kunnen verdedigen.

### Route 2 · het leergesprek

**Prompt 1 · rol en vertrekpunt**

```text
Je bent mijn privéleraar netwerken. Ik ontwerp een schoolnetwerk met drie
lokalen van 20 pc's, een serverlokaal en wifi, op 192.168.20.0/24 met één
router. Geef nog geen ontwerp.

Stel me eerst vragen over de eisen: hoeveel hosts per lokaal, welke diensten
de servers leveren en of de lokalen elkaar mogen bereiken.
```

*De agent vraagt naar het aantal hosts, de servers, de wifi en of de afdelingen gescheiden moeten blijven.*

**Prompt 2 · jij maakt het plan**

```text
Mijn plan: een core switch, drie access switches, een switch in het
serverlokaal en een accesspoint. Per lokaal een eigen VLAN.
Waar zit een risico of een ontbrekende stap? Stel één vraag, geen ontwerp.
```

*De agent wijst bijvoorbeeld op de uplink-capaciteit, de plaats van de router of het beheer-VLAN, en vraagt hoe je dat aanpakt.*

**Prompt 3 · jij maakt het IP-plan, de agent controleert**

```text
Ik maak nu zelf het IP-plan. Lokaal 1: 192.168.20.0/27, lokaal 2:
192.168.20.32/27, lokaal 3: 192.168.20.64/27, servers: 192.168.20.96/28.
Controleer alleen mijn tussenstappen.
```

*De agent controleert of elk subnet genoeg hosts heeft (20 pc's passen in /27 met 30 bruikbare adressen) en of de ranges niet overlappen.*

**Prompt 4 · vraag naar het waarom en de grens**

```text
Waarom een VLAN per lokaal in plaats van één groot netwerk? En wat als de
school een vierde lokaal krijgt — past dat nog in mijn plan?
```

*De agent laat je de voordelen uitleggen (broadcast-domeinen, beheer, veiligheid) en laat je zien hoeveel ruimte er nog is in 192.168.20.0/24.*

**Prompt 5 · leg terug uit en laat je toetsen**

```text
Ik verdedig mijn ontwerp: [jouw topologie, IP-plan en keuzes].
Beoordeel mijn onderbouwing en stel één ontwerpvraag, zonder het antwoord
te geven.
```

### Verificatie en controlepunt

Controleer tegen je cursus: een /27 geeft 32 adressen en 30 bruikbare hosts, genoeg voor 20 pc's. Een /28 geeft 14 bruikbare adressen voor de servers. Controleer dat de subnetten niet overlappen en dat elk VLAN een eigen broadcast-domein is. Reken één subnet volledig na.

**Controlepunt.** Je kunt elke VLAN- en subnetkeuze aan een eis koppelen, en je kunt uitleggen wat er verandert als de school groeit.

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

In [Ch8](../Ch8/leerpad.md) leg je je terugkerende studieprompts vast in een persoonlijke repo, zodat je ze niet elke keer opnieuw hoeft te typen.

## Tijdens de live les

De docent doorloopt route 1 en route 2 van de theorievraag elektronica en van de kleine oefening elektronica. Studenten kiezen daarna één opgave uit hun eigen vak, schrijven de vijf prompts uit en testen die in een toegelaten chatdienst of met de oefenuitvoer.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1 · Waarom «los dit op» niet werkt en waarom je zelf leert |
| 30–60 min | 2 · Het leergesprek in vijf stappen |
| 60–120 min | 3 · Route 1 en route 2 naast elkaar |
| 120–135 min | Pauze |
| 135–180 min | 4 · Zelf een opgave uitwerken met de vijf stappen |
| 180–210 min | 5 · Uitleg teruggeven en examenvraag beantwoorden |
| 210–240 min | 6 · Procesbewijs en nabespreking |
