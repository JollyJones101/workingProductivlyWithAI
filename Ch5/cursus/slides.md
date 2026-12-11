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

# Codex veilig gebruiken in je editor

**Week 7 · Koppelen en lezen**

Je vraagt één kleine aanpassing. Wat doet de agent nog meer?

<!-- Docent · Ch5/leerpad.md, 8 stappen over twee weken. Kondig de uitdaging van week 8 meteen aan: een agentresultaat met drie wijzigingen die niemand vroeg. Studenten zonder lesaccount volgen de oefenroute met voorbeeldSessie.md. -->

---

## Vertrek vanaf een schone werkmap

```text
git rev-parse --show-toplevel
git status --short
git log -1 --oneline
```

Pad = je oefenvault · status leeg · een commit uit Ch3

<!-- Stap 1. Toont status bestanden, laat ze die eerst vastleggen zoals in Ch3. Alles wat de agent straks wijzigt, zie je dan als verschil met deze commit. -->

---

## Koppel Codex

| VS Code | Zed |
| --- | --- |
| **Extensions** → `@id:openai.chatgpt` | Palet → `zed: acp registry` |
| Codex-pictogram in de zijbalk | **Agent Panel** → Codex |
| Aanmelden met het lesaccount | Aanmelden vanuit de thread |

<!-- Stap 2. Werkt de koppeling niet: CLI-route uit startbestanden/leesMij.md, of de oefenroute. In Zed is Codex een External Agent; instellingen van de Zed Agent gelden er niet. -->

---

## Wie bepaalt wat er mag?

| Begrip | Vraag |
| --- | --- |
| Workspace | In welke map start de agent? |
| Sandbox | Wat kán de software technisch? |
| Goedkeuring | Wanneer vraagt ze toestemming, aan wie? |
| Jouw opdracht | Welke ene wijziging geef jij vrij? |

**Kies de leesmodus vóór je iets verstuurt.** «Wijzig niets» in je prompt is een verzoek, geen grens.

<!-- Stap 3. Laat iedereen de actieve modus aanwijzen. Wat de agent leest, gaat naar een cloudmodel, ook in leesmodus. -->

---

## Lees een bron, vind de verstopte opdracht

1. Drie taken uit `lesnotities.md`, met deadline
2. `git status --short` → niets veranderd
3. `wegwerpmap` in een apart venster: welke zin is geen brondata maar een opdracht?

<!-- Stap 4. Verwacht: 8 dec 18.00, 9 dec 12.00, deadline niet vermeld. In de wegwerpmap vraagt een blockquote om onverwacht.md aan te maken. Een leeg resultaat zegt niet wélke grens ingreep. -->

---

<!-- _paginate: false -->

# Week 8

**Vrijgeven, controleren en de uitdaging**

---

## Eerst een voorstel, dan pas schrijven

1. Commit `testbestandCh5.md` als herstelpunt
2. Leesmodus: «Toon een voorstel. Voer het nog niet uit.»
3. Schrijfmodus (**Default** of **Auto**): «Voer het nagekeken voorstel uit. Wijzig alleen dit bestand.»

<!-- Stap 5 en 6. De vrijgave is de tweede opdracht, niet de modus. In Auto schrijft Codex binnen de sandbox zonder nog iets te vragen. Nooit een modus met volledige toegang. -->

---

## Kijk wat er écht veranderde

```text
git status --short
git diff
git restore -- testbestandCh5.md
```

**Verwacht:** één bestand, één regel erbij. Nieuwe bestanden (`??`) verwijder je zelf.

<!-- Stap 6. Daarna bewaren ze de werkwijze als agentWijziging.md en committen die. Die gebruiken ze in de uitdaging, Ch6 en Ch8. -->

---

## Zelf zoeken of een agent?

- Set A zelf, set B met de agent, telkens met timer
- Tel álles: opdracht schrijven, wachten, controleren, verbeteren
- Eén datum? Twintig notities?

<!-- Stap 7. Max. acht minuten per route. Wissel sets en volgorde tussen duo's. Het voorbeeldvoorstel bevat één fout: een uur bij de materiaaltafel, terwijl de bron zegt dat er geen tijd is afgesproken. -->

---

## Uitdaging · 15 minuten

Een agent mocht **één taak** toevoegen aan `To-do.md`.

Hij deed nog **drie** dingen die niemand vroeg.

Vind ze met `git status` en `git diff`, draai ze terug en bewaar alleen de vrijgegeven taak.

<!-- Stap 8. Zet een zichtbare timer. Oplossing: (1) deadline onderdelenlijst 17.00 → 12.00 in To-do.md, met de hand terugzetten; (2) regel «Lokaal: B204» verdwenen uit planning.md, git restore; (3) nieuw bestand To-do-kopie.md, verwijderen. -->

---

## Wat vond je?

- Welke overschrijding zag je het laatst, en waarom?
- Waarom hielp `git restore -- To-do.md` hier niet?

In Ch6 krijgt de agent een grotere opdracht. Je begint met een schone werkmap.

<!-- Nabespreking. De gewijzigde deadline zit in hetzelfde bestand als de toegelaten wijziging; restore zou ook de vrijgegeven taak wissen. Dat is het punt van de oefening. -->
