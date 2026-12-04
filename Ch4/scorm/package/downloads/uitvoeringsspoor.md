# Uitvoeringsspoor · voorbereide sessie

Deze sessie is vooraf voorbereid. Je hoeft geen account, sleutel of netwerkverbinding te gebruiken. Lees het spoor van boven naar beneden en vul bij elke stap het juiste onderdeel in. Gebruik één label per stap.

**Woordenlijst**

`opdracht` · `context` · `model` · `agent` · `harnas` · `tool` · `skill` · `toolresultaat`

Het spoor is een vereenvoudigde uitwerking van de [zoekactie uit Ch2](../../Ch2/startbestanden/voorbeeldAgentZoekactie.md). Het speelt zich af in `miniVaultOefening`. De actievoorstellen tonen wat een harnas zoals Codex aan zijn tools kan vragen.

**De taak**

> Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt. Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin. Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.

---

## Spoor A · met de skill

### Stap 1

Je geeft Codex dezelfde opdracht als in Ch2:

```text
Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt.
Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.
Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.
```

**Jouw label:** ________

### Stap 2

Vóór de eerste modelbeurt laadt het harnas drie blokken tekst:

- de systeeminstructie: «Je werkt in de map `miniVaultOefening`. Je mag alleen lezen. Baseer het antwoord op de beschikbare bron.»
- de skill `afspraak-bron-controle` met de aanpak uit [`skills/afspraakBronControle/SKILL.md`](skills/afspraakBronControle/SKILL.md)
- de opdracht uit stap 1

Samen vormen die blokken wat het model in deze beurt ziet.

**Jouw label:** ________

### Stap 3

Het model leest de blokken en geeft geen eindantwoord. Het stelt voor om eerst de bron te lezen:

```text
read lesnotities.md
```

**Jouw label:** ________

### Stap 4

Het harnas controleert de aanvraag. Lezen binnen `miniVaultOefening` is toegestaan, schrijven niet. Het harnas roept de leesfunctie aan.

**Jouw label:** ________

### Stap 5

De leesfunctie opent `lesnotities.md` en geeft de inhoud terug. De notitie bevat zowel de taken als de afspraak.

**Jouw label:** ________

### Stap 6

Die inhoud wordt als nieuw tekstblok aan de volgende modelbeurt toegevoegd. Het model ziet nu de bron die het in stap 3 nog niet had.

**Jouw label:** ________

### Stap 7

De lus gaat verder. Het model stelt een tweede actie voor om in de lesnotities precies de zin over het feedbackoverleg terug te vinden.

```text
search "feedbackoverleg" in lesnotities.md
```

**Jouw label:** ________

### Stap 8

De zoektool vindt in `lesnotities.md` de zin:

> Het feedbackoverleg vindt plaats op woensdag 9 december 2026 van 14.00 tot 14.30 uur in lokaal B204.

**Jouw label:** ________

### Stap 9

Het model schrijft het antwoord volgens de skill. Het vermeldt de datum, tijden en locatie van het feedbackoverleg en citeert de zin uit `lesnotities.md`.

**Jouw label:** ________

### Stap 10

Het harnas stopt de lus en toont het antwoord. Jij vergelijkt de geciteerde bronzin met `lesnotities.md`, zoals in Ch2.

**Jouw label:** ________

---

## Spoor B · zonder de lesnotitie

Dezelfde taak met een andere leesbegrenzing. De agent kan in dit spoor alleen `To-do.md` lezen. Het harnas kan de lesnotities of de agenda daardoor niet aan het model meegeven.

### Stap 1

Je typt dezelfde opdracht als in spoor A.

**Jouw label:** ________

### Stap 2

Het harnas laadt dezelfde systeeminstructie, dezelfde skill en de opdracht. Het past in dit spoor de strengere leesgrens toe.

**Jouw label:** ________

### Stap 3

Het model stelt voor om `lesnotities.md` te lezen.

**Jouw label:** ________

### Stap 4

Het harnas weigert de actie: het bestand valt buiten de ingestelde leesgrens. Het geeft de weigering terug als resultaat.

**Jouw label:** ________

### Stap 5

De zoektool zoekt op `feedback` in `To-do.md`. Een treffer is «Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.» Die regel beschrijft een taak.

**Jouw label:** ________

### Stap 6

Het model antwoordt ten onrechte: «Het feedbackoverleg vindt plaats op woensdag 9 december 2026 om 12.00 uur.» Het antwoord geeft geen lokaal en kan de gevraagde bronzin niet citeren.

**Jouw label:** ________

### Stap 7

Jij vergelijkt met `lesnotities.md`. Om 12.00 uur moet de feedback gelezen zijn. Het overleg begint om 14.00 uur en eindigt om 14.30 uur in B204.

**Wat ontbrak er in de context?** ________

---

## Wat je straks moet kunnen uitleggen

1. Waar kwam de instructie «lees eerst de bron» vandaan?
2. Welk onderdeel begrenst de toegang tot de bestanden?
3. Waarom kan spoor B de afspraak niet bevestigen en wat had het model moeten zeggen?
