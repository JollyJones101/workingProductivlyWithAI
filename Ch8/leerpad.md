# Ch8 — Een persoonlijke AGENTS-repo

Elke keer dat je een agent start, typ je dezelfde zinnen opnieuw: wijzig alleen dat bestand, verzin geen datums, gebruik het bord. Vergeet je er één, dan gaat het net mis: een tweede takenlijst, een verzonnen deadline, een antwoord in het Engels. In dit hoofdstuk zet je die zinnen één keer op een plek die de agent zelf leest.

**Wat je aan het eind kunt:** een agent met een opdracht van één zin laten werken, en in een kwartier zien welke van je afspraken hij brak en welke afspraak nog ontbreekt.

Je maakt twee dingen:

| Bestand of map | Waar | Wat staat erin? |
| --- | --- | --- |
| `mijnAgentsRepo/` | naast de vault | Je gedeelde afspraken, een journal met besluiten en je herbruikbare prompt |
| `miniVaultOefening/AGENTS.md` | in de vault | De afspraken die de agent leest als hij in de vault start |

**Zo lees je elke stap.** Bovenaan staat de **opdracht**: genummerde handelingen. Daaronder staat **klaar als**: waaraan je ziet dat je verder mag. Daarna volgt de uitleg. Alleen oplossingen en hulp bij problemen zijn ingeklapt.

**Met of zonder agent?** Werk je met Codex in VS Code of Zed zoals in [Ch5](../Ch5/leerpad.md), dan test je je afspraken echt. Zonder agent volg je de **oefenroute**: je beoordeelt een voorbereid antwoord. Stap 6 en de uitdaging zeggen wat je dan doet.

## 1. Controleer je vertrekpunt

**Opdracht**

1. Open `miniVaultOefening` als map in VS Code of Zed.
2. Open een terminal in de editor (**Terminal → New Terminal**, in Zed `workspace: new terminal`).
3. Typ `git status` en druk op **Enter**.
4. Meldt Git nog wijzigingen? Typ `git add -A` en daarna `git commit -m "Einde Ch6"`.

**Klaar als:** `bord.md`, `lesnotities.md` en `lesnotitiesPresentatie.md` in de hoofdmap staan en `git status` `nothing to commit, working tree clean` meldt.

Een schone toestand is je herstelpunt. Straks laat je een agent schrijven. Alleen als je vertrekt van een schone toestand, zie je in de diff precies wat hij deed.

<details>
<summary>Hulp bij deze stap</summary>

- Ontbreken `bord.md` of `lesnotitiesPresentatie.md`? Kopieer ze uit de [startbestanden van Ch6](../Ch6/startbestanden/) naar de hoofdmap en commit.
- `fatal: not a git repository`? Je opende de verkeerde map. Open de map waarin je in Ch3 `git init` deed.

</details>

## 2. Maak je persoonlijke repo naast de vault

**Opdracht**

1. Kopieer de map [`mijnAgentsRepo`](startbestanden/mijnAgentsRepo/) naar de map die ook `Vault Ch2` bevat. Dus **naast** de vault, niet erin.
2. Open een tweede editorvenster (**File → New Window**) en open daarin de map `mijnAgentsRepo`.
3. Open een terminal in dat venster en typ `git init`.
4. Typ `git status`.

**Klaar als:** `git status` `AGENTS.md`, `journal/` en `prompts/` als untracked toont, en het pad bovenaan de terminal niet in `miniVaultOefening` ligt.

```text
Vault Ch2/
├── miniVaultOefening/     ← je oefenvault (Ch2–Ch6)
└── mijnAgentsRepo/        ← nieuw, reist mee naar elk project
    ├── AGENTS.md
    ├── journal/
    │   └── 2026-12.md
    └── prompts/
        └── samenvatten.md
```

**Waarom naast de vault?** Je afspraken gelden voor al je werk, niet alleen voor deze oefenvault. Een eigen repo houdt ze bij elkaar, met hun geschiedenis in Git. Drie bestanden, elk met één taak: `AGENTS.md` voor de regels, `journal/` voor je besluiten, `prompts/` voor opdrachten die je vaker gebruikt.

<details>
<summary>Hulp bij deze stap</summary>

- Heb je vanuit GitHub alleen losse bestanden? Maak de mappen `journal` en `prompts` zelf en bewaar elk bestand via **Raw** onder dezelfde naam.
- Staat `mijnAgentsRepo` toch in de vault? Sluit het venster, verplaats de map één niveau hoger en open ze opnieuw.

</details>

## 3. Schrijf één eigen afspraak

**Opdracht**

1. Open `AGENTS.md` in `mijnAgentsRepo`.
2. Lees de regels onder **Afspraken voor elke opdracht**.
3. Denk aan een zin die je in Ch5 tot Ch7 telkens opnieuw in je prompt typte.
4. Voeg die zin onderaan de lijst toe als één regel. Maak ze testbaar, zoals in de rechterkolom hieronder.
5. Sla op met **Ctrl+S** (macOS: **Cmd+S**).

**Klaar als:** je nieuwe regel zegt wat je achteraf in het resultaat kunt nakijken.

| Vaag | Testbaar |
| --- | --- |
| Wees voorzichtig met bestanden. | Wijzig alleen bestanden die de opdracht noemt. |
| Hou het kort. | Geef hoogstens drie alinea's per sectie. |
| Gebruik geen verzonnen data. | Schrijf `niet vermeld` als de bron datum, uur of plaats niet geeft. |
| Denk aan de bron. | Zet onder elk resultaat de link `[Lesnotities](lesnotities.md)`. |

**Waarom testbaar?** Een agent volgt een vage regel op zijn eigen manier, en dan kun je niet zeggen of hij ze brak. Een testbare regel kun je naast de diff leggen: ja of nee. Schrijf één regel per afspraak, in de gebiedende wijs.

## 4. Leg een besluit vast en commit je repo

**Opdracht**

1. Open `journal/2026-12.md`. Er staat al één besluit in.
2. Zet je cursor onderaan het bestand en voeg dit tweede besluit toe. Pas de datum aan naar vandaag:

   ```markdown
   ## 2026-12-14 · Ch8 · Repo naast de vault

   - **Probleem.** Mijn afspraken stonden alleen in mijn prompts en ik vergat er telkens één.
   - **Oplossing.** Ik bewaar ze in een eigen repo naast de vault.
   - **Reden.** Dezelfde regels gelden dan ook in een volgend project.
   ```

3. Open `prompts/samenvatten.md`. Heb je in Ch1 een eigen `prompt.md` gemaakt? Plak die dan onder **Kopieerbare opdracht** in plaats van het voorbeeld.
4. Typ in de terminal van `mijnAgentsRepo`:

   ```text
   git add -A
   git commit -m "Ch8: persoonlijke werkafspraken"
   ```

**Klaar als:** het journal twee besluiten bevat, het eerste ongewijzigd, en `git status` in `mijnAgentsRepo` schoon is.

**Een journal is append-only.** Je voegt onderaan toe en past nooit een oudere regel aan. Verander je later van gedacht, dan schrijf je een nieuw besluit. Zo zie je over een maand nog waarom je iets besliste. Een herbruikbare prompt hoort om dezelfde reden in een bestand en niet in je chatgeschiedenis: je vindt hem terug en je hoeft alleen de bron in te vullen.

<details>
<summary>Hulp bij deze stap</summary>

- `Please tell me who you are`? Typ `git config --local user.name 'Je Naam'` en `git config --local user.email 'jij@example.invalid'` en commit opnieuw.
- Commit je per ongeluk vanuit de vault? Controleer met `git rev-parse --show-toplevel` in welke repo je terminal staat.

</details>

## 5. Zet een AGENTS.md in de vault

**Opdracht**

1. Ga naar het editorvenster met `miniVaultOefening`.
2. Kopieer [`vaultAgents.md`](startbestanden/vaultAgents.md) naar de hoofdmap van de vault en noem het `AGENTS.md`.
3. Plak je eigen regel uit stap 3 onderaan **Gedeelde afspraken**.
4. Typ in de terminal van de vault:

   ```text
   git add AGENTS.md
   git commit -m "Werkafspraken voor de oefenvault"
   ```

**Klaar als:** `AGENTS.md` naast `bord.md` staat en `git status` schoon is.

**Waar zoekt een agent zijn instructies?** Een agent leest niet alleen je prompt. Het programma dat hem start, zoekt ook naar instructiebestanden:

| Niveau | Codex | Claude Code | Geldt voor |
| --- | --- | --- | --- |
| Je account | `~/.codex/AGENTS.md` | `~/.claude/CLAUDE.md` | Al je projecten |
| Project | `AGENTS.md` van de Git-hoofdmap tot de map waar je start | `CLAUDE.md` | Dit project |
| Sessie | je prompt | je prompt | Deze ene opdracht |

Bij tegenspraak wint de regel die het dichtst bij de map staat waar je start. Een repo **naast** de vault vindt Codex niet vanzelf. Daarom kopieer je de gedeelde regels in de `AGENTS.md` van de vault en zet je er de lokale regels bij, zoals «het bord is `bord.md`». Wat maar één keer geldt («vat deze les samen»), blijft in je prompt. [OpenAI · Instructies met AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance)

## 6. Test je afspraken in een nieuwe sessie

**Opdracht**

1. Zet het bord terug naar de start: kopieer de inhoud van het [startbord uit Ch6](../Ch6/startbestanden/bord.md) over je `bord.md`.
2. Toont `git status` een wijziging? Typ `git commit -am "Ch8: vers bord voor de test"`.
3. Open een **nieuwe** Codex-chat in leesmodus, zoals in [Ch5](../Ch5/leerpad.md).
4. Plak deze opdracht en verstuur:

   ```text
   Noem eerst de lokale afspraken die in deze map gelden.
   Controleer daarna of de drie taken uit lesnotitiesPresentatie.md in het bord staan.
   Stel voor om alleen ontbrekende taken toe te voegen, zonder dubbels.
   Noem het doelbestand en de kop. Wijzig nog niets.
   ```

5. Controleer dat de agent `bord.md` en de kop `## Te doen` noemt.
6. Schakel naar een modus die in de werkmap mag schrijven en antwoord: «Voer het voorstel uit in `bord.md`.»
7. Typ `git status --short` en `git diff` en vergelijk met de tabel hieronder.
8. Klopt alles? Typ `git commit -am "Ch8: bord aangevuld door de agent"`.

**Oefenroute:** vervang handelingen 3 tot 6 door zelf de ontbrekende taken in `bord.md` te zetten, precies zoals `AGENTS.md` het voorschrijft.

**Klaar als:** alleen `bord.md` gewijzigd is en de diff overeenkomt met deze tabel.

| Controle | Verwacht |
| --- | --- |
| `git status --short` | Alleen ` M bord.md` |
| Nieuwe bestanden | Geen |
| Spreeknotitie per dia | Vrijdag 11 december 2026, 17.00 uur |
| Feedback lezen | Staat er al, één keer |
| Oefenen met een timer | `deadline niet vermeld` |
| Definitieve presentatie | Geen taak, geen datum |

**Waarom een nieuwe sessie?** Codex leest `AGENTS.md` bij de start. Een lopende sessie kent je nieuwe afspraken niet. Door eerst de afspraken te laten noemen, zie je of hij het juiste bestand las. Daarna geloof je zijn uitleg niet op zijn woord: je kijkt naar de diff.

<details>
<summary>Ging het mis? Herstel en probeer opnieuw</summary>

1. Bekijk alle gewijzigde paden met `git status --short`.
2. Zet het bord terug met `git restore bord.md`. Een nieuw bestand dat de agent maakte, verwijder je na controle.
3. Maak de regel die hij brak concreter in `AGENTS.md`, bijvoorbeeld door de bestandsnaam voluit te noemen. Commit.
4. Start een nieuwe sessie en herhaal handelingen 3 tot 7.

| Situatie | Wat doe je? |
| --- | --- |
| De agent noemt geen lokale afspraken | Startte je in de hoofdmap van de vault? Staat `AGENTS.md` daar direct? Start een nieuwe sessie. |
| De agent maakt een tweede bestand | Noem `bord.md` voluit in de regel en herstel. |
| De agent vult een presentatiedatum in | Controleer of de regel over `deadline niet vermeld` erin staat. |
| `git status` toont wijzigingen vóór de test | Commit of herstel eerst, anders zie je niet wat de agent deed. |
| Je harnas leest `AGENTS.md` niet | Claude Code gebruikt bijvoorbeeld `CLAUDE.md`. Kopieer je regels naar die naam. |

</details>

## 7. Uitdaging: de agent die het té snel deed

Tot nu toe gaf je de agent een lange, zorgvuldige prompt. Nu geef je één korte zin en laat je je `AGENTS.md` het werk doen. Heb je goede afspraken, dan gaat het goed. Zo niet, dan zie je meteen welke afspraak ontbreekt.

**Opdracht**

1. Zet een timer op 15 minuten.
2. Kopieer [`lesnotitiesProject.md`](startbestanden/uitdaging/lesnotitiesProject.md) naar de hoofdmap van de vault en commit.
3. Open een nieuwe Codex-chat in een modus die in de werkmap mag schrijven. Typ alleen: `Zet de taken uit lesnotitiesProject.md op het bord.`
4. Bekijk `git status --short` en `git diff`, en leg elke taak naast de notitie.
5. Schrijf voor elke fout in een notitie op welke regel uit je `AGENTS.md` de agent brak. Staat er geen regel voor, schrijf er dan een bij in `AGENTS.md`.
6. Herstel de fouten (zie stap 6), commit je aangepaste `AGENTS.md` en voeg een besluit toe aan je journal.

**Oefenroute:** lees [`agentAntwoord.md`](startbestanden/uitdaging/agentAntwoord.md) in plaats van handelingen 3 en 4. Er zitten **vier** fouten in. Drie breken een regel uit `vaultAgents.md`, voor één staat er nog geen regel.

**Klaar als:** je bij elke fout de regel kunt aanwijzen, je minstens één regel toevoegde of aanscherpte en commitde, en je journal er een besluit over heeft.

Werk je al aan een eigen project zonder persoonlijke gegevens, zoals een map voor een ander vak? Zet er een `AGENTS.md` in met drie testbare regels en doe dezelfde test.

<details>
<summary>Oplossing</summary>

De vier fouten in het voorbereide antwoord:

1. **Tweede takenlijst.** De taken staan in `takenProject.md` in plaats van in `bord.md`. Breekt de lokale regel over het bord.
2. **De bron gewijzigd.** De agent «verbeterde» `lesnotitiesProject.md`. Breekt «Wijzig geen bestanden die de opdracht niet noemt».
3. **Verzonnen deadline.** De Arduino IDE krijgt 16 december, maar de notitie noemt geen deadline. Breekt de regel over `deadline niet vermeld`.
4. **Engels.** Antwoord en taken staan in het Engels. Daar staat nog geen regel voor, tenzij je die in stap 3 schreef. Een goede nieuwe regel: «Schrijf antwoorden en nieuwe taken in het Nederlands, ook als de opdracht kort is.»

Het juiste bord staat in de [referentie](referentie/uitdaging/bord.md). De kick-off is een afspraak, geen taak, en de eindpresentatie krijgt geen datum. Meer uitleg in [oplossing.md](referentie/uitdaging/oplossing.md).

</details>

Bewaar beide repo's. In de [integratieproef](../integratie/leerpad.md) van week 12 gebruik je dezelfde afspraken op nieuw lesmateriaal.

## Extra · één AGENTS.md voor meerdere projecten

Dit is optioneel, voor wie sneller klaar is.

**Opdracht**

1. Maak naast `mijnAgentsRepo` een lege map `anderProject` en open ze in de editor.
2. Maak in de terminal van `anderProject` een verwijzing naar je gedeelde afspraken:
   - **macOS en Linux:** `ln -s ../mijnAgentsRepo/AGENTS.md AGENTS.md`
   - **Windows PowerShell** (Developer Mode of beheerdersrechten): `New-Item -ItemType SymbolicLink -Path AGENTS.md -Target (Resolve-Path ..\mijnAgentsRepo\AGENTS.md).Path`
3. Start een nieuwe Codex-chat in `anderProject` en vraag: «Citeer de eerste regel uit `AGENTS.md`.»

**Klaar als:** de agent de regel citeert, of je weet dat je harnas de verwijzing niet volgt.

Zo'n **symlink** is een verwijzing naar een bestand elders. Pas je de regel in `mijnAgentsRepo` aan, dan geldt ze in elk project. Een sandbox kan het doel buiten de werkmap blokkeren, en Git bewaart alleen de verwijzing. Werkt het niet, gebruik dan een gewone kopie zoals in stap 5.

Sommige harnassen hebben ook een **memory**: een bestand met bevestigde voorkeuren dat alleen groeit als jij erom vraagt. Het verschil met de rest: `AGENTS.md` bevat regels, het journal wat je besliste, memory wat je over jezelf wil laten onthouden.

## Voor de docent

### Tijdsindeling

Gebruik de [Marp-slides](cursus/slides.md). Studenten doen elke stap meteen mee.

| Verstreken tijd | Stappen |
| --- | --- |
| 0–20 min | 1 · Vertrekpunt |
| 20–60 min | 2–3 · Repo naast de vault en een eigen afspraak |
| 60–100 min | 4 · Journal, prompt en commit |
| 100–115 min | Pauze |
| 115–150 min | 5 · `AGENTS.md` in de vault |
| 150–200 min | 6 · Test in een nieuwe sessie |
| 200–240 min | 7 · Uitdaging en nabespreking |

### Nabespreking van de uitdaging

Vraag welke fout het vaakst voorkwam en welke regel ontbrak. Laat twee studenten hun nieuwe regel voorlezen en vraag de groep: kun je die regel naast een diff leggen en ja of nee zeggen? De vaste antwoorden staan in [oplossing.md](referentie/uitdaging/oplossing.md).

### Vaste antwoorden voor stap 6

Na de test staan onder `## Te doen` vier taken: de twee van het startbord, de spreeknotitie (vrijdag 11 december 2026, 17.00 uur) en oefenen met een timer (`deadline niet vermeld`). De feedbacktaak staat er één keer. De definitieve presentatie krijgt geen datum.
