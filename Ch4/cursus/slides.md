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

<!-- _paginate: false -->

# Onderdelen van een AI-systeem

**Week 6 · Waar loopt een agent mis?**

Dezelfde vraag, twee keer gesteld. Eén keer juist, één keer fout. Waarom?

<!-- Open met de vraag. Laat studenten gokken. Hou de gokken bij voor de uitdaging. -->

---

## Vandaag

1. Een voorbereide agentsessie ontleden
2. Zien wat er gebeurt als de bron ontbreekt
3. Een **foutzoeker** maken
4. **Uitdaging:** vier mislukte sessies, één kwartier

<!-- Geen account of sleutel nodig. Iedereen opent uitvoeringsspoor.md naast de vault. -->

---

## De zoekvraag uit Ch2

> Zoek in `lesnotities.md` wanneer en waar het feedbackoverleg plaatsvindt. Citeer de bronzin.

Je kent het antwoord al: **woensdag 9 december, 14.00–14.30 uur, B204**.

Vandaag kijk je naar **hoe** de agent er komt.

<!-- Stap 1: laat iedereen spoor A lezen zonder in te vullen. -->

---

## Zes onderdelen

| Onderdeel | Rol |
| --- | --- |
| Model | Voorspelt tekst, doet één voorstel per beurt |
| Context | Alles wat het model in één beurt ziet |
| Agent | De lus die het voorstel opvolgt |
| Harnas | Draait de lus en begrenst de rechten |
| Tool | Voert één actie uit |
| Skill | Herbruikbare instructietekst |

<!-- De kapstok voor de hele les. Laat de tabel openstaan. -->

---

## Opdracht of context?

**Stap 1** · jij typt de opdracht.
**Stap 2** · het harnas voegt de systeeminstructie en de skill toe.

**Wat niet in de context zit, bestaat niet voor het model.**

<!-- Stap 2 van het leerpad. Laat studenten aanwijzen welk blok van hen kwam. -->

---

## De agentlus

1. Het harnas stelt de context samen
2. Het model stelt een actie voor: `read lesnotities.md`
3. Het harnas controleert of het mag
4. De tool voert uit
5. Het resultaat gaat terug in de context

**Het model vraagt. Het harnas beslist. De tool voert uit.**

<!-- Stap 3. Labels 3–10 invullen, dan vergelijken met de controleversie. Vaakste fout: stap 4 bij de tool. -->

---

## Zonder de bron

Spoor B · de agent mag alleen `To-do.md` lezen.

- het harnas weigert `lesnotities.md`
- de tool vindt een **taakdeadline** van 12.00 uur
- het model maakt er de **starttijd** van het overleg van

**Wat kan de agent hier wél zeggen?**

<!-- Stap 4. Het harnas werkte correct. De fout is het antwoord dat de leemte opvult. Laat twee studenten hun betere antwoord voorlezen. -->

---

## Je foutzoeker

1. **Opdracht** · duidelijk genoeg?
2. **Context** · zat de bron erin? de skill?
3. **Harnas** · juiste rechten?
4. **Tool** · wat kwam er echt terug?
5. **Agent** · stopte de lus te vroeg?
6. **Model** · pas als laatste verdachte

<!-- Stap 5. Kopiëren, één eigen vraag toevoegen, committen. -->

---

## Uitdaging · waar liep het mis?

**15 minuten.** Vier mislukte sessies in `vierSporen.md`.

- Per spoor: welk onderdeel, en wat verander je?
- Noor deed het ook. **Haar diagnose bevat twee fouten.**

**Let op:** in één spoor lijkt het model schuldig.

<!-- Stap 6. Timer aan. Nabespreking: C agent, D harnas, E opdracht, F context. Noors fouten: D en F. -->

---

## Wat je meeneemt

- Een fout antwoord klinkt even zeker als een juist.
- «Wijzig geen bestanden» is tekst. **Het harnas is de grens.**
- Kijk eerst naar de opdracht en de context.

**Volgende week:** je koppelt Codex zelf. Hou `foutzoeker.md` open.

<!-- Laat de gokken van de eerste dia terugkomen: wie zat juist? -->
