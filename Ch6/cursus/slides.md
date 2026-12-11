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

# Laten uitvoeren, laten reviewen, zelf beslissen

**Een reviewer vindt vijf fouten. Twee zijn er geen. Welke?**

Na deze twee weken weet je dat in vijftien minuten.

<!-- Docent · Ch6/leerpad.md, 8 stappen over twee weken. Kondig de uitdaging van week 10 meteen aan: daar werken studenten naartoe. -->

---

## Twee weken, drie rollen

| Week 9 | Week 10 |
| --- | --- |
| Een agent **voert uit** | Een tweede agent **reviewt** |
| Jij controleert tegen de bron | **Jij beslist** |

<!-- De uitvoerder schrijft in twee bestanden, de reviewer leest alleen, de student beslist. -->

---

## Begin met een checkpoint

```bash
git add lesnotitiesPresentatie.md bord.md reviewPrompt.md
git commit -m "Ch6: startbestanden toevoegen"
```

**Zonder baseline weet je niet wat de agent veranderde.**

<!-- Stap 1. Wacht tot iedereen een propere git status heeft. -->

---

## Drie valkuilen in de les

| Valkuil | Waar? |
| --- | --- |
| Dubbele taak | «Lees de feedback» staat al in het bord |
| Dode link | `presentatierichtlijnen.md` bestaat niet |
| Open punt | De definitieve presentatie is niet bevestigd |

<!-- Stap 2. Laat studenten de drie zelf vinden met Ctrl+Shift+F en de preview, vóór je deze tabel toont. -->

---

## Een uitvoeringsprompt is meer dan een doel

**Rol · Doel · Context · Toegelaten bestanden · Criteria · Werkwijze · Stopvoorwaarde · Voorbeelden**

Twee schrijfbare bestanden: `studiefichePresentatie.md` en `bord.md`.

<!-- Stap 3. Laat een duo elkaars prompt lezen: staan de drie valkuilen als criterium in de prompt? Commit de prompt vóór de agent start. -->

---

## Eerst het plan, dan het werk

1. Leesmodus, prompt plakken, plan vragen.
2. Plan nakijken: dubbel, dode link, twee bestanden.
3. Pas dan schrijven toestaan, in een tweede bericht.

<!-- Stap 4. Het plan is het goedkoopste controlepunt. Zonder agentaccount: oefenroute met de bijlage van voorbeeldReview.md. -->

---

## Controleer, maar verbeter nog niets

```bash
git status --short
git diff -- bord.md
git add -A
git commit -m "Ch6: eerste agentresultaat"
```

**De reviewer krijgt volgende week dezelfde diff.**

<!-- Stap 5. Iedereen noteert minstens één afwijking met vindplaats. Laat de fouten staan. -->

---

# Week 10 · Laten reviewen

<!-- Hervat met git log --oneline -n 3. De bovenste commit is het eerste agentresultaat. -->

---

## Een reviewer leest alleen

- **Nieuwe sessie**, los van de uitvoerder
- Krijgt de bron, de diff en zes criteria
- Geeft per bevinding: vindplaats, bewijs, herstelvoorstel

<!-- Stap 6. Wie zelf corrigeert, beoordeelt straks zijn eigen werk. Controleer na de review met git status dat de reviewer niets wijzigde. -->

---

## Een review is een voorstel

| Bevinding | Beslissing | Reden (bronzin) |
| --- | --- | --- |
| R1 | Toegepast | «… nog niet bevestigd.» |
| R7 | Niet toegepast | Samenvatting, geen dubbele taak |

<!-- Stap 7. Elke beslissing heeft een bronzin. Commit daarna "Ch6: review verwerken". -->

---

## Uitdaging · de reviewer die te zeker is

- Vijf bevindingen over een nieuwe labo-les
- **Twee zijn onterecht**
- **Eén echte fout** zag de reviewer niet

**15 minuten.**

<!-- Stap 8. Nabespreking: wie nam L4 (de afgeleide deadline) eerst over? Wie vond de gemiste 12.00 uur, en hoe? Alleen wie de studiefiche naast de bron legde. -->

---

## Wat je meeneemt

`uitvoeringsPrompt.md` en `reviewPrompt.md`

**Vervang de bron en de criteria, en ze werken voor elke volgende les.**

<!-- Brug naar Ch7 (eigen vakken) en Ch8 (afspraken in AGENTS.md). Daarna, als er tijd is: het GitHub-leerpad. -->

---

# Verdieping · Naar een pull request

<!-- Laatste uur van week 10. Volg githubLeerpad.md. -->

---

## Van issue naar lokale commit

- Eigen oefenrepo met fictieve bestanden
- Eén issue met één afgebakende wijziging
- Codex CLI of Claude Code werkt op `agent/open-punten`
- Jij controleert bron, branch en diff vóór de commit

<!-- Open het GitHub-leerpad, stap 1 en 2. Laat iedereen in de eigen terminal de branch en de diff aanwijzen. -->

---

## Van werkbranch naar concept-PR

1. Bekijk de remote en de PR-beschrijving.
2. Geef de push naar de werkbranch vrij.
3. Geef de concept-PR naar `main` apart vrij.
4. Controleer **Files changed** op GitHub.

<!-- Stap 3. Toon eerst de commando’s. Gebruik de eigen terminal als de agentsessie een publicatie niet afzonderlijk laat beoordelen. -->

---

## Geef toegang en bescherm `main`

- Een tijdelijk GitHub-token geeft `gh` toegang tot de oefenrepo.
- GitHub laat wijzigingen naar `main` via een pull request gaan.
- De agent pusht naar de werkbranch. Hij mag `main` als doel van de PR kiezen.

<!-- Gebruik githubToegang.md als verdieping. Toon de GitHub-regel en de gekozen tokenrechten. Toon nooit de tokenwaarde. -->

---

## Review en controleer opnieuw

- Een medestudent toetst de diff aan het issue en de bron.
- De correctie komt als tweede commit op dezelfde branch.
- Controleer de nieuwe diff en neem een besluit over de PR.

**Open daarna opnieuw je vault voor Ch8.**

<!-- Stappen 4 en 5. Laat een duo het verschil tussen de commit, de push en het samenvoegen aanwijzen. -->
