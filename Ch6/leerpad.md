# Ch6 — Geavanceerd prompten en review organiseren

Je agent levert een nette studiefiche en een bijgewerkt bord. Het ziet er verzorgd uit, maar staat er een taak dubbel? Klopt die deadline? Bestaat die link? Een tweede agent laten nakijken helpt, maar die klinkt even overtuigend en kan zich ook vergissen. In dit hoofdstuk laat je één agent uitvoeren, een tweede agent reviewen, en beslis jij wat er meegaat.

**Wat je aan het eind kunt:** in vijftien minuten een reviewverslag doorprikken: zien welke bevindingen kloppen, welke niet, en welke fout de reviewer zelf over het hoofd zag. Je houdt twee herbruikbare prompts over, `uitvoeringsPrompt.md` en `reviewPrompt.md`, die je in Ch7 en Ch8 opnieuw gebruikt.

Je werkt in `miniVaultOefening`, de oefenvault uit Ch2 die sinds Ch3 onder Git staat. Elke stap heeft dezelfde opbouw: eerst de **opdracht**, dan **klaar als**, daarna de uitleg.

- [Week 9 · Laten uitvoeren en zelf controleren](#week-9--laten-uitvoeren-en-zelf-controleren)
- [Week 10 · Laten reviewen en beslissen](#week-10--laten-reviewen-en-beslissen)
- [Uitdaging · De reviewer die te zeker is](#8-uitdaging-de-reviewer-die-te-zeker-is)
- [Voor de docent](#voor-de-docent)

## Week 9 — Laten uitvoeren en zelf controleren

### 1. Zet de startbestanden klaar

**Opdracht**

1. Open de hoofdmap van `miniVaultOefening` in VS Code of Zed en open de geïntegreerde terminal.
2. Typ `git status --short` en controleer dat er geen uitvoer is. Zie je wel wijzigingen, commit die eerst zoals aan het eind van [Ch5](../Ch5/leerpad.md).
3. Kopieer [`lesnotitiesPresentatie.md`](startbestanden/lesnotitiesPresentatie.md), [`bord.md`](startbestanden/bord.md) en [`reviewPrompt.md`](startbestanden/reviewPrompt.md) naar de hoofdmap van de vault, naast `lesnotities.md`.
4. Leg ze vast als checkpoint:

   ```bash
   git add lesnotitiesPresentatie.md bord.md reviewPrompt.md
   git commit -m "Ch6: startbestanden toevoegen"
   ```

**Klaar als:** `git status --short` geen uitvoer geeft en `git log --oneline -n 1` de commit «Ch6: startbestanden toevoegen» toont.

Dit checkpoint is je **baseline**. Straks zie je met één `git diff` precies wat de agent veranderde, en de reviewer krijgt diezelfde diff. `reviewPrompt.md` is nog een template; je vult hem in week 10 in.

### 2. Lees de les en zoek de drie valkuilen

**Opdracht**

1. Open `lesnotitiesPresentatie.md` en lees de sectie **Wat je moet doen**.
2. Zoek met **Ctrl+Shift+F** (macOS: **Cmd+Shift+F**) naar `Lees de feedback`. In welke bestanden staat die taak al?
3. Klik in de preview van de les op elke link onder **Nuttige verwijzingen**. Welke opent niets?
4. Lees de sectie **Afspraak**. Welke gegevens zijn nog niet bevestigd?

**Klaar als:** je de drie valkuilen kunt noemen: een **dubbele taak**, een **dode link** en een **open punt**. Je hebt nog niets gewijzigd.

| Valkuil | Waar? |
| --- | --- |
| Dubbele taak | «Lees de feedback op je eigen voorstel» staat al in `To-do.md` en `bord.md`. |
| Dode link | `presentatierichtlijnen.md` bestaat niet, en de les levert de inhoud niet. |
| Open punt | Datum, tijd en plaats van de definitieve presentatie zijn niet bevestigd. |

Juist deze drie dingen gaan bij een agent vaak mis. Omdat je ze nu kent, kun je ze in je prompt voorkomen en straks in het resultaat terugvinden.

### 3. Schrijf de uitvoeringsprompt

**Opdracht**

1. Maak `uitvoeringsPrompt.md` in de hoofdmap van de vault.
2. Plak het skelet hieronder en vul elk deel tussen vierkante haken in.
3. Noem in de criteria de drie valkuilen uit stap 2.
4. Vergelijk met het [uitgewerkte voorbeeld](referentie/voorbeeldUitvoeringsPrompt.md) en vul aan wat ontbreekt.
5. Leg de prompt vast: `git add uitvoeringsPrompt.md` en `git commit -m "Ch6: uitvoeringsprompt"`.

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

**Klaar als:** je prompt de bron, precies twee schrijfbare bestanden (`studiefichePresentatie.md` en `bord.md`), minstens één criterium per resultaat en de stopvoorwaarde noemt, en in een eigen commit staat.

**Wie doet wat?** Een grotere opdracht splits je in deelresultaten, elk met een eigen bestand en criterium. De uitvoerende agent schrijft alleen in de studiefiche en het bord. `To-do.md` leest hij alleen. In week 10 leest een **reviewer** alles maar schrijft niets, en **jij** beslist. Zo weet je achteraf wie wat mocht doen.

| Deelresultaat | Wie? | Bestand | Criterium |
| --- | --- | --- | --- |
| Studiefiche | Uitvoerende agent | `studiefichePresentatie.md` (nieuw) | Elke taak en deadline komt uit de les. |
| Bord bijwerken | Uitvoerende agent | `bord.md` | Elke taak staat hoogstens één keer in het bord. |
| Links voorstellen | Uitvoerende agent | Sectie in de studiefiche | Elke link bestaat en is relevant. |
| Review | Reviewer | Geen, alleen lezen | Elke bevinding heeft een vindplaats en een herstelvoorstel. |
| Beslissing | Jij | Alle bestanden | Elke correctie is aan de bron gekoppeld. |

Je commit de prompt vóór de agent start. Dan bevat de diff van het agentresultaat straks alleen wat de agent deed.

### 4. Laat de agent eerst plannen en dan uitvoeren

**Opdracht**

1. Start een nieuwe Codex-sessie voor `miniVaultOefening` in **leesmodus**, zoals in [Ch5](../Ch5/leerpad.md).
2. Plak de inhoud van `uitvoeringsPrompt.md` en vraag eerst het plan.
3. Controleer het plan: slaat de agent de dubbele taak over, neemt hij de dode link niet over, en blijft hij binnen de twee bestanden? Zo niet, zeg wat moet veranderen en vraag een nieuw plan.
4. Zet de sessie pas daarna in een modus die binnen de workspace mag schrijven.
5. Stuur in een tweede bericht: «Voer het plan uit. Wijzig alleen `bord.md` en `studiefichePresentatie.md`.»

**Oefenroute** (zonder agentaccount): vervang handeling 1 tot 5 door het overnemen van de studiefiche en het bord uit de [bijlage van het voorbeeldreviewverslag](referentie/voorbeeldReview.md#bijlage--beoordeeld-resultaat). Laat de fouten erin staan; die zoek je straks.

**Klaar als:** `studiefichePresentatie.md` bestaat en `bord.md` gewijzigd is.

Het plan is het goedkoopste controlepunt: je ziet een dubbel of een verzonnen link vóór er iets geschreven is. Weiger een vraag om ruimere rechten. Wijzigt de agent toch een ander bestand, verbeter het dan nog niet: dat is straks een bevinding.

### 5. Controleer het resultaat en leg het vast

**Opdracht**

1. Typ `git status --short`. Welke bestanden zijn gewijzigd of nieuw?
2. Typ `git diff -- bord.md` en lees de toegevoegde regels (met `+`).
3. Open `studiefichePresentatie.md` (nieuw, dus niet in de diff) en leg het naast de les.
4. Zoek in `bord.md` met **Ctrl+F** naar `Lees de feedback` en tel de treffers.
5. Noteer elke afwijking die je vindt in één regel, met bestand en kop. Verbeter nog niets.
6. Leg het resultaat vast zoals het is:

   ```bash
   git add -A
   git commit -m "Ch6: eerste agentresultaat"
   ```

**Klaar als:** je minstens één afwijking met vindplaats hebt genoteerd en `git log --oneline -n 1` «Ch6: eerste agentresultaat» toont.

| Wat controleer je? | Verwacht |
| --- | --- |
| Taken in de studiefiche | Drie, elk één keer |
| Deadlines | Twee letterlijk uit de les, één keer `deadline niet vermeld` |
| Definitieve presentatie | Geen datum, tijd of plaats |
| «Lees de feedback» in het bord | Eén keer |
| Links | Elk doel bestaat en hoort bij deze les |
| Gewijzigde bestanden | Alleen `studiefichePresentatie.md` en `bord.md` |

Waarom niets verbeteren? De reviewer krijgt volgende week dezelfde vaste diff. Zo zie je of hij vindt wat jij vond, en wat hij extra vindt.

## Week 10 — Laten reviewen en beslissen

### 6. Laat een reviewer onafhankelijk reviewen

**Opdracht**

1. Open `reviewPrompt.md` en vul de korte hash van «Ch6: eerste agentresultaat» in (zie `git log --oneline -n 2`).
2. Start een **nieuwe** Codex-sessie in leesmodus, los van de uitvoerende sessie. Biedt jouw sessie een subagent aan, dan mag je die gebruiken.
3. Plak de reviewprompt. Kan de reviewer zelf geen Git lezen, plak dan ook de uitvoer van `git show HEAD`.
4. Bewaar het antwoord als `reviewVerslag.md` in de vault.
5. Typ `git status --short` en controleer dat de reviewer niets wijzigde. Alleen `reviewPrompt.md` en `reviewVerslag.md` mogen gewijzigd of nieuw zijn.

**Oefenroute** (zonder agentaccount): vervang handeling 2 tot 4 door het overnemen van het [voorbeeldreviewverslag](referentie/voorbeeldReview.md) als `reviewVerslag.md`.

**Klaar als:** `reviewVerslag.md` per bevinding een vindplaats, bewijs uit de bron en een herstelvoorstel bevat.

**Onafhankelijk** betekent dat de reviewer niet meeschreef. Hij krijgt alleen de bron, de diff en jouw zes criteria. Een reviewer die zelf corrigeert, beoordeelt straks zijn eigen werk. Daarom leest hij alleen.

<details>
<summary>Hulp: de reviewer vindt niets</summary>

Controleer of je de diff of de commit echt hebt meegegeven en of de sessie de bestanden kan lezen. Vraag daarna per criterium een expliciet oordeel: «Geef voor criterium 1 tot 6 telkens in orde of een bevinding.»

</details>

### 7. Verifieer elke bevinding en beslis

**Opdracht**

1. Open voor elke bevinding de vindplaats in het genoemde bestand.
2. Zoek de bronzin in `lesnotitiesPresentatie.md`, `To-do.md` of de diff (`git show HEAD -- bord.md`).
3. Voeg onderaan `reviewVerslag.md` een beslissingstabel toe en vul per bevinding **toegepast** of **niet toegepast** in, met de bronzin als reden.
4. Voer de toegepaste correcties uit in de studiefiche en het bord. Een bestand dat de agent niet mocht wijzigen, zet je terug met `git restore --source=HEAD~1 -- <bestand>`.
5. Typ `git diff` en controleer dat elke wijziging bij een toegepaste bevinding hoort.
6. Leg vast: `git add -A` en `git commit -m "Ch6: review verwerken"`.

```markdown
## Beslissing

| Bevinding | Beslissing | Reden (bronzin) |
| --- | --- | --- |
| R1 | Toegepast | ... |
```

**Klaar als:** elke bevinding een beslissing met bronzin heeft, de correcties gecommit zijn en `git status --short` geen uitvoer geeft.

Een review is een voorstel, geen opdracht. Niet elke bevinding klopt, en een bevinding die overtuigend klinkt, is daarom nog niet terecht. Vergelijk je beslissingen achteraf met het [uitgewerkte voorbeeld](referentie/voorbeeldCorrectie.md). Jouw agent kan andere fouten gemaakt hebben, dus het is geen antwoordsleutel.

Je houdt twee prompts over die je opnieuw kunt gebruiken: `uitvoeringsPrompt.md` en `reviewPrompt.md`. Vervang de bron en de criteria, en ze werken voor elke volgende les.

### 8. Uitdaging: de reviewer die te zeker is

Een nieuwe les over labo 2. Een agent maakte er een studiefiche en een bord van, en een reviewer schreef een verslag met **vijf bevindingen**. **Twee daarvan zijn onterecht.** En de reviewer **miste één echte fout**. Vind ze in vijftien minuten.

**Opdracht**

1. Zet een timer op 15 minuten.
2. Kopieer de map [`uitdaging`](startbestanden/uitdaging/) naar de hoofdmap van `miniVaultOefening`.
3. Lees `uitdaging/lesnotitiesLabo.md`. Dat is de enige bron.
4. Open `uitdaging/reviewVerslagLabo.md` en vul de tabel **Beslissing** onderaan in: per bevinding terecht of onterecht, met de bronzin als reden.
5. Leg `uitdaging/studieficheLabo.md` regel per regel naast de bron, zoek de fout die de reviewer miste en zet ze in de laatste rij van de tabel.
6. Verbeter `studieficheLabo.md` en `bordLabo.md`: alleen de terechte bevindingen en de gemiste fout.
7. Leg vast: `git add uitdaging` en `git commit -m "Ch6: uitdaging"`.

**Klaar als:** je drie bevindingen toepaste, twee afwees met een bronzin, en de gemiste fout hebt verbeterd.

**Tip:** een herstelvoorstel dat logisch klinkt maar iets toevoegt wat niet in de bron staat, is onterecht. En de les is de enige bron, ook als een ouder bericht iets anders zegt.

<details>
<summary>Oplossing</summary>

| Bevinding | Oordeel | Waarom |
| --- | --- | --- |
| L1 · lokaal inhaalsessie | Terecht | De les zegt: «Het lokaal voor de inhaalsessie is nog niet bevestigd.» |
| L2 · link `labohandleiding.md` | Terecht | Het bestand bestaat niet in de vault. |
| L3 · USB-stick dubbel in het bord | Terecht | Dezelfde regel staat twee keer onder **Te doen**. |
| L4 · deadline voor de USB-stick | **Onterecht** | De les geeft bij die taak geen deadline. Schrijf `deadline niet vermeld`, geen afgeleide datum. |
| L5 · lokaal E1.07 | **Onterecht** | De les zegt E2.12. Het bericht van 7 december is achterhaald (zie de uitdaging van Ch2) en is bovendien geen bron voor deze opdracht. |

**Gemiste fout:** de studiefiche zegt dat het meetrapport uiterlijk om **17.00 uur** binnen moet. De les zegt **12.00 uur**.

Vergelijk met de [referentie](referentie/uitdaging/).

</details>

**Wil je meer?** Neem een echte, niet-gevoelige les van één van je eigen vakken. Pas de bron en de criteria in je `uitvoeringsPrompt.md` en `reviewPrompt.md` aan en doe dezelfde ronde. Hoeveel bevindingen van de reviewer houden stand?

In [Ch7](../Ch7/leerpad.md) gebruik je dezelfde controle voor je eigen vakken. In [Ch8](../Ch8/leerpad.md) leg je de afspraken uit je prompts vast in een bestand dat de agent zelf leest.

<details>
<summary>Hulp bij problemen</summary>

| Situatie | Wat doe je? |
| --- | --- |
| De agent wijzigt een bestand buiten de lijst. | Nog niet gecommit: `git restore <bestand>`. Al gecommit: `git restore --source=HEAD~1 -- <bestand>`. Herhaal de prompt met de toegelaten bestanden expliciet. |
| De agent voegt een dubbele taak toe. | Wijs de bestaande regel aan en vraag de nieuwe te verwijderen. Lees daarna het volledige bord. |
| De agent verzint een datum of lokaal. | Zoek de bewering in de bron. Ontbreekt ze, verwijder ze en laat het open punt open. |
| De reviewer geeft een onterechte bevinding. | Wijs de bronregel aan en noteer «niet toegepast» met reden. |
| Een voorgestelde link bestaat niet. | Zoek het doel met **Ctrl+P**. Verwijder de link. Maak geen lege notitie om de link te laten werken. |
| De diff wijst naar de verkeerde commit. | Bekijk `git log --oneline`. De baseline is «Ch6: startbestanden toevoegen». |
| Je verbeterde al vóór de review. | Geen probleem. Geef de reviewer de commit «Ch6: eerste agentresultaat» en noteer wat je zelf al aanpaste. |
| De map `voorbereiding` of `berichten` uit Ch2 ontbreekt. | Gebruik de [Ch2-referentie](../Ch2/referentie/). Voor de uitdaging volstaat de les zelf. |

</details>

## Verdieping · Van lokale agent naar pull request

Volg in het laatste uur van week 10 het [GitHub-leerpad](githubLeerpad.md). Een agent werkt op een eigen branch in een aparte oefenrepo, jij controleert de diff en geeft apart toestemming voor de push en de concept-pull-request. Daarna review je in duo's. Doe de voorbereiding uit dat leerpad vóór de les.

## Voor de docent

### Tijdsindeling

Gebruik de [Marp-slides](cursus/slides.md). Studenten doen elke stap meteen mee; wacht na stap 1, 3, 5 en 7.

| Verstreken tijd | Week 9 | Week 10 |
| --- | --- | --- |
| 0–30 min | Stap 1 · Startbestanden en checkpoint | Stap 6 · Reviewprompt invullen |
| 30–60 min | Stap 2 · Les lezen, valkuilen zoeken | Stap 6 · Review laten uitvoeren |
| 60–120 min | Stap 3 · Uitvoeringsprompt schrijven | Stap 7 · Bevindingen verifiëren en beslissen |
| 120–135 min | Pauze | Pauze |
| 135–190 min | Stap 4 · Plan controleren en uitvoeren | Stap 8 · Uitdaging en nabespreking |
| 190–240 min | Stap 5 · Resultaat controleren en vastleggen | Verdieping · GitHub-leerpad |

### Nabespreking van de uitdaging

Vraag wie L4 eerst had overgenomen. De voorgestelde deadline (begin van het labo) klinkt redelijk, maar staat niet in de les. Dat is precies het soort bevinding dat overtuigend klinkt. Vraag daarna wie de gemiste fout vond, en hoe: wie de studiefiche regel per regel naast de bron legde, vond ze; wie alleen het verslag las, niet.
