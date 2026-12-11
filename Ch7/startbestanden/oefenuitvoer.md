# Oefenuitvoer · AI als privéleraar

Voorbereide antwoorden voor wie geen chatdienst gebruikt. Zo zou een chat kunnen antwoorden op de prompts uit het leerpad. Lees alleen het antwoord dat bij je stap hoort, en schrijf je eigen antwoord op papier **voor** je verder leest.

| Antwoord | Stap | Opgave |
| --- | --- | --- |
| A | 2 | Opgave 3 · de oplossing gevraagd |
| B | 3 | Opgave 1 · de leraar vraagt eerst |
| C | 4 | Opgave 4 · alleen tussenstappen |
| D | 5 | Opgave 2 · doorvragen en terug uitleggen |
| E | 6 | Opgave 3 · de uitleg van een medestudent, met **twee** fouten |
| F | 8 | Uitdaging A · voeding, met **twee** fouten van de leraar |
| G | 8 | Uitdaging B · schoolnetwerk, met **twee** fouten van de leraar |

## A · De oplossing

**Gevraagd:** «Los op: bereken de totale stroom en de stroom door R3.»

> R2 en R3 staan parallel: R2 ∥ R3 = (470 · 1000) / (470 + 1000) ≈ 319,7 Ω.
> Die staan in serie met R1: R_tot = 220 + 319,7 = 539,7 Ω.
> Totale stroom: I_tot = 12 V / 539,7 Ω ≈ 22,2 mA.
> Spanning over de parallelgroep: U = 22,2 mA · 319,7 Ω ≈ 7,1 V.
> Stroom door R3: I_R3 = 7,1 V / 1000 Ω ≈ 7,1 mA. Ter controle: door R2 loopt 7,1 / 470 ≈ 15,1 mA, en 7,1 + 15,1 ≈ 22,2 mA.

Verberg dit antwoord nu en los de variant uit stap 2 op.

## B · De leraar vraagt eerst

**Gestuurd:** de prompt uit stap 3 over de spanningsdeler.

> Goed, we beginnen bij wat je al weet. Drie vragen:
>
> 1. Hoe bereken je de uitgangsspanning van een onbelaste deler met R1 en R2?
> 2. De lamp komt op de uitgang. Staat ze in serie of parallel met R2?
> 3. Wat gebeurt er met de totale weerstand als je een tweede weerstand parallel zet: wordt ze groter of kleiner?

Schrijf je drie antwoorden op papier. Lees dan verder.

**Een student antwoordde:** «1. U_uit = U · R2 / (R1 + R2). 2. In serie, want de stroom gaat eerst door de lamp. 3. Groter, want je voegt een weerstand toe.»

> Je eerste antwoord klopt. Bij 2 en 3 zit de denkfout, en ze hangen samen. Tegenvraag: de lamp hangt met haar twee draden aan **dezelfde twee punten** als R2. Wat betekent dat voor de spanning over de lamp en over R2? En als er nu twee wegen zijn voor de stroom, wordt het dan makkelijker of moeilijker voor de stroom om door dat deel te gaan?

Beantwoord de tegenvraag zelf en schrijf de verklaring in drie zinnen.

## C · Alleen tussenstappen

**Gestuurd:** de prompt uit stap 4, met deze berekening van een student:

```text
6 hostbits, want 2^6 = 64. Masker /26 = 255.255.255.192.
Subnet 1: netwerk 192.168.10.0, hosts .0 tot .63, broadcast .64
Subnet 2: netwerk 192.168.10.64, hosts .65 tot .127, broadcast .128
```

Zoek eerst zelf wat er misloopt. Lees dan de hint.

> Je keuze van 6 hostbits en het masker /26 kloppen. In je subnetten zit iets fout, en het is twee keer dezelfde fout. Hint: een blok van 64 adressen dat bij .0 begint, eindigt bij welk adres? En welke twee adressen van dat blok mag je nooit aan een pc geven? Reken subnet 1 opnieuw en stuur het me.

## D · Doorvragen en terug uitleggen

**Gestuurd:** de vervolgvraag uit stap 5: «Waarom splitst een router het broadcast-domein wel en een switch niet? En wat als ik de twee switches met VLAN's scheid?»

> Een switch werkt op laag 2. Een broadcast heeft als bestemming «iedereen» (FF:FF:FF:FF:FF:FF), dus een switch stuurt hem naar **alle** poorten behalve de inkomende, ook naar de uplink naar een andere switch. Daarom komt hij bij pc5.
>
> Een router werkt op laag 3 en stuurt een broadcast standaard **niet** door naar een ander netwerk. Elke routerinterface is dus de grens van een broadcast-domein.
>
> Met VLAN's verdeel je de poorten van een switch in logische groepen. Een broadcast blijft in zijn VLAN. Je splitst dus zonder extra router. Wil je toch verkeer tussen de VLAN's, dan heb je weer een router (of een laag-3-switch) nodig.

**Een student schreef als uitleg:** «Een switch stuurt alles door, een router niet. Daarom krijgt pc5 de broadcast.»

> Je kern klopt, maar «alles» is te vaag voor een examinator. Een switch stuurt gewone frames juist **niet** overal heen: die gaan alleen naar de poort van het juiste MAC-adres. Alleen broadcasts (en onbekende bestemmingen) gaan naar alle poorten. Zeg ook dat switch 2 hetzelfde doet als switch 1.
>
> **Examenvraag:** een router heeft twee interfaces. Op interface 1 hangt switch A. Op interface 2 hangt switch B, en aan switch B hangt switch C. Hoeveel broadcast-domeinen zijn er, en waarom?

Beantwoord de examenvraag op papier.

## E · De uitleg van een medestudent

Een medestudent vroeg een chat om uitleg over opgave 3 en schreef dit over. Er zitten **twee** fouten in. Controleer elke bewering tegen je cursus of je eigen berekening.

> 1. R2 en R3 staan parallel, dus R2 ∥ R3 = (470 · 1000) / (470 + 1000) ≈ 320 Ω.
> 2. R1 staat in serie met die groep: R_tot ≈ 540 Ω en I_tot = 12 / 540 ≈ 22,2 mA.
> 3. Over de parallelgroep staat de volle 12 V, want parallelle takken krijgen altijd de bronspanning.
> 4. Bij een stroomdeler krijgt de grootste weerstand de grootste stroom.
> 5. De stromen door R2 en R3 samen zijn gelijk aan I_tot.

## F · Uitdaging voeding

**Gestuurd:** de studieprompt met uitdaging A en dit plan van een student: «Transformator 230/9 V, bruggelijkrichter, afvlakcondensator 2200 µF, 7805. Uitgang 5 V, 500 mA.»

Er zitten **twee** fouten in de feedback van de leraar. Vind ze.

> Goed vertrekpunt: je hebt alle blokken. Ik controleer je tussenstappen.
>
> - 9 V RMS geeft een piekspanning van 9 · √2 ≈ 12,7 V. Na de bruggelijkrichter verlies je één diodespanning van 0,7 V, dus je hebt ongeveer 12,0 V.
> - De rimpel bereken je met ΔV ≈ I / (2 · f · C). Met 500 mA, 50 Hz en 2200 µF is dat ongeveer 2,3 V. Dat is aanvaardbaar.
> - Een 7805 heeft maar ongeveer 0,5 V marge nodig tussen in- en uitgang. Zelfs 6 V aan de ingang volstaat dus.
> - Kijk ook naar de warmte: de regelaar verbrandt (V_in − 5 V) · I. Bij ongeveer 5 V verschil en 0,5 A is dat zo'n 2,5 W. Daarvoor heb je een koelprofiel nodig.
>
> **Examenvraag:** de stroom verdubbelt naar 1 A en je houdt dezelfde condensator. Wat gebeurt er met de rimpel, en werkt je voeding dan nog?

## G · Uitdaging schoolnetwerk

**Gestuurd:** de studieprompt met uitdaging B en dit plan van een student: «Core switch met drie access switches en een serverswitch. Een VLAN per lokaal. Lokaal 1 192.168.20.0/27, lokaal 2 .32/27, lokaal 3 .64/27, servers .96/28.»

Er zitten **twee** fouten in de feedback van de leraar. Vind ze.

> Goed vertrekpunt. Ik controleer je tussenstappen.
>
> - Een /27 geeft 32 bruikbare hostadressen, dus 20 pc's passen ruim.
> - Je subnetten overlappen niet: .0–.31, .32–.63, .64–.95 en .96–.111.
> - Een /28 geeft 14 bruikbare adressen. Dat volstaat voor een paar servers.
> - Je mist nog een subnet voor de wifi. Hoeveel toestellen verwacht je daar?
> - Met deze vier subnetten is je /24 wel vol. Een vierde lokaal past er niet meer bij.
>
> **Examenvraag:** de school krijgt een lokaal met 40 pc's. Welk masker heb je nodig, en waarom volstaat een /27 niet?
