# Uitvoeringsspoor · ingevuld

Controleversie van [`startbestanden/uitvoeringsspoor.md`](../startbestanden/uitvoeringsspoor.md). Vergelijk je eigen labels hiermee pas nadat je ze zelf hebt ingevuld.

## Spoor A · met de skill

| Stap | Label | Waarom |
| --- | --- | --- |
| 1 | **opdracht** | Jij levert de tekst die het doel van de sessie bepaalt. De opdracht is meteen ook een deel van de context. |
| 2 | **context** | Het harnas stelt de blokken samen die het model in deze beurt ziet: systeeminstructie, skill en opdracht. |
| 3 | **model** | Het model leest de context en stelt een volgende actie voor. Het opent zelf geen bestand. |
| 4 | **harnas** | Het harnas controleert de rechten en voert de gevraagde actie uit. Hier begrenst het de toegang tot lezen. |
| 5 | **tool** | De leesfunctie voert de actie uit en levert de bestandsinhoud. |
| 6 | **toolresultaat** | De inhoud komt als nieuw tekstblok in de context van de volgende modelbeurt. |
| 7 | **agent** | De agentlus beslist dat er nog een controle nodig is en zet een tweede actie in gang. |
| 8 | **tool** | De zoekfunctie voert de tweede actie uit. Het harnas bepaalde de toegelaten map. |
| 9 | **model** | Het model schrijft het antwoord, gestuurd door de skillinstructies in de context. |
| 10 | **harnas** | Het harnas beëindigt de lus en toont het resultaat. Jij controleert het tegen de bron. |

De **skill** uit stap 2 is geen aparte stap in de lus. Ze is een tekstblok dat het harnas in de context laadt. Daardoor leest het model eerst de bron en gebruikt het één rij per taak. Zonder de skill zou het model ook kunnen antwoorden zonder `lesnotities.md` te openen.

## Spoor B · zonder de lesnotitie

| Stap | Label | Waarom |
| --- | --- | --- |
| 1 | **opdracht** | Dezelfde opdracht, dus hetzelfde doel. |
| 2 | **context** | Dezelfde systeeminstructie en skill, maar de workspace is kleiner. |
| 3 | **model** | Het model vraagt de juiste bron op. Aan de opdracht mankeert niets. |
| 4 | **harnas** | Het harnas weigert de actie omdat het bestand buiten de workspace valt. De begrenzing zit hier, niet bij het model. |
| 5 | **tool** | De zoekactie werkt, maar vindt binnen de toegelaten map geen deadline. |
| 6 | **model** | Het model vult de leemte op met `deadline niet vermeld`. Dat is plausibel, maar fout voor taak 1 en taak 2. |
| 7 | **context** | Wat ontbrak: de inhoud van `lesnotities.md`. Zonder die bron kan het model de deadlines niet kennen. |

**Belangrijkste les.** Het model maakt in spoor B geen technische fout. Het krijgt een onvolledige context en vult die aan met waarschijnlijke tekst. Een agent kan dus correct werken en toch een fout antwoord geven. Daarom controleer je elk resultaat tegen de bron.

## De drie vragen

1. **Waar kwam de instructie «lees eerst de bron» vandaan?** Uit de skill `deadlineOverzicht`. Het harnas laadde die in de context. De systeeminstructie verbood alleen verzonnen datums; de volgorde van de aanpak kwam uit de skill.
2. **Welk onderdeel begrenst de toegang?** Het harnas. Het bepaalt de workspace en weigert acties buiten die map. De tool voert alleen uit wat het harnas toelaat.
3. **Waarom is spoor B fout zonder modelfout?** De context miste de bron. Het model kon de deadlines niet kennen en vulde `deadline niet vermeld` in. De agent en de tools deden wat gevraagd werd.
