# Ch7 — AI als privéleraar: je eigen kennis versterken

Je zit vast op een oefening elektronica. Je typt «los dit op», krijgt een nette uitwerking, schrijft ze over en denkt dat je het snapt. De avond voor het examen probeer je een gelijkaardige oefening en je zit meteen weer vast. De oplossing stond in je schrift, maar niet in je hoofd.

In deze les laat je de AI werken als een **privéleraar** in plaats van als een **antwoordenmachine**: hij stelt vragen, jij denkt en rekent, hij controleert. Je oefent op opgaven uit elektronica en netwerken van het niveau van je lessen, en je leert een fout van de leraar zelf te betrappen.

**Wat je aan het eind hebt:** een eigen studieprompt die je bij elk vak opnieuw kunt gebruiken, en een grote ontwerptaak die je in twintig minuten zelf hebt onderbouwd.

| Bestand | Wat vind je erin? |
| --- | --- |
| `opgaven.md` | De zes oefenopgaven, met schema's |
| `oefenuitvoer.md` | Voorbereide antwoorden A tot G voor wie geen chat gebruikt |
| `studiePrompt.md` | Jouw herbruikbare prompt, die je in stap 7 maakt |

**Zo lees je elke stap.** Bovenaan staat de **opdracht**: genummerde handelingen die je uitvoert. Daaronder staat **klaar als**: waaraan je ziet dat je verder mag. Daarna volgt de uitleg. Alleen oplossingen en hulp bij problemen zijn ingeklapt.

**Met of zonder chat?** Heb je een door je opleiding toegelaten chatdienst, gebruik die dan. Zonder chat volg je de **oefenroute**: je leest de voorbereide antwoorden in [`oefenuitvoer.md`](startbestanden/oefenuitvoer.md) en verstuurt niets. Elke stap zegt wat je op de oefenroute doet. Plak nooit persoonlijke gegevens of examenvragen die je niet mag delen.

## 1. Zet je studiemap klaar

**Opdracht**

1. Maak in je vault `miniVaultOefening` een map `studie`.
2. Kopieer [`opgaven.md`](startbestanden/opgaven.md) en [`oefenuitvoer.md`](startbestanden/oefenuitvoer.md) naar `studie`.
3. Leg een blad papier en een rekenmachine klaar. Je gaat zelf rekenen.

**Klaar als:** `studie` de twee bestanden bevat en je papier klaar ligt.

```text
miniVaultOefening/
└── studie/
    ├── opgaven.md
    └── oefenuitvoer.md
```

<details>
<summary>Hulp bij deze stap</summary>

- Geen `miniVaultOefening` meer? Maak de map `studie` gewoon in je documentenmap. Deze les heeft geen Git nodig.
- In GitHub zie je alleen een opgemaakte weergave? Open **Raw** en bewaar de tekst onder dezelfde naam.
- Heet je bestand `opgaven.md.txt`? Hernoem het naar `opgaven.md`.

</details>

## 2. Vraag eerst om de oplossing

Eerst doe je het zoals de meeste studenten: je vraagt gewoon de oplossing. Daarna test je wat er is blijven hangen.

> **Opgave 3.** R1 = 220 Ω staat in serie met R2 = 470 Ω en R3 = 1 kΩ, die parallel staan. De bron levert 12 V. Bereken de totale stroom en de stroom door R3. Het schema staat in `opgaven.md`.

**Opdracht**

1. Open een nieuw gesprek en stuur: `Los op: bereken de totale stroom en de stroom door R3.` met de opgave erbij.
2. Lees de uitwerking één keer en sluit het venster.
3. Zet een timer op 3 minuten.
4. Los op papier de variant op met **R3 = 2,2 kΩ**, zonder terug te kijken.

**Oefenroute:** lees [antwoord A](startbestanden/oefenuitvoer.md#a--de-oplossing) in plaats van handeling 1, en verberg het daarna.

**Klaar als:** je na 3 minuten een uitkomst hebt, of weet bij welke stap je vastliep.

<details>
<summary>Oplossing van de variant</summary>

R2 ∥ R3 = (470 · 2200) / (470 + 2200) ≈ 387 Ω. R_tot ≈ 220 + 387 = 607 Ω. I_tot = 12 / 607 ≈ 19,8 mA. Spanning over de parallelgroep ≈ 19,8 mA · 387 Ω ≈ 7,65 V. Stroom door R3 ≈ 7,65 / 2200 ≈ 3,5 mA.

</details>

**Wat gebeurde er?** Lukte de variant niet vlot, dan heb je het resultaat gelezen, niet de redenering. Dat is geen schande: zo werkt lezen. Een **antwoordenmachine** geeft je het eindpunt. Een **privéleraar** laat jou de weg afleggen.

| Antwoordenmachine | Privéleraar |
| --- | --- |
| Jij vraagt, hij antwoordt. | Hij vraagt, jij denkt, hij reageert. |
| Het antwoord is het eindpunt. | Jouw begrip is het eindpunt. |
| Je controleert niets. | Je controleert de uitleg tegen je cursus. |
| Zonder AI sta je stil. | Je kunt het uitleggen zonder AI. |

**Waarom zelf leren als de AI het al kan?** Omdat het examen, het labo en later je job jou meten. Je moet een antwoord van een AI kunnen **beoordelen**, want hij klinkt even zelfzeker als hij fout zit. En je moet een **variant** herkennen die niet in je chat staat. De AI is er om sneller te leren, niet om het leren te vervangen.

## 3. Laat de leraar eerst vragen stellen

Nu dezelfde AI, maar als leraar. Hij mag niets uitleggen voor hij weet wat jij denkt.

> **Opgave 1.** Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp aan op de uitgang. De spanning over R2 zakt naar 4,2 V. Verklaar waarom.

**Opdracht**

1. Open een nieuw gesprek en stuur deze prompt:

   ```text
   Je bent mijn privéleraar elektronica voor een eerstejaars. Ik leer voor een
   examen. Geef me nog geen uitleg en geen oplossing.

   Opgave: een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Ik sluit
   een lamp aan op de uitgang en de spanning zakt naar 4,2 V. Waarom?

   Stel me eerst drie korte vragen om te peilen wat ik al weet. Wacht daarna op
   mijn antwoorden.
   ```

2. Beantwoord de drie vragen zelf, ook als je twijfelt.
3. Stuur daarna:

   ```text
   Waar zit mijn denkfout of mijn ontbrekende stap? Stel één tegenvraag die me
   het zelf laat inzien. Geef nog steeds geen volledige uitleg.
   ```

4. Beantwoord de tegenvraag en schrijf de verklaring in drie zinnen op papier.

**Oefenroute:** lees [antwoord B](startbestanden/oefenuitvoer.md#b--de-leraar-vraagt) en beantwoord de vragen daar op papier, voor je verder leest.

**Klaar als:** je de verklaring in drie zinnen hebt, in je eigen woorden.

<details>
<summary>Voorbeeldverklaring</summary>

De lamp staat parallel aan R2, dus de weerstand van dat deel wordt kleiner dan R2 alleen. Een kleinere weerstand krijgt in een serieschakeling een kleiner deel van de totale spanning. Daarom zakt de uitgang van 5 V naar 4,2 V.

</details>

Dit zijn de eerste twee stappen van een **leergesprek**. Je ziet ze in elk vak terug:

| Stap | Wat je doet | Je vraagt bijvoorbeeld |
| --- | --- | --- |
| 1 · Vertrekpunt | Laat peilen wat je al weet. | «Stel me eerst drie vragen.» |
| 2 · Denkfout | Laat je fout aanwijzen, niet oplossen. | «Waar zit mijn denkfout? Eén tegenvraag.» |
| 3 · Zelf doen | Jij rekent, hij controleert. | «Controleer alleen mijn tussenstappen.» |
| 4 · Doorvragen | Vraag naar het waarom en de grens. | «Waarom?» en «Wat als…?» |
| 5 · Terug uitleggen | Leg uit en laat je toetsen. | «Beoordeel mijn uitleg en stel één examenvraag.» |

## 4. Reken zelf, laat alleen controleren

> **Opgave 4.** Je krijgt 192.168.10.0/24. Maak vier subnetten voor vier afdelingen van maximaal 50 hosts. Geef per subnet het netwerkadres, de bruikbare hosts en het broadcastadres.

**Opdracht**

1. Bepaal op papier hoeveel hostbits je nodig hebt, en welk masker dat geeft.
2. Reken de eerste **twee** subnetten volledig uit.
3. Stuur je tussenstappen in een nieuw gesprek:

   ```text
   Je bent mijn privéleraar netwerken. Geef me geen tabel en geen oplossing.
   Opgave: 192.168.10.0/24 opdelen in vier subnetten van maximaal 50 hosts.
   Mijn tussenstappen: [plak je berekening].
   Controleer alleen mijn tussenstappen. Zit ik fout, geef dan één hint en
   laat mij opnieuw rekenen.
   ```

4. Verbeter wat de leraar aanwijst en reken subnet 3 en 4 zelf af.

**Oefenroute:** lees [antwoord C](startbestanden/oefenuitvoer.md#c--alleen-tussenstappen). Daar stuurt een student een berekening met een fout. Zoek de fout eerst zelf, vergelijk dan met de hint.

**Klaar als:** je vier subnetten op papier staan en je weet waarom er per subnet twee adressen wegvallen.

<details>
<summary>Oplossing</summary>

6 hostbits: 2⁶ = 64 adressen, waarvan 62 bruikbaar. Masker /26 = 255.255.255.192.

| Subnet | Bruikbare hosts | Broadcast |
| --- | --- | --- |
| 192.168.10.0 | .1 – .62 | .63 |
| 192.168.10.64 | .65 – .126 | .127 |
| 192.168.10.128 | .129 – .190 | .191 |
| 192.168.10.192 | .193 – .254 | .255 |

Het netwerkadres en het broadcastadres krijgt geen host.

</details>

**Waarom alleen tussenstappen?** Op het examen moet je die stappen zelf zetten. Als de AI rekent, oefen jij niets. Als jij rekent en hij controleert, oefen je precies wat het examen vraagt, en zie je meteen waar je fout loopt.

## 5. Vraag door en leg het zelf uit

> **Opgave 2.** Switch 1 (pc1, pc2, pc4) hangt aan switch 2 (pc3, pc5). pc1 stuurt een ARP-broadcast. Waarom ontvangt pc5 die? Waarom heb je een router nodig om het broadcast-domein te splitsen?

```text
   pc1 ─┐
   pc2 ─┼── switch 1 ────── switch 2 ─┬── pc3
   pc4 ─┘                              └── pc5
```

**Opdracht**

1. Start een leergesprek over opgave 2 zoals in stap 3: laat de leraar eerst drie vragen stellen en antwoord zelf.
2. Stuur daarna:

   ```text
   Waarom splitst een router het broadcast-domein wel en een switch niet?
   En wat als ik de twee switches met VLAN's scheid in plaats van met een router?
   ```

3. Schrijf je uitleg in eigen woorden, in maximaal vijf zinnen.
4. Stuur:

   ```text
   Ik leg het nu uit in eigen woorden: [jouw uitleg].
   Beoordeel mijn uitleg: wat is juist, wat ontbreekt, welke zin is te vaag
   voor een examinator? Stel daarna één examenvraag, zonder het antwoord.
   ```

5. Beantwoord de examenvraag op papier, voor je verder chat.

**Oefenroute:** lees [antwoord D](startbestanden/oefenuitvoer.md#d--doorvragen-en-terug-uitleggen) en beantwoord de examenvraag die erin staat.

**Klaar als:** je een uitleg hebt die de leraar beoordeelde, en een antwoord op de examenvraag.

<details>
<summary>Oplossing van de examenvraag uit antwoord D</summary>

Drie switches en één router met twee interfaces: switch A op interface 1, switch B en C aan elkaar op interface 2. Dat geeft **twee** broadcast-domeinen: één per routerinterface. Switches splitsen een broadcast-domein niet.

</details>

**«Waarom?»** toont de redenering achter een regel. **«Wat als…?»** test of je de regel in een nieuwe situatie herkent, en dat is precies wat een examen doet. Terug uitleggen is de echte test: wat je niet kunt uitleggen, heb je nog niet geleerd.

## 6. Betrap de leraar

Een AI klinkt even zelfzeker als hij fout zit. Een medestudent kreeg uitleg over opgave 3 en schreef die over. Er zitten **twee** fouten in.

**Opdracht**

1. Lees [antwoord E](startbestanden/oefenuitvoer.md#e--de-uitleg-van-een-medestudent).
2. Controleer elke bewering tegen je cursus of tegen je eigen berekening uit stap 2.
3. Noteer per fout de zin uit E en wat er volgens je bron moet staan.
4. Gebruik je chat? Kies één bewering uit je eigen gesprek van stap 3, 4 of 5 en zoek ze op in je cursus.

**Klaar als:** je beide fouten in E hebt gevonden en weet welke bron het juiste antwoord geeft.

<details>
<summary>Oplossing</summary>

- **Bewering 3 · «Over de parallelgroep staat de volle 12 V.»** Fout. R1 staat in serie en neemt ook spanning. Over de parallelgroep staat ongeveer 7,1 V.
- **Bewering 4 · «De grootste weerstand krijgt de grootste stroom.»** Fout. Bij parallelle takken krijgt de **kleinste** weerstand de grootste stroom. Door R3 = 1 kΩ loopt ongeveer 7,1 mA, door R2 = 470 Ω ongeveer 15,1 mA.

</details>

**Wat geldt bij twijfel?** Je cursus of handboek. Spreekt de AI je bron tegen, dan geldt je bron, en vraag je de AI waar het verschil vandaan komt. Zonder eigen kennis merk je zo'n fout niet. Daarom leer je het zelf.

## 7. Bewaar je studieprompt

**Opdracht**

1. Maak in `studie` een bestand `studiePrompt.md`.
2. Kopieer dit skelet erin:

   ```markdown
   # Studieprompt · privéleraar

   Je bent mijn privéleraar [vak] voor een eerstejaars bachelor Elektronica-ICT.
   Ik leer voor een examen. Mijn doel is dat ik het zelf kan uitleggen en
   toepassen, niet dat ik een antwoord kopieer.

   Regels:
   - Geef nog geen volledige oplossing of uitwerking.
   - Stel me eerst drie vragen om te peilen wat ik al weet.
   - Wijs mijn denkfout aan met één hint of tegenvraag.
   - Laat mij rekenen of redeneren en controleer alleen mijn tussenstappen.
   - [Jouw eigen regel]
   - Sluit af met één examenvraag of variant, zonder het antwoord.

   Mijn opgave: [plak hier de opgave]
   Mijn eigen eerste idee: [wat ik al denk]
   ```

3. Vervang `[Jouw eigen regel]` door iets wat je vandaag miste, bijvoorbeeld «Zeg bij elke regel of formule in welk hoofdstuk van mijn cursus ik ze terugvind.»
4. Sla op.

**Klaar als:** `studiePrompt.md` in `studie` staat, met een eigen regel.

Vergelijk eventueel met de [referentieversie](referentie/studiePrompt.md). In [Ch8](../Ch8/leerpad.md) zet je deze prompt in je persoonlijke repo, zodat je hem niet elke keer hoeft op te zoeken.

## 8. Uitdaging: een grote taak in twintig minuten

Nu blijkt of je prompt werkt, op een taak die te groot is om te gokken. Kies er één.

> **A · Voeding.** Ontwerp een 5 V-voeding voor maximaal 500 mA uit 230 V AC: transformator, bruggelijkrichter, afvlakcondensator en 7805. Onderbouw elke keuze met een berekening.
>
> **B · Schoolnetwerk.** Drie lokalen met elk 20 pc's, een serverlokaal en wifi. Je krijgt 192.168.20.0/24 en één router. Maak een topologie en een IP-plan, en onderbouw je keuzes.

**Opdracht**

1. Zet een timer op 20 minuten.
2. Schrijf op papier je eigen plan: de blokken of subnetten, met een eerste berekening.
3. Open een nieuw gesprek, plak je prompt uit `studiePrompt.md` en vul de opgave en je plan in.
4. Laat de leraar elke tussenstap controleren. Pas aan wat hij aanwijst.
5. Controleer minstens één bewering van de leraar tegen je cursus.
6. Beantwoord de examenvraag waarmee hij afsluit.
7. Bewaar je plan als `studie/uitdaging.md`.

**Oefenroute:** lees [antwoord F](startbestanden/oefenuitvoer.md#f--uitdaging-voeding) (voeding) of [antwoord G](startbestanden/oefenuitvoer.md#g--uitdaging-schoolnetwerk) (schoolnetwerk) in plaats van handelingen 3 en 4. Daarin geeft de leraar feedback op een plan, maar hij maakt **twee** fouten. Vind ze.

**Klaar als:** elke waarde in `uitdaging.md` aan een eis of berekening hangt, en je de examenvraag zelf hebt beantwoord. Op de oefenroute: je hebt beide fouten gevonden.

Heb je een echte opgave uit een ander vak die je mag delen? Gebruik die gerust in plaats van A of B.

<details>
<summary>Oplossing voor A · Voeding</summary>

- 9 V RMS geeft 9 · √2 ≈ 12,7 V piek. In een brug staan **twee** diodes in serie: −1,4 V, dus ≈ 11,3 V.
- De 7805 heeft ≈ 2 V dropout: de ingang mag nooit onder 7 V zakken.
- Rimpel van ≈ 3 V toegestaan: C ≈ I / (2 · f · ΔV) = 0,5 / (2 · 50 · 3) ≈ 1700 µF. Kies 2200 µF, minstens 25 V.
- Met 2200 µF zakt de spanning tot ≈ 9,0 V. Dissipatie in de 7805 ≈ (10,2 V − 5 V) · 0,5 A ≈ 2,6 W: een koelprofiel is nodig.
- **Examenvraag:** bij 1 A verdubbelt de rimpel tot ≈ 4,5 V. De spanning zakt dan tot ≈ 6,8 V, onder de 7 V van de 7805. Je hebt een grotere condensator nodig.
- **De fouten in F:** de leraar rekent met één diode (12,0 V) in plaats van twee, en zegt dat de 7805 aan 0,5 V marge genoeg heeft.

Vergelijk met de [referentie](referentie/uitdaging/voeding.md).

</details>

<details>
<summary>Oplossing voor B · Schoolnetwerk</summary>

- Lokalen: /27 = 32 adressen, **30** bruikbaar, genoeg voor 20 pc's. Lokaal 1 .0/27, lokaal 2 .32/27, lokaal 3 .64/27.
- Servers: .96/28 (14 bruikbaar). Wifi: .128/26 (62 bruikbaar, uitgaand van ongeveer 50 toestellen).
- Een VLAN per lokaal, per dienst en voor wifi: elk VLAN is een eigen broadcast-domein.
- Een vierde lokaal past nog: .192/27 is vrij.
- **Examenvraag:** voor 40 pc's heb je een /26 nodig (62 bruikbaar). Een /27 heeft er maar 30.
- **De fouten in G:** de leraar zegt dat een /27 32 bruikbare hosts heeft, en dat een vierde lokaal niet meer past.

Vergelijk met de [referentie](referentie/uitdaging/schoolnetwerk.md).

</details>

<details>
<summary>Hulp bij problemen</summary>

| Situatie | Wat doe je? |
| --- | --- |
| De AI geeft toch meteen de hele oplossing | Stuur: «Stop. Je gaf de oplossing. Verwijder ze niet, maar stel me nu alleen één vraag.» Zet de regel bovenaan je prompt. |
| De AI zegt dat alles juist is | Vraag: «Welke tussenstap is het zwakst, en waarom?» |
| De AI spreekt je cursus tegen | Je cursus geldt. Vraag de AI waar het verschil vandaan komt. |
| Je raakt niet voorbij de eerste vraag | Vraag één hint en schrijf je gok op. Een fout antwoord is bruikbaar, geen antwoord niet. |

</details>

## Tijdens de live les

Volg dezelfde stappen en wacht bij elk «klaar als» tot iedereen mee is. De [Marp-slides](cursus/slides.md) ondersteunen de uitleg. Laat studenten bij stap 2 echt de timer gebruiken: het moment waarop de variant niet lukt, draagt de rest van de les.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | 1–2 · Studiemap en de oplossing vragen |
| 30–80 min | 3 · De leraar vraagt eerst |
| 80–120 min | 4 · Zelf rekenen, laten controleren |
| 120–135 min | Pauze |
| 135–180 min | 5 · Doorvragen en terug uitleggen |
| 180–200 min | 6–7 · De leraar betrappen en de prompt bewaren |
| 200–240 min | 8 · Uitdaging en nabespreking |
