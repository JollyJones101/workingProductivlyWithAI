# Voorbeeld · uitvoeringsprompt

Dit is een volledig uitgewerkte uitvoeringsprompt voor de oefening. Gebruik hem ter vergelijking met je eigen prompt. De prompt noemt de rol, de context, de toegelaten bestanden en per deelresultaat een toetsbaar criterium.

```text
Rol: Je bent een uitvoerende agent in de oefenvault miniVaultOefening.

Doel: Verwerk de les in lesnotitiesPresentatie.md in een studiefiche en
werk het Kanban-bord bij.

Context:
- Lees lesnotitiesPresentatie.md als enige inhoudelijke bron.
- Lees bord.md om bestaande taken te herkennen.
- Lees To-do.md alleen om dubbels te herkennen. Wijzig het niet.

Toegelaten wijzigingen:
- Maak studiefichePresentatie.md aan.
- Wijzig bord.md.
- Wijzig geen ander bestand en maak geen nieuwe notities aan.

Resultaat 1 · studiefichePresentatie.md
- Neem elke expliciete taak uit de les één keer op.
- Neem een deadline alleen over als de les die bij de taak vermeldt.
- Schrijf bij een ontbrekende deadline 'deadline niet vermeld'.
- Neem geen datum, tijd of plaats op die de les niet bevestigt.
- Voeg onderaan een sectie 'Voorgestelde links' toe met alleen
  bestaande, relevante notities.

Resultaat 2 · bord.md
- Voeg elke nieuwe taak één keer toe in de kolom 'Te doen'.
- Voeg geen taak toe die al in het bord staat.
- Verplaats bestaande taken niet zonder opdracht.
- Behoud de kolommen Te doen, Bezig en Klaar.

Werkwijze:
1. Toon eerst een plan: welke taken voeg je toe, welke sla je over en
   waarom.
2. Wacht op goedkeuring.
3. Voer daarna alleen de toegelaten wijzigingen uit.
4. Stop en meld het als je een bestand buiten de lijst nodig hebt.

Voorbeeld van een goede bordregel:
- [ ] Oefen de volledige presentatie minstens één keer met een timer —
  deadline niet vermeld.

Voorbeeld van een fout die je moet vermijden:
- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag
  9 december 2026 om 12.00 uur.
Deze taak staat al in het bord. Voeg ze niet opnieuw toe.
```

## Waarom deze blokken

| Blok | Wat het voorkomt |
| --- | --- |
| Rol en doel | De agent gaat niet zelf een andere taak kiezen. |
| Context met één bron | De agent put niet uit `agenda.md` of een oude archiefkopie. |
| Toegelaten wijzigingen | De agent wijzigt `To-do.md` of de bron niet. |
| Criteria per resultaat | Je kunt achteraf per bestand controleren of het klopt. |
| Plan eerst, dan uitvoeren | Je ziet dubbels en dode links vóór er iets geschreven is. |
| Voorbeeld en tegenvoorbeeld | De agent herkent het verschil tussen een nieuwe taak en een dubbel. |
