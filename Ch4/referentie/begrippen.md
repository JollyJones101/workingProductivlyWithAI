# Naslag · onderdelen van een AI-systeem

Gebruik deze fiche naast het leerpad en het uitvoeringsspoor. De definities zijn dezelfde als in het leerpad.

## De zes onderdelen

| Onderdeel | Definitie | Wat het niet doet |
| --- | --- | --- |
| **Model** | Voorspelt op basis van tekst de volgende tekst. Leest de context en levert tekst of een voorstel voor een actie. | Opent zelf geen bestanden en onthoudt niets buiten de context. |
| **Context** | Alles wat het model in één beurt ziet: systeeminstructie, opdracht, geladen skillinstructies, eerdere stappen en toolresultaten. | Wordt niet automatisch bewaard tussen sessies. |
| **Agent** | Beslislaag die een doel krijgt en in een lus bepaalt wat de volgende stap is: een tool gebruiken, een resultaat lezen of antwoorden. | Voert zelf geen bestandsactie uit. |
| **Harnas** | Programma rond het model dat de lus draait, de context samenstelt, tools aanbiedt, rechten begrenst en resultaten teruggeeft. | Kiest niet inhoudelijk wat het antwoord moet zijn. |
| **Tool** | Afgebakende functie die het harnas beschikbaar stelt, bijvoorbeeld een bestand lezen of in een map zoeken. | Bedenkt geen doel; voert alleen de aanvraag uit. |
| **Skill** | Bundel herbruikbare instructies om de aanpak te sturen. | De skill in deze oefening bestaat uit tekst. De tool voert de bestandsactie uit. |

Twee paren die vaak verward worden:

- **Model en agent.** Het model doet één voorstel per beurt. De agent is de lus die dat voorstel opvolgt, het resultaat teruggeeft en opnieuw laat beslissen.
- **Harnas en tool.** Het harnas is de omgeving met de regels en de rechten. Een tool is één concrete mogelijkheid binnen die omgeving.

## Tokens en contextvenster

Een **token** is een stukje tekst waarmee een model rekent: ongeveer een woorddeel, soms een kort woord. Het **contextvenster** is het maximum aantal tokens dat het model in één beurt kan verwerken. Alles wat meetelt, verbruikt ruimte: systeeminstructie, skill, opdracht, gespreksgeschiedenis en toolresultaten.

Gevolgen voor de praktijk:

- Een lang bestand volledig inlezen kost veel tokens. Een gerichte zoekactie is vaak zuiniger.
- Een vol contextvenster betekent niet dat het model alles even goed gebruikt. Relevante, korte context werkt beter dan veel ruis.
- Wat buiten het venster valt, is voor het model onzichtbaar. Het kan de leemte opvullen met waarschijnlijke tekst.

## De agentlus

De **agentlus** is de herhaling waarmee een agent een doel stap voor stap bereikt:

1. Het harnas stelt de context samen.
2. Het model stelt een actie voor.
3. Het harnas controleert de rechten en voert de actie uit.
4. Het resultaat gaat terug in de context.
5. De lus herhaalt tot het doel bereikt is of een grens bereikt wordt.

Een grens kan een ontbrekend recht, een fout in een tool of een ingesteld maximum aantal stappen zijn. De lus stopt dan en levert wat er op dat moment is.

## Instructiebronnen

Instructies komen uit verschillende lagen. De volgorde en het gewicht verschillen per harnas.

| Bron | Voorbeeld in deze cursus |
| --- | --- |
| Systeeminstructie van het harnas | «Je mag alleen lezen.» |
| Skill | `afspraak-bron-controle` met de aanpak om een afspraak te vinden en de bronzin te citeren |
| Opdracht van de gebruiker | De vraag om een overzicht van drie taken |
| Projectinstructie | Een `AGENTS.md` in de vault, vanaf Ch8 |

Een bestandsinstructie kan dus uit een skill komen, uit een projectinstructie of uit de opdracht zelf. Het toolresultaat met de inhoud van `lesnotities.md` is in deze oefening bronmateriaal voor het antwoord. Wijs bij een resultaat aan welke bron de aanpak bepaalde.

## Verdieping

Deze onderwerpen vallen buiten de kern van Ch4. Je kunt ze later opzoeken.

- **Modeltraining.** Een model leert patronen uit grote tekstverzamelingen. Die training bepaalt het algemene gedrag, niet de inhoud van jouw vault.
- **Embeddings.** Getallenreeksen die de betekenis van tekst benaderen. Ze maken zoeken op gelijkenis mogelijk.
- **RAG.** Retrieval-augmented generation: eerst relevante tekst ophalen en die als context aan het model geven. Het is een geautomatiseerde vorm van wat je in spoor A met de lees- en zoektool doet.
- **MCP.** Een afspraak waarmee een harnas externe tools en gegevensbronnen kan aansluiten. De begrippen tool en harnas blijven hetzelfde.
- **Lokaal en cloud.** Een lokaal model draait op je eigen machine; een cloudmodel draait bij een aanbieder. Dat verschil beïnvloedt waar je gegevens terechtkomen en welke middelen beschikbaar zijn, niet de rol van de zes onderdelen.
