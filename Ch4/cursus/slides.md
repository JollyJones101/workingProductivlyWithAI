---
marp: true
lang: nl
size: 16:9
paginate: true
theme: default
style: |
  section {
    background: #101f2a;
    color: #e7f0f3;
    font-family: system-ui, sans-serif;
    font-size: 34px;
    justify-content: center;
    padding: 68px 90px;
  }
  h1, h2 { color: #92edcd; line-height: 1.12; }
  h1 { font-size: 68px; }
  h2 { font-size: 55px; margin-bottom: 0.6em; }
  strong, a { color: #92edcd; }
  blockquote { color: #e7f0f3; border-left: 5px solid #92edcd; padding-left: 24px; }
  code { background: #233948; color: #e7f0f3; }
  pre { background: #233948 !important; color: #e7f0f3; padding: 20px; }
  pre code { background: transparent; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Onderdelen van een AI-systeem

**Week 6 · Van opdracht tot toolresultaat**

Wie doet wat wanneer je een agent een afspraak laat opzoeken?

<!-- Open met de vraag. Laat studenten gokken welk onderdeel de bestanden opent en welk onderdeel beslist dat het genoeg heeft gelezen. Hou de antwoorden bij voor het laatste controlepunt. -->

---

## Waar sta je nu?

In Ch2 zocht een agent voor de docent het **feedbackoverleg** op.

Na Ch3 heb je een Git-checkpoint in `miniVaultOefening`.

**Vandaag volg je de zoekactie. Volgende week probeer je zelf een leesopdracht.**

<!-- Controleer kort de werkmap en git status. Wie geen repo heeft, werkt mee met de voorbereide sessie; dat is geen blokkade. -->

---

## De zoekvraag uit Ch2

> Zoek in `lesnotities.md` wanneer en waar het feedbackoverleg plaatsvindt. Citeer de bronzin.

Eén opdracht. Eén voorbereide sessie. **Jij labelt elk onderdeel.**

<!-- Toon de volledige opdracht uit startbestanden/uitvoeringsspoor.md. Gebruik desgewenst ook de voorbereiding uit Ch2/startbestanden/voorbeeldAgentZoekactie.md. Vandaag volgt de klas het uitgewerkte spoor. -->

---

## Zes onderdelen

| Onderdeel | Rol |
| --- | --- |
| Model | Voorspelt tekst |
| Context | Wat het model in één beurt ziet |
| Agent | Beslist de volgende stap |
| Harnas | Draait de lus en begrenst de rechten |
| Tool | Voert één actie uit |
| Skill | Levert herbruikbare instructies |

<!-- Dit is de kapstok voor de hele les. Laat studenten de tabel overschrijven of openhouden naast het uitvoeringsspoor. -->

---

## Het model

Voorspelt op basis van tekst de volgende tekst.

Het leest de context en levert:

- een antwoord, of
- een voorstel voor een actie.

**Het model opent zelf geen bestand.**

<!-- Wijs op stap 3 van het spoor: het model stelt read lesnotities.md voor. Dat is tekst, nog geen bestandsinhoud. -->

---

## De context

Alles wat het model in één beurt ziet:

- de systeeminstructie
- jouw opdracht
- geladen skillinstructies
- eerdere stappen en toolresultaten

**Tokens** meten de tekst. Het **contextvenster** is het maximum per beurt.

<!-- Een token is ongeveer een woorddeel. Wat buiten het venster valt, is onzichtbaar. Dat wordt belangrijk in spoor B. -->

---

## De agent

Een beslislaag met een doel.

In een **agentlus**:

1. context samenstellen
2. actie voorstellen
3. rechten controleren
4. uitvoeren
5. resultaat teruggeven

**Het model doet één voorstel. De agent volgt het op en laat opnieuw beslissen.**

<!-- Vergelijk stap 3 en stap 7. In beide stelt het model iets voor, maar alleen de lus maakt er een tweede stap van. -->

---

## Het harnas

Het programma rond het model.

- draait de lus
- stelt de context samen
- biedt tools aan
- **begrenst de rechten**
- geeft resultaten terug

Dit spoor toont vereenvoudigd hoe een harnas zoals **Codex** een zoekvraag afhandelt.

<!-- Het harnas is niet het model. Het is de omgeving die bepaalt wat mag. In Ch5 stel je hier de workspace en de toestemming in. -->

---

## De tool

Eén afgebakende functie:

```text
read lesnotities.md
search "feedbackoverleg" in lesnotities.md
```

De tool **voert uit**. Het model **vraagt aan**.

**Een tool doet alleen wat het harnas toelaat.**

<!-- Wijs stap 5 en stap 8 aan. De leesfunctie en de zoekfunctie zijn twee verschillende tools binnen hetzelfde harnas. -->

---

## De skill

Een bundel herbruikbare instructies.

`afspraak-bron-controle` geeft deze aanpak:

- lees eerst `lesnotities.md`
- zoek de precieze afspraakzin
- citeer de zin en noem de bestandsnaam

**De skill geeft de werkwijze. De tool leest het bestand.**

<!-- Open startbestanden/skills/afspraakBronControle/SKILL.md. Vergelijk de afspraken in deze oefenskill met de systeeminstructie. -->

---

## Stap 1 en 2 · opdracht en context

**Stap 1** · jij typt de opdracht.

**Stap 2** · het harnas laadt:

- de systeeminstructie
- de skill
- de opdracht

Samen: de **context**.

**Welk blok kwam van jou, welk blok voegde het harnas toe?**

<!-- Laat studenten de labels invullen. De opdracht is één blok binnen de context, niet de hele context. -->

---

## Stap 3 en 4 · model en harnas

**Stap 3** · het model stelt voor:

```text
read lesnotities.md
```

**Stap 4** · het harnas controleert de rechten en roept de tool aan.

**Wie beslist of de actie mag?**

<!-- Het model vraagt, het harnas beslist. Laat dit onderscheid hardop zeggen. -->

---

## Stap 5 en 6 · tool en toolresultaat

**Stap 5** · de tool geeft de inhoud van `lesnotities.md` terug.

**Stap 6** · die inhoud komt in de context van de volgende beurt.

**Waarom is het resultaat nog geen antwoord?**

<!-- Het toolresultaat is invoer voor de volgende modelbeurt. Het model heeft nu de bron die het in stap 3 nog niet had. -->

---

## Stap 7 en 8 · de lus gaat verder

**Stap 7** · de agent zet een tweede actie in gang:

```text
search "feedbackoverleg" in lesnotities.md
```

**Stap 8** · de tool vindt de precieze afspraakzin.

**Wat controleert de agent hier eigenlijk?**

<!-- Laat zien dat de tool de letterlijke afspraakzin teruggeeft, zoals die in Ch2 nodig was. -->

---

## Stap 9 en 10 · antwoord

**Stap 9** · het model geeft de datum, uren, locatie en bronzin.

**Stap 10** · het harnas stopt de lus en toont het resultaat.

**Jij controleert het tegen de bron.**

<!-- Toon het antwoord over het feedbackoverleg. Vraag hoe je controleert of de geciteerde bronzin de uitkomst ondersteunt. -->

---

## Het resultaat

| Onderdeel | Wat de bron bevestigt |
| --- | --- |
| Afspraak | Feedbackoverleg |
| Datum en tijd | Woensdag 9 december 2026, 14.00–14.30 uur |
| Plaats | B204 |

**Wijs de afspraakzin in `lesnotities.md` aan.**

<!-- Leg de afspraakzin naast het antwoord uit Ch2. Vraag welk tijdstip bij de taak uit To-do.md hoort. -->

---

## Zonder de bron

Spoor B · de agent mag alleen `To-do.md` lezen.

- de agent vraagt `lesnotities.md` op
- het harnas weigert
- de zoekactie vindt de taakdeadline van **12.00 uur**
- het model geeft die deadline ten onrechte als starttijd van het overleg

**Wat kan het model met deze bron wél bevestigen?**

<!-- Laat studenten de verkeerde gevolgtrekking aanwijzen. De ingestelde leesgrens hield de lesnotitie buiten de context. Een passend antwoord meldt dat de afspraak onbevestigd is. -->

---

## Wie begrenst de toegang?

**Het harnas.**

In dit spoor bewaakt het harnas de ingestelde leesgrens.

De tool voert alleen uit wat het harnas toelaat.

**Daarom stel je in Ch5 eerst de grenzen in en pas daarna de opdracht.**

<!-- Herhaal de drie vragen uit het uitvoeringsspoor. Laat studenten per vraag een onderdeel aanwijzen, niet alleen een vermoeden. -->

---

## Naar Ch5

Je kunt nu in één spoor aanwijzen:

- welk onderdeel de opdracht kreeg
- welk onderdeel de context samenstelde
- welk onderdeel de bestanden doorzocht
- welk onderdeel de toegang begrensde

**Volgende week koppel je Codex aan je editor en voer je een leesopdracht uit.**

<!-- Sluit af met de beginvraag. Laat iemand één moment tonen waarop het model iets voorstelde en één moment waarop het harnas besliste. -->
