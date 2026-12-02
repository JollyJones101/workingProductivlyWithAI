---
marp: true
lang: nl
size: 16:9
paginate: true
theme: default
style: |
  section {
    background: #101f2a;
    color: #e7f0f3;
    font-family: system-ui, sans-serif;
    font-size: 34px;
    justify-content: center;
    padding: 68px 90px;
  }
  h1, h2 { color: #92edcd; line-height: 1.12; }
  h1 { font-size: 68px; }
  h2 { font-size: 55px; margin-bottom: 0.6em; }
  strong, a { color: #92edcd; }
  blockquote { color: #e7f0f3; border-left: 5px solid #92edcd; padding-left: 24px; }
  code { background: #233948; color: #e7f0f3; }
  pre { background: #233948 !important; color: #e7f0f3; padding: 20px; }
  pre code { background: transparent; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Doelgericht werken met AI

**Wanneer durf je met AI uitgeschreven afspraken aan je groep door te geven?**

<!-- Open met de vraag. Vraag wat een bruikbaar antwoord nodig heeft en op welk bewijs de groep moet kunnen vertrouwen. Hou de antwoorden bij voor het laatste controlepunt. -->

---

## Samenwerken aan een groepspresentatie

Uit één fictieve lesnotitie haal je vandaag drie resultaten:

| Wat wil je terugvinden? | Bestand |
| --- | --- |
| Wat je uit de les moet onthouden | `samenvatting.md` |
| Wat je moet doen en tegen wanneer | `To-do.md` |
| Wanneer en waar je ergens verwacht wordt | `agenda.md` |

<!-- Gebruik de drie vragen als kapstok. Studenten voeren bij elke demonstratiestap dezelfde handeling uit op hun laptop. -->

---

## Open eerst de mini-vault

**Bestandsbeheerder → werkmap `miniVault` → Obsidian**

Kies **Open folder as vault** en open **lesnotities**.

<!-- Open een eigen kopie van de startmap. Wacht tot elke student de bron ziet. Ga bij technische problemen verder met dezelfde map in een gewone teksteditor. Volg de docentenhandleiding voor de lokale voorbereiding. -->

---

## Een vault is een map

| In Obsidian | In de bestandsbeheerder en teksteditor |
| --- | --- |
| Notitie `lesnotities` | Bestand `lesnotities.md` |
| Opgemaakte titel | Dezelfde titel met een Markdown-teken |
| Nieuwe notitie | Nieuw bestand in dezelfde map |

**Wijs de bron op schijf aan.**

<!-- Open de lesnotitie ook via de bestandsbeheerder. Laat studenten één kop aanwijzen in beide weergaven. -->

---

## Lees de bron

- **Rolverdeling** · Wie neemt welk deel van het werk op?
- **Feedbackronde** · Hoe bekijk en bespreek je voorstellen?
- **Versieafspraak** · Hoe houd je bij welke versie de groep gebruikt?

**Welke afspraken worden een actie? Welke vormen samen één agendamoment?**

<!-- Laat studenten eerst de les lezen en met een buur overleggen. Zoek samen uit welke datums de bron bevestigt en welke details over de definitieve presentatie ontbreken. -->

---

## Welke taak geef je aan AI?

| Taak | Kies een aanpak |
| --- | --- |
| Eén lesnotitie indelen in drie bruikbare stukken | Wie maakt de eerste versie? |
| Het opgegeven lokaal van het overleg terugvinden | Hoe kun je dit snel bevestigen? |
| Het tijdstip van de definitieve presentatie invullen | Welke informatie heb je eerst nodig? |

<!-- Laat studenten kiezen tussen zelf uitvoeren, AI laten helpen met controle en eerst informatie zoeken. Een concept kan AI-werk zijn. Lokaal B204 vind je direct in de bron. Voor de presentatie ontbreekt de planning. -->

---

## Kijk vóór je iets verstuurt

1. Gebruik de in de les aangewezen chatdienst.
2. Selecteer de fictieve tekst uit `lesnotities.md`.
3. Controleer je invoer voor je ze verstuurt.

Werk je met de voorbeeldantwoorden van de docent? **Vergelijk ze lokaal.**

<!-- Wie geen toegang heeft of de aangewezen dienst niet kan gebruiken, noteert de prompts en werkt met de voorbeelden uit de docentenhandleiding. Toon het moment waarop de gekozen bron de lokale map verlaat. -->

---

## Probeer een vage opdracht

> Vat deze les samen.

Geef de fictieve lesnotitie mee.

**Voorspel wat je terugkrijgt. Zou je het antwoord meteen in je agenda zetten?**

<!-- Start een nieuw gesprek. Laat studenten dezelfde stap uitvoeren of het eerste voorbeeldantwoord lezen. Bewaar één kort fragment voor de vergelijking. -->

---

## Waarover moest de chat gokken?

- Voor wie is het resultaat?
- Waar wil je het straks gebruiken?
- Welke informatie hoort bij welke uitkomst?
- Hoe moet het antwoord omgaan met ontbrekende gegevens?

<!-- Leg de oorspronkelijke prompt naast de antwoordfragmenten. Laat studenten één keuze aanwijzen die de chat zelf maakte doordat de prompt die keuze openliet. -->

---

## Geef richting aan de opdracht

| Onderdeel | Wat vul je in? |
| --- | --- |
| Doel en publiek | Help een afwezige eerstejaars de les en afspraken bijhouden. |
| Context | Gebruik de fictieve lesnotitie als enige bron. |
| Output | Geef drie afzonderlijke stukken Markdown. |
| Criteria | Behoud opgegeven feiten. Laat ontbrekende informatie zichtbaar open. |

<!-- Laat studenten per rij de opdracht aanvullen. Leg uit dat een criterium toetsbaar is als je het achteraf aan de uitvoer kunt controleren. -->

---

## Zeg wat in elk bestand hoort

- **Samenvatting** · Leg rolverdeling, feedbackronde en versieafspraak kort uit.
- **To-do** · Geef de drie expliciete taken. Neem opgegeven deadlines mee.
- **Agenda** · Geef alleen het feedbackoverleg met tijd en plaats.

**Volg de bron wanneer een datum, tijd of locatie ontbreekt.**

<!-- Laat studenten in eigen woorden preciseren wat ontbreekt. Een deadline bij een taak blijft in de takenlijst. Het feedbackoverleg is een moment waarop de groep aanwezig moet zijn. -->

---

## Probeer de duidelijke opdracht

**Zelfde bron. Zelfde dienst. Nieuw gesprek.**

Geef de uitgewerkte opdracht, gevolgd door de tekst uit `lesnotities.md`.

**Vergelijk daarna met je eerste resultaat.**

<!-- Laat de groep het nieuw gesprek openen. Controleer dat studenten de kopieerbare tekst van de lesnotitie met hun prompt meesturen. Wie lokaal werkt, gebruikt nu het tweede voorbeeldantwoord. -->

---

## Vergelijk op je criteria

| Kijk bij beide antwoorden | Vraag voor je controle |
| --- | --- |
| Bruikbaarheid | Kan de lezer terugvinden wat te leren, te doen en bij te wonen? |
| Vorm | Kun je de drie stukken los van elkaar bewaren? |
| Feiten | Kun je concrete afspraken aanwijzen in de bron? |
| Onzekerheid | Is zichtbaar welke informatie nog ontbreekt? |

<!-- Een kort of mooi antwoord kan bruikbaar zijn. Laat een student één concreet verschil aan de nieuwe opdracht verbinden. -->

---

## Klopt deze afspraak?

> De definitieve presentatie vindt plaats op vrijdag 11 december 2026 om 16.00 uur in B204.

Loop elk onderdeel na. **Waar hoort B204 bij volgens de lesnotitie?**

<!-- Dit is bewust foute oefenuitvoer. Laat studenten datum, tijd, plaats en gebeurtenis apart controleren. Wijs pas na hun antwoord aan dat B204 bij het feedbackoverleg hoort. -->

---

## Brongegevens horen bij hun gebeurtenis

| Gebeurtenis | Wat ondersteunt de bron? |
| --- | --- |
| Feedbackoverleg | Woensdag 9 december 2026, 14.00–14.30 uur, B204 |
| Definitieve presentatie | De datum, tijd en locatie blijven open. |

**Schrap de verzonnen afspraak.**

<!-- Laat de studenten de ontbrekende gegevens als onbekend benoemen en het opgegeven overleg behouden. Bespreek hoe een bestaand lokaal toch deel van een foutieve zin kan worden. -->

---

## Controleer de samenvatting

Lees elk kernbegrip in je eigen woorden na aan de hand van de bron.

- Wat is de **rolverdeling**?
- Wat gebeurt in de **feedbackronde**?
- Waarvoor dient de **versieafspraak**?

<!-- Laat studenten een definitie vergelijken met een specifieke bronpassage. Laat ze een ontbrekende nuance zelf verduidelijken of één gerichte vervolgvraag stellen en opnieuw controleren. -->

---

## Controleer de taken

| Expliciete taak | Deadline in `To-do.md` |
| --- | --- |
| Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument. | Dinsdag 8 december 2026, 18.00 uur |
| Lees de feedback op je eigen voorstel. | Woensdag 9 december 2026, 12.00 uur |
| Verwerk na het overleg de gekozen feedback in de presentatie. | Geen deadline opgegeven |

<!-- Alle voorbeelden vallen in 2026. Laat studenten de precieze datums en acties aan hun bron spiegelen. Na het overleg geeft volgorde aan. -->

---

## Controleer de agenda

**Feedbackoverleg**

Woensdag 9 december 2026 · 14.00–14.30 uur · B204

De twee opgegeven deadlines blijven bij hun taken.

<!-- Laat studenten voor elk item aanwijzen of de bron het als actie, deadline of agendamoment beschrijft. De ongeplande presentatie hoort niet als afspraak in het bestand. -->

---

## Bewaar de drie bestanden zelf

Maak de Markdown-notities in je eigen mini-vault:

`samenvatting.md` · `To-do.md` · `agenda.md`

Plak in elk bestand het gecontroleerde stuk. Open het resultaat opnieuw en hou de oorspronkelijke notitie bij.

<!-- Toon de handeling voor één bestand. In Obsidian maak je een notitie met Ctrl+N of Cmd+N en geef je de naam zonder .md op. In een gewone teksteditor gebruik je de volledige bestandsnaam. Verwijder eventueel de buitenste codehekken voordat je plakt. -->

---

## Leg de bronlink

```text
[Lesnotities](lesnotities.md)
```

Controleer de bronlink in elk resultaat. Voeg hem toe waar die ontbreekt.

**Open de link. Kom je terug bij de oorspronkelijke lesnotitie?**

<!-- Toon de link vanuit de leesweergave en laat studenten hetzelfde doen in hun eigen mini-vault. In een gewone teksteditor controleren ze de bestandsnaam en de plaats naast de drie resultaten. -->

---

## Welke gegevens gaan mee?

| Handeling | Mogelijke invoer |
| --- | --- |
| Tekst plakken | Het geselecteerde bronfragment |
| Bestand bijvoegen | De inhoud en eventueel metadata van het bestand |
| Een gekoppelde tool gebruiken | De toolopdracht en inhoud die de tool kan ophalen |

**Vandaag gebruik je de geselecteerde fictieve tekst.**

<!-- Bespreek welke handeling gegevens uit de eigen map naar een dienst stuurt. Koppelingen blijven tijdens de oefening uitgeschakeld. Bij lokaal vergelijken met voorbeeldantwoorden wordt niets verzonden. -->

---

## Volg de gegevens na verzending

1. **Verwerking** · Welke gegevens kan de dienst voor de taak gebruiken?
2. **Bewaring** · Wat kan hoe lang en waarvoor worden opgeslagen?
3. **Hergebruik** · Mag de dienst de gegevens voor een ander doel gebruiken?

Zoek het op voor de gekozen dienst, accountsoort en modus.

<!-- Open de officiële documentatie voor de aangewezen dienst of een gedocumenteerde voorbeeldmodus. Laat expliciet aangeven welke instelling of termijn onbekend blijft. Verwijs bij ChatGPT naar de officiële documentatie over Data Controls en bewaring uit de handleiding. -->

---

## Kies het formaat voor de bestemming

| Bestemming | Voorbeeld met dezelfde inhoud |
| --- | --- |
| Vault, tekst verder bewerken | Markdown · `- Werk in één gedeeld groepsdocument.` |
| Webpagina, structuur voor de browser | HTML · `<li>Werk in één gedeeld groepsdocument.</li>` |
| Oplevering met opgelegd sjabloon | Word · plaats de tekst in de vereiste `.docx` |

<!-- Laat studenten aanwijzen welk formaat bij hun drie lokale bestanden past en waarom. Het HTML-fragment is één lijstitem binnen een lijst. -->

---

## Toon je resultaat

- Open je drie gecontroleerde bestanden.
- Toon een werkende bronlink.
- Leg één correctie en één datakeuze uit.

**Welke informatie laat je open tot de groep extra gegevens krijgt?**

<!-- Laat studenten in duo's de bronlink en één inhoudelijke beslissing controleren. Laat hen de datum, tijd en locatie van de presentatie als open punten uitleggen. -->

---

## Wanneer kun je de afspraken doorgeven?

**Als de groep kan terugvinden wat ze moet doen, wanneer ze ergens verwacht wordt en welke afspraken nog ontbreken.**

Je kunt voor elke concrete afspraak terug naar de bron.

<!-- Neem de antwoorden van de openingsvraag opnieuw op. Laat iemand één moment tonen waarop de precieze opdracht hielp en één moment waarop eigen controle nodig bleef. -->
