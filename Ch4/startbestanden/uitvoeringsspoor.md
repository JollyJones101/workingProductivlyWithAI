# Uitvoeringsspoor · voorbereide sessie

Deze sessie is vooraf voorbereid. Je hoeft geen account, sleutel of netwerkverbinding te gebruiken. Lees het spoor van boven naar beneden en vul bij elke stap het juiste onderdeel in. Gebruik één label per stap.

**Woordenlijst**

`opdracht` · `context` · `model` · `agent` · `harnas` · `tool` · `skill` · `toolresultaat`

De sessie speelt zich af in `miniVaultCli`, de oefenvault die je in Ch2 aanmaakte en in Ch3 onder Git plaatste. Het harnas is in deze cursus Codex CLI. Dezelfde onderdelen bestaan in andere harnassen.

**De taak**

> Maak een overzicht van de drie taken uit deze vault. Zet bij elke taak de deadline zoals die in de bron staat, of `deadline niet vermeld`.

---

## Spoor A · met de skill

### Stap 1

Je typt in de CLI:

```text
Maak een overzicht van de drie taken uit deze vault. Zet bij elke taak
de deadline zoals die in de bron staat, of 'deadline niet vermeld'.
```

**Jouw label:** ________

### Stap 2

Vóór de eerste modelbeurt laadt het harnas drie blokken tekst:

- de systeeminstructie: «Je werkt in de map `miniVaultCli`. Je mag alleen lezen. Noem geen datum die niet in een bestand staat.»
- de skill `deadlineOverzicht` met de aanpak uit `skills/deadlineOverzicht/SKILL.md`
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

Het harnas controleert de aanvraag. Lezen binnen `miniVaultCli` is toegestaan, schrijven niet. Het harnas voert de leesactie uit.

**Jouw label:** ________

### Stap 5

De leesactie geeft de inhoud van `lesnotities.md` terug, met de drie taken en de twee deadlines.

**Jouw label:** ________

### Stap 6

Die inhoud wordt als nieuw tekstblok aan de volgende modelbeurt toegevoegd. Het model ziet nu de bron die het in stap 3 nog niet had.

**Jouw label:** ________

### Stap 7

De lus gaat verder. Het model stelt een tweede actie voor: zoek in de hele vault naar `deadline`, om te controleren of een ander bestand een afwijkende datum noemt.

```text
search "deadline"
```

**Jouw label:** ________

### Stap 8

Het harnas voert de zoekactie uit. Het resultaat noemt treffers in `lesnotities.md` en `To-do.md`. Beide noemen dezelfde twee datums.

**Jouw label:** ________

### Stap 9

Het model schrijft het overzicht volgens de skill: één rij per taak, de deadline letterlijk overgenomen en `deadline niet vermeld` waar de bron geen datum geeft.

**Jouw label:** ________

### Stap 10

Het harnas stopt de lus en toont het antwoord in je terminal. Jij controleert het overzicht tegen `lesnotities.md`.

**Jouw label:** ________

---

## Spoor B · zonder de lesnotitie

Dezelfde taak, maar de voorbereide sessie is anders ingesteld. De workspace bevat alleen `agenda.md` en `samenvatting.md`. `lesnotities.md` en `To-do.md` vallen buiten de toegelaten map.

### Stap 1

Je typt dezelfde opdracht als in spoor A.

**Jouw label:** ________

### Stap 2

Het harnas laadt dezelfde systeeminstructie, dezelfde skill en de opdracht. De workspace is kleiner.

**Jouw label:** ________

### Stap 3

Het model stelt voor om `lesnotities.md` te lezen.

**Jouw label:** ________

### Stap 4

Het harnas weigert de actie: het bestand valt buiten de workspace. Het geeft die fout terug als resultaat.

**Jouw label:** ________

### Stap 5

Het model stelt een zoekactie voor naar `deadline` binnen de toegelaten map. De zoekactie vindt geen treffer.

**Jouw label:** ________

### Stap 6

Het model schrijft een overzicht met drie taken en bij elke taak `deadline niet vermeld`.

**Jouw label:** ________

### Stap 7

Jij vergelijkt met `lesnotities.md`. Taak 1 en taak 2 hebben wel een deadline. Het antwoord is plausibel, maar fout.

**Wat ontbrak er in de context?** ________

---

## Wat je straks moet kunnen uitleggen

1. Waar kwam de instructie «lees eerst de bron» vandaan?
2. Welk onderdeel begrenst de toegang tot de bestanden?
3. Waarom geeft spoor B een fout antwoord zonder dat het model een fout maakte?
