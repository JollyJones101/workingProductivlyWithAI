# Uitdaging A · 5 V-voeding voor 500 mA

Referentie-uitwerking. Jouw waarden mogen afwijken, zolang elke keuze aan een eis of berekening hangt.

| Blok | Keuze | Onderbouwing |
| --- | --- | --- |
| Transformator | 230/9 V, minstens 10 VA | 9 V RMS · √2 ≈ 12,7 V piek. Genoeg marge boven 7 V na brug en rimpel. |
| Bruggelijkrichter | 4 × 1N4001 of een brug van 1 A | In een brug geleiden altijd **twee** diodes: 12,7 − 2 · 0,7 ≈ 11,3 V piek. |
| Afvlakcondensator | 2200 µF, minstens 25 V | ΔV ≈ I / (2 · f · C) = 0,5 / (2 · 50 · 0,0022) ≈ 2,3 V. Laagste spanning ≈ 9,0 V. |
| Regelaar | 7805 met koelprofiel | Dropout ≈ 2 V, dus de ingang moet altijd boven 7 V blijven. Dissipatie ≈ (10,2 V − 5 V) · 0,5 A ≈ 2,6 W. |
| C1, C2 | 0,33 µF aan de ingang, 0,1 µF aan de uitgang | Waarden uit een typisch datablad van de 7805. Controleer ze in het datablad dat je cursus gebruikt. |

## De fouten in antwoord F

1. **«Na de bruggelijkrichter verlies je één diodespanning.»** In een brug staan per halve periode twee diodes in serie. Je verliest ≈ 1,4 V en houdt ≈ 11,3 V over.
2. **«Een 7805 heeft maar ongeveer 0,5 V marge nodig.»** Dat geldt voor een low-dropout-regelaar, niet voor de 7805. Die heeft ≈ 2 V nodig: minstens 7 V aan de ingang.

## Examenvraag uit antwoord F

Bij 1 A verdubbelt de rimpel tot ≈ 4,5 V. De laagste spanning wordt ≈ 11,3 − 4,5 ≈ 6,8 V, en dat is onder de 7 V die de 7805 nodig heeft. De uitgang zakt dan bij elk dal. Je hebt een grotere condensator nodig (bijvoorbeeld 4700 µF), een transformator van minstens 15 VA, en een groter koelprofiel: de dissipatie stijgt tot ruim 4 W.
