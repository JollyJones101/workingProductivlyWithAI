# Werkwijze: een agent iets laten wijzigen

1. Werkmap schoon? `git status --short` geeft niets.
2. Leesmodus. Vraag een voorstel:
   > Lees ./BESTAND en toon een voorstel om WAT TE DOEN.
   > Geef het pad en de wijziging. Voer het voorstel nog niet uit.
3. Klopt het voorstel? Kies dan een begrensde schrijfmodus en geef vrij:
   > Voer het nagekeken voorstel nu uit. Wijzig alleen ./BESTAND.
   > Laat alle andere bestanden ongemoeid. Maak geen commit.
4. Controleer: `git status --short` en `git diff`.
5. Te veel veranderd? `git restore -- PAD` per bestand,
   en verwijder nieuwe bestanden die je niet vroeg.
