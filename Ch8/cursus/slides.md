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

# Een persoonlijke AGENTS-repo

**Welke zin typte je vorige week in elke prompt opnieuw?**

<!-- Laat drie studenten een zin noemen. Schrijf ze op het bord; je gebruikt ze in stap 3. -->

---

## Vandaag

- Je zet die zinnen op een plek die de agent zelf leest.
- Je test of een nieuwe sessie ze volgt.
- **Uitdaging:** één korte opdracht, en jij ziet in een kwartier welke afspraak ontbrak.

<!-- Zeg wat ze aan het eind kunnen. Geen terugblik-quiz: de uitdaging is de eindcontrole. -->

---

## Twee plekken

| Waar | Wat |
| --- | --- |
| `mijnAgentsRepo` naast de vault | Gedeelde afspraken, journal, prompt |
| `miniVaultOefening/AGENTS.md` | Wat de agent leest als hij in de vault start |

**De ene reist mee. De andere blijft bij het project.**

<!-- Stap 1 en 2. Laat de map naast de vault aanwijzen in de bestandsbeheerder voor iemand kopieert. -->

---

## Vaag of testbaar?

| Vaag | Testbaar |
| --- | --- |
| Wees voorzichtig met bestanden. | Wijzig alleen bestanden die de opdracht noemt. |
| Gebruik geen verzonnen data. | Schrijf `niet vermeld` als de bron het niet geeft. |

**Kun je de regel naast een diff leggen en ja of nee zeggen?**

<!-- Stap 3. Neem een zin van de eerste slide en maak ze samen testbaar. -->

---

## Het journal is append-only

- **Probleem** · wat liep mis?
- **Oplossing** · wat deed je?
- **Reden** · waarom?

Onderaan toevoegen, nooit iets ouds aanpassen.

<!-- Stap 4. Een besluit kost een minuut. Laat ook zien dat de Ch1-prompt nu in prompts/ belandt. -->

---

## Waar zoekt een agent?

| Niveau | Codex | Claude Code |
| --- | --- | --- |
| Je account | `~/.codex/AGENTS.md` | `~/.claude/CLAUDE.md` |
| Project | `AGENTS.md` van Git-hoofdmap tot startmap | `CLAUDE.md` |
| Sessie | je prompt | je prompt |

**Een repo naast de vault vindt hij niet vanzelf.**

<!-- Stap 5. Daarom kopiëren we de gedeelde regels in de vault-AGENTS.md. De dichtstbijzijnde regel wint bij tegenspraak. -->

---

## Test in een nieuwe sessie

```text
Noem eerst de lokale afspraken die in deze map gelden.
Controleer of de drie taken uit lesnotitiesPresentatie.md
in het bord staan. Stel alleen ontbrekende taken voor.
Noem het doelbestand en de kop. Wijzig nog niets.
```

**Daarna: `git status --short` en `git diff`.**

<!-- Stap 6. Een lopende sessie kent de nieuwe afspraken niet. Alleen bord.md mag gewijzigd zijn. -->

---

## Fout? Herstel, scherp aan, herhaal

1. `git restore bord.md`
2. Eén regel concreter maken.
3. Nieuwe sessie.

**Je past de instructie aan, niet je geduld.**

<!-- Toon dit alleen als iemand een fout krijgt. De stappen staan ingeklapt in het leerpad. -->

---

## Uitdaging · 15 minuten

```text
Zet de taken uit lesnotitiesProject.md op het bord.
```

- Eén zin. Je `AGENTS.md` doet de rest.
- Welke regel brak de agent? Welke regel ontbrak?
- Zonder agent: `agentAntwoord.md` bevat **vier** fouten.

<!-- Stap 7. Start de timer. Nabespreking: welke fout kwam het vaakst voor, en welke nieuwe regel schreef je? Vaste antwoorden in referentie/uitdaging/oplossing.md. -->

---

## Welke regel neem je mee naar week 12?

**Een afspraak die je kunt nakijken, werkt ook in een nieuwe sessie.**

<!-- Laat twee studenten hun nieuwe regel voorlezen. In de integratieproef gebruiken ze dezelfde afspraken. -->
