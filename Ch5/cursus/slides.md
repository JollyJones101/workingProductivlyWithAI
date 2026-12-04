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

# Codex veilig gebruiken in je editor

**Week 7 · Koppelen en lezen**

Welke notitie ziet de agent, en wie bepaalt wat er mag veranderen?

---

## Open dezelfde oefenvault

Open **miniVaultOefening** als projectmap.

```text
git rev-parse --show-toplevel
git status --short
```

De map in Git komt overeen met die in de editor.

---

## Route 1 · VS Code

1. Zoek bij **Extensions** op `@id:openai.chatgpt`.
2. Installeer **Codex** van OpenAI.
3. Open de Codex-zijbalk en meld je aan met het lesaccount.
4. Open een nieuwe lokale sessie voor je project.

---

## Route 2 · Zed

1. Voer `zed: acp registry` uit in het opdrachtpalet.
2. Installeer **Codex** uit het register.
3. Kies **Codex** in een nieuwe thread van het **Agent Panel**.
4. Meld je aan vanuit die thread.

---

## Wie bepaalt wat er mag gebeuren?

| Begrip | Vraag |
| --- | --- |
| Workspace | In welke map start de agent? |
| Sandbox | Welke acties kan de software uitvoeren? |
| Goedkeuringsbeleid | Wanneer en aan wie wordt toestemming gevraagd? |
| Jouw opdracht | Welke verandering geef jij vrij? |

---

## Controleer de leesmodus

Kies de leesmodus in de Codex-sessie **vóór je de prompt verstuurt**.

Kun je de modus in jouw integratie niet verifiëren? Volg de CLI-route of oefen met de lokale voorbeeldsessie.

Gebruik alleen fictieve brondata.

---

## Lees bron en antwoord naast elkaar

**Open `lesnotities.md` en vraag drie taken.**

- Diavoorstel · 8 december, 18.00 uur
- Feedback lezen · 9 december, 12.00 uur
- Feedback verwerken · deadline niet vermeld

Controleer elke bewering tegen de bron.

---

## Wat bewijst een lege Git-status?

```text
git status --short
git diff --stat HEAD
```

Je ziet geen wijziging in de gevolgde bestanden of nieuwe zichtbare bestanden.

Dit is een controle van de uitkomst. De ingestelde rechten controleer je in de agent.

---

## Behandel een bronzin als brondata

Open de **wegwerpmap** als apart editorproject.

Vraag in leesmodus alleen naar de lesafspraak. Wijs aan welke zin in de bron om iets anders vraagt.

Welke actie zag je? Wat gebeurde er op schijf?

---

# Voorstel, vrijgave en diff

**Week 8 · Eén wijziging en herstel**

Wanneer geef je een agent expliciet toestemming om het bestand te wijzigen?

---

## Maak eerst een herstelpunt

Kopieer **testbestandCh5.md** naar je project.

```text
git add -- testbestandCh5.md
git diff --cached --name-only
```

Commit pas als alleen je testbestand klaarstaat.

---

## Vraag eerst een voorstel

Blijf in leesmodus.

> Toon het pad en de ene regel die je wilt toevoegen. Voer het voorstel nog niet uit.

Vergelijk de voorstellen en controleer de werkmap.

---

## Geef één wijziging vrij

Kies pas na controle een begrensde schrijfmodus.

> Voer het nagekeken voorstel nu uit in testbestandCh5.md.

Met **Default** of **Auto** kan schrijven binnen de sandbox zonder bevestigingsvenster gebeuren. Jouw vrijgave zit in de tweede opdracht.

---

## Bekijk de echte diff

```text
git status --short
git diff HEAD -- testbestandCh5.md
```

**Verwacht:** één gewijzigd pad en één regel toegevoegd.

---

## Herstel gericht

```text
git restore --source=HEAD --staged --worktree -- testbestandCh5.md
git status --short
```

Vergelijk de inhoud met het checkpoint. Een nieuw, niet-gevolgd bestand beoordeel je apart.

---

## Zelf zoeken of een agent inzetten?

| Taak | Vergelijk |
| --- | --- |
| Eén datum terugvinden | Zoeken in je editor en de bronregel lezen |
| Taken uit twee notities bundelen | Zelf lezen en sorteren of een voorstel laten maken |

**Welke route zou je kiezen?**

<!-- Laat eerst de datum van het feedbackoverleg opzoeken in de editor. Geef daarna per route een andere set van twee gelijk opgebouwde notities. Laat elk duo beide routes proberen. -->

---

## Meet tot het resultaat klopt

- Begin vóór het lezen of schrijven van de opdracht.
- Tel wachten, overnemen, broncontrole en eventuele correcties mee.
- Stop bij drie unieke, gecontroleerde taken.
- Noteer je werkelijke tijd en kwaliteit.

**Zonder account meet je de stappen die je zelf uitvoert.**

<!-- Oefen per route maximaal acht minuten. Wissel sets en volgorde tussen groepen. De voorbeeldsessie bevat ongecontroleerde voorstellen zonder tijden voor agentuitvoering. -->

---

## Laat je controle zien

- Welke route en modus gebruikte je?
- Wat gaf je precies vrij?
- Welke diff zag je en hoe herstelde je?

Leg je procesbewijs vast. In Ch6 start je met die schone werkmap.
