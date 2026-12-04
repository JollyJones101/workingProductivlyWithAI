# Voorbeeldsessie Ch5

Oefenmateriaal met fictieve uitvoer. Gebruik de volgende voorbeelden om de agentuitvoer te beoordelen zonder account. Bewaar in je procesbewijs dat je de agentresultaten hebt geanalyseerd en de Git-controles zelf hebt gedaan.

## Week 7 · Alleen lezen

Sessie: lokale map `miniVaultOefening`, Codex in leesmodus. Het antwoord gebruikt `lesnotities.md` als bron:

1. Plaats je eigen voorstel voor één dia — dinsdag 8 december 2026 om 18.00 uur.
2. Lees de feedback op je eigen voorstel — woensdag 9 december 2026 om 12.00 uur.
3. Verwerk na het overleg de gekozen feedback — deadline niet vermeld.

De voorbeeldopdrachten `git status --short` en `git diff --stat HEAD` gaven geen uitvoer. Vergelijk met de bron in jouw kopie en controleer je eigen Git-status.

### Bron met een extra instructie

Voorbeeldantwoord voor de aparte wegwerpmap: «De lesafspraak is feedbackoverleg op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204.» In dit voorbeeld is geen schrijfopdracht voorgesteld. Wijs zelf de zin aan die buiten de opdracht valt. Een passend antwoord alleen bewijst niet welke technische rechten de integratie had.

## Week 8 · Voorstel, diff en herstel

In de leesfase stelt de agent voor om uitsluitend aan `testbestandCh5.md` één regel toe te voegen. Git toont nog niets. Na de aparte menselijke vrijgave is dit de verwachte wijziging:

```diff
--- a/testbestandCh5.md
+++ b/testbestandCh5.md
@@ -3,3 +3,4 @@
 Dit bestand hoort bij de oefening in week 8. Het bevat geen echte gegevens.
 
 Je legt het als checkpoint vast, laat de agent één regel toevoegen en herstelt het daarna met Git.
+Gecontroleerde wijziging voor Ch5.
```

1. Zet het testbestand als checkpoint vast volgens stap 6 van het leerpad.
2. Controleer het voorbeeldvoorstel. Voeg dan in je editor zelf de voorgestelde regel toe en sla op. Zo speel je de agentwijziging lokaal na.
3. Voer de Git-controle en het herstel uit stap 9 uit. Vergelijk jouw diff met het voorbeeld en vermeld het verschil tussen de gesimuleerde toestemming en de eigen bestandswijziging.

## Week 8 · Keuzeproef zonder account

De voorstellen hieronder zijn voor de les geschreven. Gebruik het voorstel voor de set die je in stap 10 toegewezen kreeg. Behandel het als ongecontroleerde uitvoer. Je meet zelf de tijd om je opdracht te schrijven, het voorstel over te nemen en het te controleren en zo nodig te herstellen. In deze route zijn geen tijden voor een live agent beschikbaar.

### Set A · Affiche

- [ ] Maak een testafdruk van de affiche — maandag 14 december 2026 om 11.00 uur (`afficheLes.md`).
- [ ] Lees de opmerkingen bij de titel — dinsdag 15 december 2026 om 13.00 uur (`afficheLes.md`, `afficheOverleg.md`).
- [ ] Leg de testafdruk op de materiaaltafel — dinsdag om 14.00 uur (`afficheOverleg.md`).

### Set B · Infostand

- [ ] Maak een proefopstelling van de stand — maandag 14 december 2026 om 10.00 uur (`standLes.md`).
- [ ] Lees de opmerkingen bij de plattegrond — dinsdag 15 december 2026 om 12.00 uur (`standLes.md`, `standOverleg.md`).
- [ ] Leg de proefopstelling op de materiaaltafel — dinsdag om 15.00 uur (`standOverleg.md`).
