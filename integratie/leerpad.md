# Week 12 — Projectlogboek buiten Obsidian

Na de [integratieproef in de vault](../cursusvoorstel.md#integratieproef-in-week-12) pas je dezelfde aanpak toe in een gewone Elektronica-ICT-projectmap. Het team bouwt een fictieve klimaatlogger. Een oudere afspraak, een bevestigd besluit en een later persoonlijk klad spreken elkaar tegen. Werk de stand in `openPunten.md` bij en toon waarop je wijziging steunt.

Reken op **20–25 minuten**. Gebruik VS Code of Zed en lokaal Git zoals in [Ch2](../Ch2/leerpad.md) en [Ch3](../Ch3/leerpad.md). Deze korte toepassing gebruikt hetzelfde procesbewijs als de integratieproef.

## Wat heb je hieraan?

Je krijgt een projectmap met drie bronnen die elkaar tegenspreken: een oude afspraak in het projectlogboek, een bevestigd besluit in een notitie en een persoonlijk klad dat later werd geschreven. Je moet de stand bijwerken, maar welke bron telt nu? En hoe weet je achteraf zeker dat je alleen het bedoelde bestand hebt aangepast?

In deze korte toepassing pas je alle vaardigheden samen toe: je kiest de juiste bron, laat de agent een voorstel doen, controleert de diff en onderbouwt je keuze in je procesbewijs. Zo breng je de hele aanpak samen in één realistisch project buiten de vault.

## 1. Maak het vertrekpunt zichtbaar · 4 min

Kopieer alleen de map [projectLogboek](startbestanden/projectLogboek/) naar een eigen lokale werkmap buiten je vault en bestaande repositories. Open die kopie als map in je editor. De vier Markdown-bestanden staan direct in die map. Open een nieuwe geïntegreerde terminal en controleer met `Get-Location` op Windows PowerShell of `pwd` op macOS en Linux dat je in de kopie staat.

```text
git init
git rev-parse --show-toplevel
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git add -- projectLogboek.md testBesluit.md kladPlanning.md openPunten.md
git commit -m "Checkpoint projectlogboek"
git status --short
```

**Controlepunt.** Het hoofdpad is de kopie van `projectLogboek` en de laatste opdracht geeft geen uitvoer. De bronbestanden, de startversie van `openPunten.md` en het checkpoint horen bij deze kopie. Je prompt, referentiemateriaal en procesbewijs bewaar je buiten deze projectmap.

## 2. Kies wat je gebruikt · 5 min

Bekijk de drie bronnen. Vergelijk bij elke afspraak wie ze vastlegde, wat haar status is en of ze een eerdere afspraak vervangt. Formuleer een opdracht voor twee regels in de bestaande tabel. Geef aan welke bestanden de agent mag lezen en welke passages je wil laten controleren. Motiveer welke bron je gebruikt om het testmoment vast te stellen en wat je verantwoord over het meetinterval kunt zeggen.

Je eindresultaat is een bijgewerkte tabel met het **testmoment** en het **meetinterval**. Geef per regel een duidelijke status en een werkende relatieve link naar de bron. Laat het meetinterval open als de bronnen geen besluit staven. Alleen `openPunten.md` mag wijzigen.

## 3. Beoordeel een voorstel en pas het toe · 6–8 min

- **Met Codex.** Start een nieuwe sessie voor deze fictieve projectmap. Gebruik de leesmodus uit [Ch5](../Ch5/leerpad.md), vraag eerst welke twee wijzigingen de agent voorstelt en laat de bronpassage per wijziging noemen. Controleer het voorstel en geef pas daarna een schrijfactie voor `openPunten.md` vrij. Pas het voorstel zelf toe als je de schrijfbegrenzing in deze sessie niet kunt verifiëren.
- **Met de lokale oefenroute.** Schrijf dezelfde opdracht. Lees dan het [voorbeeldvoorstel](referentie/controle.md#voorbeeldvoorstel-voor-de-oefenroute), beoordeel het tegen de drie bronnen en pas je gecontroleerde versie zelf toe. Gebruik deze route als je geen agent of leesmodus kunt inzetten. Noteer welke route je volgde.

**Controlepunt.** De bijwerking maakt onderscheid tussen een bevestigde testafspraak en een nog open keuze. Ze voegt geen beslissing toe waarvoor de bron ontbreekt.

## 4. Controleer en verklaar · 5–7 min

```text
git status --short
git diff --name-only HEAD
git diff HEAD -- openPunten.md
```

Bekijk de lijst met paden en de inhoud van de diff. Alleen `openPunten.md` hoort als gewijzigd in de status en in de lijst te staan. Open vanuit elke aangepaste regel de bron of volg het relatieve pad in de bestandsboom. Zie je een onverwachte wijziging, stop de agentsessie en controleer die wijziging voordat je iets herstelt.

Neem in je bestaande procesbewijs de korte diff op, naast je opdracht en één motivatie. Leg uit welke bron bij de tegenstrijdige testafspraak doorslaggevend was en waarom je het meetinterval niet als beslist overneemt. Benoem ook hoe je controleerde dat uitsluitend het toegelaten doelbestand wijzigde. Gebruik na je eigen controle de [referentie](referentie/controle.md#verwachte-controle) om je uitkomst te toetsen.
