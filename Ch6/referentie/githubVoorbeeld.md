# Referentie · Branch en pull request

Open deze referentie buiten de te kopiëren oefenrepo. Het voorbeeld gebruikt fictieve gegevens en een voorbeeldissuenummer.

## Voorbeeldissue

**Titel** · Actualiseer afspraak voor demo-oefening

**Beschrijving** · Het bevestigde besluit staat in `projectBesluit.md`. Actualiseer de rij **Demo-oefening** in `openPunten.md` met de bevestigde datum, tijd en het lokaal. Noteer de bestandsnaam van de bron in de bronkolom. Laat de rij over de volgorde van de demo staan. Alleen `openPunten.md` mag wijzigen.

## Eerste voorgestelde diff

```diff
-| Demo-oefening | Voorstel: 14.00 uur in B204. | Eerste planning |
+| Demo-oefening | Bevestigd: donderdag 10 december 2026 om 15.30 uur in B210. | projectBesluit.md |
```

De datum, tijd en plaats komen overeen met het bevestigde besluit. De diff laat zien dat de oudere afspraak plaatsmaakt voor de bevestigde versie. Controleer de rest van het bestand ook lokaal vóór je staget.

## Review en verwachte correctie

Vraag per criterium of het voldoet en welk bewijs dat ondersteunt.

- Alleen `openPunten.md` is gewijzigd.
- De bevestigde datum, tijd en het lokaal komen overeen met het projectbesluit.
- De rij over de volgorde van de demo blijft staan.
- De bronbranch bevat het voorstel en de basisbranch is `main`.

**Voorbeeldopmerking bij de gewijzigde regel** · De afspraak klopt. Maak de bronverwijzing aanklikbaar met een relatief pad naar het besluit.

```diff
-| Demo-oefening | Bevestigd: donderdag 10 december 2026 om 15.30 uur in B210. | projectBesluit.md |
+| Demo-oefening | Bevestigd: donderdag 10 december 2026 om 15.30 uur in B210. | [Projectbesluit](projectBesluit.md) |
```

Open na de tweede correctie de link vanuit de Markdown-preview. Lokaal controleer je met `git log --oneline main..HEAD` dat de branch twee commits bevat en met `git diff main...HEAD` dat de totaalwijziging één tabelrij raakt.

## Voorbeeld-pull-request

| Veld | Voorbeeld |
| --- | --- |
| Titel | Actualiseer afspraak voor demo-oefening |
| Startstatus | Draft |
| Bronbranch | `agent/open-punten` |
| Basisbranch | `main` |
| Beschrijving | Refs #1. Werkt de demo-afspraak in `openPunten.md` bij. Datum, tijd en lokaal zijn gecontroleerd tegen `projectBesluit.md`. |
| Commits na de review | Actualiseer afspraak voor demo-oefening · Maak bronverwijzing aanklikbaar |
| Beslissing | Klaar voor menselijke goedkeuring. De afspraak is bevestigd, de bronlink opent het besluit en de diff wijzigt alleen de bedoelde tabelrij. |

Met een lokale oefening blijft dit PR-scherm een voorbeeld. Je lokale diff en commits blijven wel je eigen controlebewijs.
