# Ch1 — Doelgericht werken met AI

Je krijgt een lesnotitie over samenwerken aan een groepspresentatie. Je wilt morgen kunnen terugvinden wat je zelf moet doen, waar het overleg plaatsvindt en welke afspraken de groep maakte. Als je aan een assistent alleen vraagt om de les samen te vatten, krijg je mogelijk een leesbare alinea. Daaruit is het lastiger om snel een deadline of lokaal terug te vinden.

Je gaat daarom van één bron naar drie tekstbestanden met elk een eigen functie. Dat is het begin van je **Life Organization Platform (LOP)**. Je gebruikt Obsidian om de bestanden samen te bekijken en te bewerken. De bestanden liggen in een gewone map die je later ook met een teksteditor, de terminal of Git kunt openen.

## Wat je na dit hoofdstuk kunt

1. Beslissen waar AI bij een concrete taak helpt en uitleggen hoe je de uitkomst kunt controleren.
2. Een opdracht formuleren met een doel, publiek, relevante bron, gewenst formaat en toetsbare acceptatiecriteria.
3. Uit dezelfde lesnotitie een samenvatting, persoonlijke taken en een agenda afleiden. Onbewezen informatie herkennen en corrigeren voordat je het resultaat overneemt.
4. Uitleggen welke gegevens een clouddienst voor een opdracht kan verwerken. Voor de gebruikte dienst of een gedocumenteerde voorbeeldmodus nagaan wat bekend is over bewaring en hergebruik.
5. Voor een volgende stap kiezen tussen Markdown, HTML en Word.

Tijdens de les bouw je stap voor stap mee. Met dit naslagwerk kun je de keuzes en controles nadien herhalen. Je hebt basiscomputergebruik nodig.

## 1. Begin in je werkmap

Een **vault** is de map op je computer waarin Obsidian je notities opent. De notities zijn gewone tekstbestanden in Markdown. Dat betekent dat je ze ook zonder Obsidian kunt lezen in een teksteditor. Het bestand openen vanuit twee toepassingen helpt je het verschil zien tussen de opgeslagen tekst en hoe een toepassing die weergeeft. [Obsidian · Vault aanmaken of openen](https://obsidian.md/help/vault) en [Obsidian · Gegevensopslag](https://obsidian.md/help/data-storage).

Gebruik een lokale kopie van de [mini-vault](../startbestanden/miniVault/) in een map waarin je kunt schrijven. Als je alleen het [bronbestand](../startbestanden/miniVault/lesnotities.md) hebt, kun je zelf een map `miniVault` maken en het bestand daarin opslaan. Open in Obsidian via **Open folder as vault → Open** de map, en open links de notitie `lesnotities`. Als je al een vault open hebt, kies je eerst linksonder het vaultprofiel en vervolgens **Manage Vaults…**. In een teksteditor kun je het bestand direct vanuit de map openen. Controleer waar de map op je schijf staat en of je de titel «Samenwerken aan een groepspresentatie» ziet. [Obsidian · Vaults beheren](https://obsidian.md/help/manage-vaults).

### Eén bron, drie soorten informatie

De lesnotitie geeft uitleg bij **rolverdeling**, **feedbackronde** en **versieafspraak**. Ze vermeldt ook wat je zelf moet doen en wanneer je met de groep overlegt. Zoek in de bron één voorbeeld van elk type informatie:

- **Naslag:** wat betekent een versieafspraak?
- **Taak:** wat moet ik zelf doen en heb ik daar een deadline voor?
- **Agenda:** welk gepland moment heeft een begin, einde en plaats?

Een deadline is hier het uiterste moment waarop je individuele taak klaar moet zijn. Een agenda-item is een moment waarop je iets hebt afgesproken. Je zet de deadlines bij de taken in dit LOP en het feedbackoverleg in de agenda.

| Bestand in de mini-vault | Wat je erin terugvindt |
| --- | --- |
| `lesnotities.md` | Ongewijzigde bron voor de inhoud en de groepsafspraken |
| `samenvatting.md` | Korte uitleg over de les en de drie kernbegrippen |
| `To-do.md` | De drie expliciete taken, met deadlines waar de bron die geeft |
| `agenda.md` | Het geplande feedbackoverleg |
| `procesbewijs.md` (optioneel) | Een kort voorbeeld van je opdracht, controles en eigen beslissing |

## 2. Kies wanneer AI helpt

Een **chatassistent** gebruikt je opdracht en de meegegeven context om een antwoord te genereren. Hij kan tekst samenvatten, structureren of mogelijke uitleg voorstellen. Een vlot antwoord kan feiten missen en nieuwe beweringen toevoegen. Bepaal daarom vooraf waar je de output tegen kunt controleren.

| Taak | Passende keuze | Waarop je die baseert |
| --- | --- | --- |
| Een fictieve lesnotitie structureren in een samenvatting, taken en een agenda | Laat AI een eerste voorstel doen | De bron is toegestaan en je kunt ieder onderdeel terugvinden in de tekst. |
| Opzoeken waar het feedbackoverleg doorgaat | Lees de bron rechtstreeks | Een zoekactie in de notitie is snel. Je ziet meteen bij welke afspraak het lokaal hoort. |
| Bepalen wanneer de definitieve groepspresentatie plaatsvindt | Vraag de organisator of raadpleeg een bevestigde planning | De lesnotitie bevat die gegevens nog niet. |

Vier vragen helpen moment per moment kiezen:

1. Welke handeling hoop ik sneller of beter uit te voeren?
2. Welke gegevens zijn daarvoor nodig en mag ik die delen?
3. Hoe herken ik een fout en wie neemt de beslissing?
4. Is de tijd voor opdracht en controle redelijk voor deze taak?

Bij een grotere opdracht kun je AI voor één deel inzetten. Laat bijvoorbeeld een indeling voorstellen op basis van een fictief fragment. Vul de echte planning zelf in op basis van de bevestigde afspraken.

### Een opdracht uit je opleiding

Lees de afspraken van de concrete opdracht voordat je AI gebruikt voor studiewerk dat je moet indienen. Controleer in welke fase AI-gebruik is toegestaan en wat je over je eigen bijdrage moet vermelden. Als dat onduidelijk is, leg de vraag vóór gebruik voor aan je docent. Gebruik bij de live oefening alleen de fictieve lesnotitie in de aangewezen dienst. Bij gebrek aan toegang kun je de prompts en de getoonde reacties in de les vergelijken of de drie bestanden zelf uit de bron samenstellen.

## 3. Bouw een duidelijke opdracht

Een **prompt** is de instructie aan de assistent. **Context** is de informatie waarmee hij die instructie kan uitvoeren, bijvoorbeeld de lesnotitie en afspraken over wat als bron geldt. **Acceptatiecriteria** zijn eigenschappen die je na afloop kunt controleren. Met «precies drie expliciete taken uit de bron» kun je achteraf zowel de volledigheid als de herkomst toetsen.

### Waarom «Vat deze les samen» weinig stuurt

Als je dezelfde lesnotitie meestuurt, kan de assistent de hoofdpunten vinden. Uit de vraag alleen volgt echter niet of je een studietekst, een actielijst, een agenda of alle drie verwacht. Je moet achteraf de reactie zelf uitsplitsen. Een chatantwoord staat bovendien pas in je vault wanneer je het daar zelf opslaat.

| Onderdeel | Vraag bij het schrijven | Voor dit LOP |
| --- | --- | --- |
| Doel | Welk resultaat wil ik? | De les kunnen herhalen, eigen acties terugvinden en het overleg plannen. |
| Publiek | Wie gebruikt het? | Een eerstejaars die meewerkt aan de presentatie. |
| Context | Welke informatie mag de assistent gebruiken? | Alleen de fictieve lesnotitie. |
| Formaat | Welke vorm moet de uitkomst hebben? | Drie aparte Markdown-fragmenten, elk gelabeld met de juiste bestandsnaam. |
| Acceptatiecriteria | Wat kan ik achteraf afvinken? | Drie kernbegrippen, precies drie persoonlijke taken en één gepland overleg. |
| Grenzen | Wat gebeurt er met ontbrekende informatie? | Geen deadlines, gebeurtenissen, tijdstippen of lokalen invullen op basis van een vermoeden. |

Een label als «Je bent een expert» kan de toon helpen bepalen. Geef in dit geval voorrang aan concrete criteria die bepalen welke informatie waar terechtkomt.

### Vergelijk de resultaten op gelijke voet

Controleer vóór verzending of je een toegelaten dienst gebruikt. Gebruik daarin alleen de fictieve lesnotitie. Bij twijfel kijk je eerst in [§ 5 over gegevens](#5-volg-de-gegevens). Vergelijk bij de eerste poging een reactie op deze opdracht:

> Vat deze les samen.

Maak voor de tweede poging een nieuw gesprek in dezelfde dienst. Gebruik opnieuw exact dezelfde bron. Laat ditmaal de gewenste bestemmingen en hun criteria expliciet terugkomen:

> Maak het materiaal klaar voor het Life Organization Platform van een eerstejaars die de les over een groepspresentatie volgt. Gebruik uitsluitend de fictieve lesnotitie hieronder. Geef drie aparte Markdown-fragmenten. Zet boven elk fragment de bestandsnaam zodat ik de inhoud handmatig naar mijn map kan kopiëren.
>
> - `samenvatting.md` krijgt een titel, een korte alinea en één uitlegzin per begrip: rolverdeling, feedbackronde en versieafspraak.
> - `To-do.md` krijgt precies de drie expliciete persoonlijke taken als afvinklijst. Zet de bevestigde deadlines bij hun taak. Schrijf bij de derde taak «deadline niet vermeld» en behoud de volgorde «na het overleg».
> - `agenda.md` krijgt een tabel met datum, tijd, afspraak en plaats. Neem alleen het bevestigde feedbackoverleg op. Vermeld onder de tabel dat datum, tijd en plaats van de definitieve presentatie niet in de bron staan.
>
> Eindig elk bestand met de link `[Lesnotities](lesnotities.md)`. Voeg geen taken, datums, uren of plaatsen toe die de bron niet geeft. Geef uitsluitend tekstvoorstellen in het Nederlands.

Plak na de opdracht de fictieve bron met bijvoorbeeld `BEGIN BRON` en `EINDE BRON` op aparte regels. Die markeringen helpen de assistent de bron en opdracht te onderscheiden. Ze zijn een leesafspraak. Gebruik waar mogelijk dezelfde instellingen voor beide pogingen. Afzonderlijke chats beperken de invloed van het vorige antwoord. Twee antwoorden zijn voldoende om deze voorbeelden te vergelijken en laten open hoe een andere opdracht of dienst presteert.

### Itereer op een concreet verschil

Als het overleg ook in de taken verschijnt, vraag dan het in de agenda te houden. Als de reactie een tijdstip voor de definitieve presentatie invult, verwijs naar het enige geplande moment in de bron en vraag om de agenda daartoe te beperken. Laat de assistent de bewuste fout herstellen of corrigeer de tekst zelf. Controleer daarna ook de andere bestanden op dezelfde fout.

## 4. Controleer voordat je opslaat

**Verificatie** betekent hier dat je de tekst vergelijkt met de lesnotitie waaruit hij is afgeleid. Een assistent vragen zijn eigen uitkomst te beoordelen kan aandachtspunten opleveren. Door zelf de bron te raadplegen kun je beslissen welke beweringen je overneemt.

### Werk een mogelijke fout uit

Stel dat de assistent als agenda-item schrijft «Definitieve presentatie op vrijdag 11 december 2026 om 16.00 uur in B204».

1. Splits de zin in controleerbare onderdelen. Gaat het om de definitieve presentatie? Welke dag, welk tijdstip en welk lokaal worden aan die gebeurtenis gekoppeld?
2. Zoek in de bron welk moment en welke plaats er werkelijk staan. Het feedbackoverleg is op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204.
3. Controleer de ontbrekende gegevens. De bron vermeldt geen datum, uur of plaats voor de definitieve presentatie. B204 is wel een lokaal uit de lesnotitie, maar hoort bij het overleg.
4. Verwijder het voorgestelde item. Gebruik in de agenda het feedbackoverleg met de correcte gegevens en noteer onder de tabel welke gegevens voor de presentatie ontbreken. Open ook de samenvatting en de taken om na te gaan of de fout daar is overgenomen.

Een detail kan dus letterlijk in de bron staan en toch bij de verkeerde afspraak zijn beland. Controleer bij tijden en locaties telkens aan welke activiteit ze vastzitten.

### Controleer elk bestand tegen de bron

| Bestand | Waar controleer je op? |
| --- | --- |
| `samenvatting.md` | De uitleg bij rolverdeling, feedbackronde en versieafspraak volgt uit de lesnotitie. |
| `To-do.md` | Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument uiterlijk dinsdag 8 december 2026 om 18.00 uur. Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur. Verwerk na het overleg de gekozen feedback in de presentatie en markeer de laatste taak met «deadline niet vermeld». |
| `agenda.md` | Eén geplande afspraak, het feedbackoverleg op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. Daaronder staat dat de datum, tijd en plaats van de presentatie nog open zijn. |

### Neem de gecontroleerde tekst handmatig over

Maak in Obsidian via **New note** een nieuwe notitie per fragment in de mini-vault en geef die de juiste naam zonder `.md`. In een teksteditor kun je de bestanden met de weergegeven namen inclusief `.md` in dezelfde map opslaan. Plak de inhoud uit de chat. Verwijder de buitenste regels met drie backticks als de chat een volledig fragment heeft ingepakt. Zo blijven de Markdown-koppen zichtbaar als koppen.

Een afvinkbare taak begint met `- [ ]`, gevolgd door een spatie en de taaktekst. Controleer of in alle drie de bestanden de volgende relatieve link staat. Voeg hem toe waar die ontbreekt:

```markdown
[Lesnotities](lesnotities.md)
```

Open de links in de leesweergave en controleer of ze bij de bron uitkomen. Controleer in een teksteditor zonder leesweergave de spelling van `lesnotities.md` en of het bronbestand naast de drie resultaten staat. Lees de bron daarna nog eens terug om zeker te zijn dat je die ongewijzigd hebt gelaten.

## 5. Volg de gegevens

Een **clouddienst** verwerkt je opdracht op systemen die de aanbieder of zijn dienstverleners beheren. De bron kan lokaal in je vault staan en toch op afstand verwerkt worden zodra je ze in een chat plakt of uploadt. Het openen van een lokaal tekstbestand en het versturen naar een chatdienst zijn afzonderlijke handelingen.

| Wat je doet | Welke inhoud kan meegaan? | Wat controleer je vooraf? |
| --- | --- | --- |
| Tekst plakken en versturen | De verzonden tekst en de context die de dienst voor de chat gebruikt | Volstaat een kort fictief fragment? |
| Een bestand als bijlage toevoegen | De bijlage en informatie die daarin staat, mogelijk ook metadata | Is het volledige bestand nodig? |
| Een gekoppelde tool opzoeken laten doen | De toolopdracht en teruggevonden inhoud, afhankelijk van functie en rechten | Welke bron wordt doorzocht en welke dienst ontvangt de inhoud? |

Een **tool** is hier een functie waarmee de assistent iets buiten het gewone tekstantwoord doet, bijvoorbeeld een toegelaten documentendienst doorzoeken. Teken voor deze opdracht op papier of in je procesbewijs pijlen van handeling naar mogelijke ontvanger. In de live oefening gebruiken we alleen geplakte fictieve tekst. Uploads en gekoppelde tools bespreken we als scenario.

### Vier vragen, vier verschillende antwoorden

| Vraag | Wat je opzoekt |
| --- | --- |
| **Verwerking** | Welke tekst, bijlage of opgehaalde inhoud kan de dienst gebruiken om het antwoord te maken? |
| **Bewaring** | Kan inhoud na de opdracht bewaard blijven, hoelang volgens de documentatie en met welke uitzonderingen? |
| **Hergebruik** | Mag de aanbieder inhoud gebruiken voor een ander doel, zoals modelverbetering, en welke instelling geldt? |
| **Toegangsbeleid** | Valt dit gebruik onder de schoolafspraken voor de dienst en het account waarmee je werkt? |

De zichtbare chatgeschiedenis en de bewaartermijn van een aanbieder kunnen verschillen. Ook een instelling voor modelverbetering beantwoordt op zichzelf de vraag naar bewaring niet. Kijk naar het product, het accounttype en de modus. Als illustratie behandelt OpenAI chatgeschiedenis, modelverbetering en bewaring in afzonderlijke onderdelen van zijn helpdocumentatie. Zoek de informatie op voor precies de modus die je bespreekt. [OpenAI · Data controls](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) en [OpenAI · Temporary chat](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt).

### Van documentatie naar datakeuze

1. Noteer de naam van de dienst en het soort account of de voorbeeldmodus. Laat accountidentificatie en e-mailadressen weg uit je notities.
2. Zoek in de officiële documentatie hoe de dienst gegevens verwerkt, bewaart en hergebruikt. Zoek in de instellingen van je eigen lesdienst als je toegelaten toegang hebt. Noteer de bron en raadpleegdatum.
3. Markeer wat je voor jouw situatie niet kon bevestigen. Een knop waarmee je geschiedenis uitzet volstaat bijvoorbeeld niet als bron voor een bewaartermijn.
4. Kies welk minimum aan invoer volstaat. Voor de les gebruik je de fictieve bron. Bij werkelijk studiewerk kies je de kleinst passende bron en respecteer je de afspraken over persoonsgegevens, vertrouwelijke informatie en inloggegevens.

Werk je zonder live chat, noteer dan dat je geen bron verstuurde. Beschrijf welk fictief fragment je in een live sessie zou sturen. Gebruik de officiële documentatie over een concrete voorbeeldmodus om de datavragen te beantwoorden.

## 6. Kies een formaat voor het volgende gebruik

Een formaat geeft aan hoe je tekst en structuur worden vastgelegd. Vergelijk hieronder dezelfde passage uit de groepsles.

### Markdown — bewerken in je vault

Markdown is gewone tekst met opmaaktekens. Een hekje en spatie vormen een titel, een koppelteken en spatie een lijstitem. In de leesweergave toont Obsidian het resultaat als titel en lijst. In een teksteditor zie je de tekens zelf. [CommonMark · Basissyntaxis](https://spec.commonmark.org/0.31.2/).

```markdown
# Versieafspraak

- Werk in één gedeeld groepsdocument.
```

Sla de inhoud voor je vault op als `.md`. In Ch3 kun je zulke tekstregels ook rechtstreeks vergelijken met Git.

### HTML — dezelfde passage publiceren op het web

HTML gebruikt elementen met tags. Een browser interpreteert de tags als structuur. In dit voorbeeld is `h1` een hoofdkop, `ul` een lijst en `li` één item. Plaats het fragment in een bestaand HTML-document om het in een webpagina op te nemen. [MDN · HTML-koppen](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements) en [MDN · Ongenummerde lijst](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul).

```html
<h1>Versieafspraak</h1>
<ul>
  <li>Werk in één gedeeld groepsdocument.</li>
</ul>
```

### Word — opleveren in een documentsjabloon

In Word geef je «Versieafspraak» de stijl **Kop 1** en plaats je «Werk in één gedeeld groepsdocument.» in een lijst. Als een opdracht een bewerkbaar `.docx`-sjabloon met vaste opmaak vereist, gebruik je dat formaat voor de oplevering. Vraag bij gebruik van een assistent expliciet welke tekst in welke sectie moet staan. Controleer na overname de stijlen en indeling in Word.

| Vervolg | Formaat | Controle |
| --- | --- | --- |
| Notities in de mini-vault lezen en bewerken | Markdown | De kop en lijst verschijnen in Obsidian en het bestand eindigt op `.md`. |
| Een webpagina publiceren | HTML | De browser geeft de hoofdkop en lijst weer. |
| Inleveren volgens een opgelegd Word-sjabloon | Word (`.docx`) | Het bestand opent in Word, gebruikt de gevraagde stijlen en volgt het sjabloon. |

De extensie hernoemen verandert het bestandsformaat niet. Voor een ander formaat maak je een bestand in de bijbehorende toepassing of gebruik je een geschikte exportfunctie. Controleer daarna het resultaat in de toepassing waarvoor je oplevert.

## 7. Leg kort vast wat je zelf deed

Je kunt in `procesbewijs.md` in enkele regels bewaren waarom je een uitkomst aanvaardde of aanpaste. Noteer het doel, een veilige samenvatting van je opdracht, de relevante bronpassage, je controle en je beslissing. Een concreet voorbeeld:

> De assistent plaatste de definitieve presentatie in B204. De bron koppelt dat lokaal aan het feedbackoverleg en vermeldt voor de presentatie geen datum, tijd of plaats. Ik verwijderde het item en controleerde de link van de agenda naar de bron.

Hou het bewijs beperkt tot wat je nodig hebt om je beslissing uit te leggen. Als je zonder live assistent werkte, vermeld je dat. Volg voor werk dat je indient de afspraken van de concrete opdracht.

## Inzichtsvragen

1. Welke taak levert het meest op met AI: drie soorten informatie uit de lesnotitie ordenen, het lokaal van het overleg opzoeken of het tijdstip van de definitieve presentatie bepalen? Geef per taak een reden.
2. Herschrijf «Maak hier iets nuttigs van» zodat een eerstejaars precies weet welke drie Markdown-bestanden uit de opdracht moeten komen. Wijs aan waar het publiek en de acceptatiecriteria staan.
3. De assistent zet de deadline van 12.00 uur in de agenda en maakt van de activiteit om 14.00 uur de eindpresentatie. Wat corrigeer je in elk bestand en waar vind je daarvoor de informatie?
4. Wat kan bijkomend meegaan als je bij de prompt de hele map uploadt of een gekoppelde schijf laat doorzoeken? Welke informatie zoek je vooraf op?
5. Welke datavraag beantwoordt een instelling waarmee je modelverbetering kunt uitzetten? Welke vraag blijft open als je wilt weten hoelang een chat bewaard blijft?
6. Voor dezelfde passage zijn er drie bestemmingen: naslag in de vault, een webpagina en inleveren in een opgelegd sjabloon. Kies voor elke bestemming een formaat en noem een controle.

Probeer eerst zelf te antwoorden. Gebruik bij twijfel de lesnotitie of de sectie over opdracht, controle, gegevens of formaten.

## Verder in het leerpad

Bewaar je mini-vault lokaal met de bron, samenvatting, taken en agenda. In Ch2 gebruik je dezelfde map om bestanden te vinden en te openen via de terminal.
