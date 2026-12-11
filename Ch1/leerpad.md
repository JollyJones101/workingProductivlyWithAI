# Ch1 — Doelgericht werken met AI

Je hebt een les gemist. Een medestudent stuurt je een rommelige notitie door: losse zinnen, een paar datums, een lokaal dat ergens tussen staat. Je plakt alles in een chat, typt «vat samen» en krijgt binnen vijf seconden een nette alinea. Handig, tot blijkt dat er een datum in staat die nergens in de notitie voorkomt.

In deze les bouw je één prompt die zo'n notitie omzet in drie bruikbare bestanden: wat je moet **onthouden**, wat je moet **doen** en wanneer je ergens moet **zijn**. Je leert de fout van de AI te vinden voor je erop vertrouwt. Op het einde test je je prompt op een nieuwe notitie en verwerk je die in een kwartier.

**Wat je aan het eind hebt:** een kleine vault in je **Life Organization Platform (LOP)** en een eigen prompt die je bij elke gemiste les opnieuw kunt gebruiken.

| Bestand | Wat vind je erin? |
| --- | --- |
| `lesnotities.md` | De rommelige bron die je doorgestuurd kreeg |
| `samenvatting.md` | Wat je over groepswerk moet onthouden |
| `To-do.md` | Wat je moet doen en welke deadlines daarbij horen |
| `agenda.md` | Waar en wanneer het feedbackoverleg plaatsvindt |
| `prompt.md` | Jouw herbruikbare prompt, klaar voor de volgende notitie |

Je kunt de stappen tijdens de les meedoen of zelfstandig doorlopen. Bij vier stappen staat een **controlepunt**: ga pas verder als je dat punt haalt. Voor de live les staat onderaan een [tijdsindeling](#tijdens-de-live-les).

## 1. Open je werkmap

Een **vault** is gewoon een map met notities die je in Obsidian opent. De notities zijn Markdown-bestanden: tekst met een paar tekens voor structuur. `#` met een spatie begint een titel, `- [ ]` met een spatie maakt een afvinktaak.

1. Kopieer de map [`miniVault`](startbestanden/miniVault/) naar een plek waar je mag schrijven, bijvoorbeeld je documentenmap. Zie je in GitHub alleen een opgemaakte weergave, open dan **Raw** en bewaar de tekst als `lesnotities.md` in een zelfgemaakte map `miniVault`. Bewaar ook [`oefenuitvoer.md`](startbestanden/oefenuitvoer.md), maar buiten `miniVault`.
2. Heb je Obsidian nog niet, [installeer het](https://obsidian.md/help/install) of gebruik een gewone teksteditor.
3. Kies in Obsidian **Open folder as vault**. Staat er al een vault open, klik linksonder op de vaultnaam en kies **Manage Vaults…**. Selecteer `miniVault` en klik op **Open**. Open links `lesnotities`.

**Controlepunt.** Je ziet de titel «Samenwerken aan een groepspresentatie». Is de zijbalk leeg, dan opende je waarschijnlijk de map erboven. Heet je bestand `lesnotities.md.txt`, hernoem het dan naar `lesnotities.md`.

## 2. Kies waar AI helpt

Lees de notitie één keer. Kies dan per taak: **zelf doen**, **AI laten helpen en controleren** of **eerst een bevestigde bron zoeken**.

| Taak | Jouw keuze? |
| --- | --- |
| Maak uit de notitie een samenvatting, takenlijst en agenda. | |
| Zoek het lokaal van het feedbackoverleg. | |
| Zoek het moment van de definitieve presentatie. | |

Klaar? Vergelijk: de eerste taak is werk voor AI, met controle achteraf. Het lokaal (B204) vind je sneller zelf met **Ctrl+F**. De presentatie staat nergens in de notitie, dus geen enkele AI kan dat voor je oplossen.

## 3. Probeer een vage opdracht

Gebruik een **door je opleiding toegelaten chatdienst** en deel alleen de fictieve tekst uit `lesnotities.md`. Zonder toegelaten dienst, account of verbinding lees je [antwoord A](startbestanden/oefenuitvoer.md#a--vage-vraag). Dan verstuur je niets.

Open een nieuw gesprek, typ deze opdracht, plak de notitie eronder en verstuur:

```text
Vat deze les samen.
```

Kun je met het antwoord je week plannen? Waarschijnlijk krijg je een nette alinea, maar geen takenlijst en geen agenda. De chat moest zelf raden voor wie het is en welke vorm je wil. Laat het antwoord openstaan.

## 4. Bouw een precieze opdracht

Een goede **prompt** zegt wat je wil, voor wie, op basis van welke bron, in welke vorm, en waaraan jij het resultaat achteraf controleert. Die laatste eigenschappen heten **acceptatiecriteria**: bijvoorbeeld «precies één afvinkitem per taak».

Voorspel eerst: hoeveel taken en hoeveel afspraken met een datum staan er in de notitie?

Open een nieuw gesprek. Kopieer de prompt hieronder, vervang de regel tussen vierkante haken door de volledige notitie en verstuur. Zonder chat lees je [antwoord B](startbestanden/oefenuitvoer.md#b--uitgewerkte-opdracht).

```text
Help een afwezige eerstejaars om uit de lesnotities te halen wat die
moet onthouden, doen en inplannen. Gebruik alleen de bron hieronder.

Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven.

samenvatting.md
- Schrijf een korte alinea en leg elke afspraak uit de bron in één zin uit.

To-do.md
- Geef precies één afvinkitem per expliciete taak uit de bron.
- Neem de deadline alleen over als die voor de taak vermeld staat.
  Schrijf anders 'deadline niet vermeld'.

agenda.md
- Gebruik een tabel met datum, tijd, afspraak en plaats.
- Neem alleen afspraken op waarvoor de bron een datum of tijd geeft.
- Vermeld onder de tabel welke gegevens ontbreken.

Voeg in elk blok [Lesnotities](lesnotities.md) toe. Vul ontbrekende
datums, uren of lokalen nooit zelf in.

BEGIN BRON
[Plak hier de volledige tekst van lesnotities.md.]
EINDE BRON
```

Leg het antwoord naast dat van stap 3. Klopte je voorspelling? Zoek één verschil en de regel uit de prompt die het verklaart. Zet de chat iets in een alinea dat een lijst moest zijn, vraag dan gewoon: «Herschrijf alleen `To-do.md` met één afvinkitem per taak.»

**Controlepunt.** Je hebt drie aparte blokken: `samenvatting.md`, `To-do.md` en `agenda.md`. Gaf je live chat dat niet, werk dan verder met antwoord B.

## 5. Vind de fout

Antwoord B ziet er verzorgd uit, maar er zit een fout in die je groep naar het verkeerde moment zou sturen. Ook een live antwoord kan zo'n fout bevatten.

Lees de [agenda uit antwoord B](startbestanden/oefenuitvoer.md#agendamd) en zoek de rij die de notitie **niet** bevestigt. Controleer per rij: staan die datum, dat uur en die plaats in de bron **bij deze afspraak**? Probeer het eerst zelf voor je verder leest.

<details>
<summary>Oplossing</summary>

De rij «Definitieve presentatie, vrijdag 11 december 2026, 16.00 uur, B204» is verzonnen. B204 staat wel in de notitie, maar alleen bij het feedbackoverleg. Over de presentatie zegt de notitie niets. Een echt lokaal bij een verkeerde afspraak is het soort fout dat je pas merkt als je voor een lege deur staat.

</details>

Verbeter nu je drie blokken (uit je live chat of uit B):

- **agenda.md:** alleen het feedbackoverleg op woensdag 9 december 2026, 14.00–14.30 uur, in B204. Schrijf onder de tabel: «Datum, tijd en plaats van de definitieve presentatie staan niet in de lesnotities.»
- **To-do.md:** drie taken. De derde («na het overleg de gekozen feedback verwerken») heeft geen deadline. «Na het overleg» is een volgorde, geen datum.
- **samenvatting.md:** rolverdeling, feedbackronde en versieafspraak komen alle drie terug.

**Controlepunt.** Je kunt in de notitie de zin aanwijzen die B204 aan het feedbackoverleg koppelt, en je agenda bevat alleen die ene afspraak.

## 6. Bewaar je bestanden en je prompt

1. Maak in Obsidian een nieuwe notitie met **Ctrl+N** (macOS: **Cmd+N**) en noem ze `samenvatting`. Plak het verbeterde blok. Kopieer alleen wat tussen de buitenste drie backticks staat. Doe hetzelfde voor `To-do` (met hoofdletter **T**) en `agenda`. In een teksteditor bewaar je de bestanden met `.md` naast `lesnotities.md`.
2. Schakel met **Ctrl+E** (macOS: **Cmd+E**) naar de leesweergave en klik op de link **Lesnotities** onderaan. Kom je terug bij de bron, dan werkt de link. Zie je een tabel en afvinkvakjes? Dan staat de Markdown goed.
3. Maak `prompt.md` en plak daarin je prompt uit stap 4, inclusief de aanpassingen die je in de chat nog moest vragen. Zo moet je die bijsturing de volgende keer niet opnieuw doen. Laat de regel `[Plak hier de volledige tekst van lesnotities.md.]` staan: dat is de plek voor de volgende notitie.

**Controlepunt.** Je map bevat `lesnotities.md`, `samenvatting.md`, `To-do.md`, `agenda.md` en `prompt.md`, en elke bronlink opent dezelfde ongewijzigde `lesnotities.md`. Loop je achter, kopieer dan de [referentievault](referentie/) en ga verder.

## 7. Twee keuzes voor je iets deelt of bewaart

**Waar gaat je tekst naartoe?** Volg de route `lokale notitie → geplakte tekst → chatdienst → antwoord → je vault`. Vanaf het versturen verwerkt de dienst je tekst op afstand. Zoek voor jouw dienst op wat die **bewaart** en of ze je tekst **hergebruikt** om modellen te verbeteren. Als voorbeeld: [ChatGPT-gegevensinstellingen](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) en [chat- en bestandsbewaring](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt). Zonder chat gebruik je de [fictieve beleidskaart](startbestanden/oefenuitvoer.md#fictieve-beleidskaart). Let op: «niet gebruikt voor training» zegt nog niets over hoelang de dienst je tekst bewaart.

Zet onderaan `prompt.md` één regel die je later helpt kiezen, bijvoorbeeld:

```markdown
Gebruik met: [dienst en modus]. Bewaring: [wat de bron zegt of «onbevestigd»]. Alleen niet-gevoelige notities plakken.
```

**In welk formaat bewaar je het?** Markdown is ideaal voor je vault: leesbaar als tekst en netjes in Obsidian. Voor een webpagina gebruik je HTML, voor een opgelegd sjabloon Word. Een extensie hernoemen verandert het formaat niet: `agenda.docx` noemen maakt er nog geen Word-bestand van.

## 8. Uitdaging: een nieuwe notitie in een kwartier

Nu blijkt of je prompt werkt. Je krijgt de notitie van een gemist labo met nieuwe afspraken en nieuwe valkuilen. Zet een timer op 15 minuten.

1. Maak in `miniVault` een map `labo` en kopieer daarin [`labo/lesnotities.md`](startbestanden/labo/lesnotities.md).
2. Plak die notitie in je prompt uit `prompt.md` en verstuur ze in een nieuw gesprek. Zonder chat lees je [antwoord C](startbestanden/oefenuitvoer.md#c--uitdaging).
3. Zoek de fouten. In antwoord C zitten er **twee**. Een live antwoord kan er ook hebben, of geen.
4. Bewaar de drie verbeterde bestanden in `labo/`. De bronlink `[Lesnotities](lesnotities.md)` werkt meteen, omdat de nieuwe notitie in dezelfde map staat.

Heb je zelf notities van een echte les die je mist of niet helemaal begreep? Gebruik dan die in plaats van het labo, zolang ze geen persoonlijke gegevens bevatten en je een toegelaten dienst gebruikt.

<details>
<summary>Oplossing voor het labo</summary>

- **To-do.md:** drie taken. Componenten bestellen uiterlijk maandag 14 december 2026 om 12.00 uur. Schakelschema inleveren op Toledo vóór het begin van labo 2. Twee vragen voor de gastspreker voorbereiden, zonder vermelde deadline.
- **agenda.md:** labo 2 op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in E1.07, en het gastcollege op donderdag 17 december 2026 om 13.30 uur. Het lokaal van het gastcollege wordt nog meegedeeld.
- **De fouten in C:** het gastcollege staat in E1.07, maar dat lokaal hoort bij het labo. De vragen voor de gastspreker kregen een deadline die de notitie niet geeft.

Vergelijk met de [referentie voor het labo](referentie/labo/).

</details>

**Controlepunt.** Je `labo`-map bevat drie bestanden die kloppen met de bron, en je hebt elke fout gevonden. Je prompt werkte op een notitie die je nog nooit gezien had.

In [Ch2](../Ch2/leerpad.md) open je dezelfde map in VS Code of Zed. Laat ze dus staan waar ze staat.

## Tijdens de live les

Volg dezelfde stappen en wacht bij elk controlepunt tot iedereen mee is. De [Marp-slides](cursus/slides.md) ondersteunen de uitleg.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–40 min | 1–2 · Werkmap openen en kiezen waar AI helpt |
| 40–110 min | 3–4 · Vage en precieze opdracht |
| 110–125 min | Pauze |
| 125–185 min | 5–6 · Fout vinden en bestanden bewaren |
| 185–210 min | 7 · Gegevens en formaat |
| 210–240 min | 8 · Uitdaging en nabespreking |
