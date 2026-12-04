# Uitvoeringsspoor · ingevuld

Controleversie van [`startbestanden/uitvoeringsspoor.md`](../startbestanden/uitvoeringsspoor.md). Vergelijk je eigen labels hiermee pas nadat je ze zelf hebt ingevuld.

## Spoor A · met de skill

| Stap | Label | Waarom |
| --- | --- | --- |
| 1 | **opdracht** | Jij levert de tekst die het doel van de sessie bepaalt. De opdracht is meteen ook een deel van de context. |
| 2 | **context** | Het harnas stelt de blokken samen die het model in deze beurt ziet: systeeminstructie, skill en opdracht. |
| 3 | **model** | Het model leest de context en stelt een volgende actie voor. Het opent zelf geen bestand. |
| 4 | **harnas** | Het harnas past de ingestelde rechten toe en roept de leesfunctie aan. |
| 5 | **tool** | De leesfunctie voert de actie uit en levert de bestandsinhoud. |
| 6 | **toolresultaat** | De inhoud komt als nieuw tekstblok in de context van de volgende modelbeurt. |
| 7 | **agent** | De agentlus beslist dat er nog een controle nodig is en zet een tweede actie in gang. |
| 8 | **tool** | De zoekfunctie haalt de precieze zin over het feedbackoverleg uit `lesnotities.md`. |
| 9 | **model** | Het model schrijft het antwoord, gestuurd door de skillinstructies in de context. |
| 10 | **harnas** | Het harnas beëindigt de lus en toont het resultaat. Jij controleert het tegen de bron. |

De **skill** uit stap 2 is een tekstblok dat het harnas in de context laadt. De skill geeft de werkwijze mee om eerst de bron te lezen en vervolgens de afspraakzin te citeren.

## Spoor B · zonder de lesnotitie

| Stap | Label | Waarom |
| --- | --- | --- |
| 1 | **opdracht** | Dezelfde opdracht, dus hetzelfde doel. |
| 2 | **context** | Dezelfde systeeminstructie, skill en opdracht. De strengere leesgrens wordt toegepast zodra een toolactie wordt gevraagd. |
| 3 | **model** | Het model stelt voor de juiste bron te openen. |
| 4 | **harnas** | Het harnas weigert de actie op basis van de ingestelde leesgrens. |
| 5 | **tool** | De zoekactie vindt in `To-do.md` een taak met deadline om 12.00 uur. |
| 6 | **model** | Het model neemt 12.00 uur ten onrechte over als starttijd van het overleg. |
| 7 | **context** | Wat ontbrak: de afspraakzin in `lesnotities.md` met datum, begin- en einduur en lokaal. |

De toegangscontrole werkte zoals ingesteld. De fout zit in het antwoord, dat een taakdeadline als starttijd presenteert. Controleer het antwoord aan de hand van de afspraakzin in de lesnotitie.

## De drie vragen

1. **Waar kwam de instructie «lees eerst de bron» vandaan?** Uit de skill `afspraak-bron-controle`. Het harnas laadde die in de context. De systeeminstructie gaf de algemenere regel om het antwoord op een beschikbare bron te baseren.
2. **Welk onderdeel begrenst de toegang?** Het harnas past de ingestelde leesgrens toe en weigert in spoor B de leesactie voor de lesnotitie.
3. **Waarom kan spoor B de afspraak niet bevestigen en wat had het model moeten zeggen?** De afspraakzin is onbereikbaar. Een passend antwoord is: «`To-do.md` geeft een deadline van 12.00 uur om de feedback te lezen. Ik kan datum, tijd en lokaal van het overleg niet bevestigen zonder `lesnotities.md`.»
