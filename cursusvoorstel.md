# Cursusvoorstel: Productief werken met AI en basistools

**Voor:** eerste jaar bachelor Elektronica-ICT (VIVES Brugge)  
**Studiepunten:** 5 ECTS  
**Voorgesteld semester:** semester 2, met een lichte variant in semester 1 als de opleiding dat verkiest  
**Werkvorm:** 12 lesweken × 4 contacturen (1 uur theorie + 3 uur labo), plus zelfstandig werk  
**Taal:** Nederlands, met Engelse Git- en toolterminologie  
**Status:** voorstel ter bespreking, 2 december 2026

---

## 1. Samenvatting

Eerstejaars Elektronica-ICT gebruiken AI vandaag vooral als een chatbot voor korte vragen. Deze cursus leert hen AI gericht inzetten als hulpmiddel bij studie, code, documentatie en projectwerk. De rode draad is niet "AI bouwen", maar **AI aansturen, controleren en verantwoorden**.

De student leert vier basisvaardigheden die elkaar versterken:

1. **Een terminal gebruiken** op Linux, macOS en Windows.
2. **Met Git en GitHub werken** als veiligheidsnet en samenwerkingsinstrument.
3. **Begrijpen hoe een AI-systeem is opgebouwd** (model, tokens, context, agent, harnas/harness, tools) en hoe je dat veilig gebruikt.
4. **Een persoonlijke AGENTS-repo opbouwen** met instructies, een logboek, memory en herbruikbare prompts, en die via een symlink in elk project activeren.

De cursus is bewust breed en praktisch. Studenten leren de *wat* en *waarom* zelf beheersen; de AI mag de *hoe* leveren; de student bewijst dat de *hoe* klopt. Basisbediening wordt zonder AI getoetst, complexere taken met AI en met verplichte verificatie.

---

## 2. Waarom deze cursus?

### 2.1 Het probleem

De meeste studenten kunnen een vraag stellen aan ChatGPT, maar:

- ze geven te weinig context en krijgen daardoor generieke antwoorden;
- ze controleren AI-output niet en nemen fouten over;
- ze kennen het verschil niet tussen een model, een agent en een tool;
- ze werken nog met losse bestanden en kopiëren code handmatig;
- ze hebben geen versiebeheer en verliezen werk;
- ze beseffen niet welke gegevens ze naar een AI-provider sturen;
- ze weten niet hoe ze een agent veilig in een lokale map laten werken.

### 2.2 Waarom nu, in het eerste jaar

- Git en GitHub staan al in het programma van semester 2 (B3N162). Deze cursus versterkt die basis en breidt ze uit naar samenwerking en AI-ondersteund werk.
- Studenten gebruiken vanaf semester 2 projecten en code waarvoor versiebeheer en documentatie nodig zijn.
- De arbeidsmarkt verwacht dat beginnende professionals met AI kunnen werken, maar ook dat ze de grenzen kennen.
- Hoe vroeger studenten een goede werkwijze aanleren, hoe minder ze later foute gewoonten moeten afleren.

### 2.3 Wat deze cursus niet is

- Geen cursus machine learning of modeltraining. Dat hoort bij B3N216 (AI-programmeren) en B3N213 (AI-grondslagen).
- Geen volledige Linux-beheercursus. Dat is het aparte Linux-traject.
- Geen volledige programmeercursus. Python en C blijven bij hun eigen OPO's.
- Geen vendor-training voor één tool. De concepten blijven bruikbaar als Codex, Claude Code of Pi veranderen.
- Geen advanced Git (rebase, submodules, hooks) tot in detail. Die onderwerpen komen alleen conceptueel aan bod.

---

## 3. Positionering in het curriculum

| Aspect | Voorstel |
| --- | --- |
| **Doelgroep** | Eerste jaar bachelor Elektronica-ICT, gemeenschappelijk voor de latere richtingen Elektronica en ICT |
| **Voorkennis** | Basiscomputergebruik. Geen programmeer- of Git-voorkennis vereist. Basiskennis Python en Linux uit semester 1 is mooi meegenomen. |
| **Semester** | Voorkeur semester 2, parallel met B3N162 (C, debugging, Git/GitHub) en B3N163 (project). |
| **Relatie tot B3N162** | B3N162 gebruikt Git in een Linux- en C-context. Deze cursus leert Git als algemeen werkinstrument en voegt GitHub-samenwerking, issues en pull requests toe. Afstemmen zodat dezelfde repo en hetzelfde project kunnen terugkomen. |
| **Relatie tot B3N216/B3N213** | Daar bouwen studenten AI-toepassingen. Hier leren ze AI-toepassingen aansturen. |
| **Relatie tot het Linux-traject** | Het Linux-traject heeft een hoofdstuk over AI-agents op Linux. Deze cursus is breder, cross-platform en eenvoudiger; hergebruik de concepten, maar vermijd dubbele labo's. |
| **Relatie tot B3N163** | Het integratieproject kan aansluiten bij het projectvak: dezelfde repo, dezelfde documentatie, dezelfde oplevering. |

### Aanbeveling over het semester

**Semester 2 heeft de voorkeur.** Studenten hebben dan al een eerste programmeer- en Linuxbasis, en de cursus sluit aan bij B3N162 en B3N163. Als de opleiding AI-vaardigheden liever vroeger introduceert, kan een **lichte semester 1-variant** volstaan: alleen hoofdstuk 1, 2 en 4 (werkplek, terminal, hoe AI werkt), met de rest in semester 2. Dat vraagt wel afstemming met B3N156.

---

## 4. Eindcompetenties

Na deze cursus kan de student:

1. **AI-systemen verklaren.** Onderscheid maken tussen model, tokens, contextvenster, agent, harnas (harness), tool, sandbox en memory, en de gevolgen daarvan uitleggen voor veilig en effectief gebruik.
2. **Een terminal vlot en veilig gebruiken** op Linux, macOS en Windows: navigeren, bestanden en mappen beheren, processen opvolgen, een project klonen en starten, en eenvoudige scripts uitvoeren.
3. **Git en GitHub gebruiken** voor versiebeheer en samenwerking: repository, staging, commit, push, pull, branch, merge, issue, pull request, review, `.gitignore` en README.
4. **Doelgerichte prompts schrijven** met rol, doel, context, randvoorwaarden, voorbeelden, outputformaat en verificatie; AI-output kritisch beoordelen en verbeteren.
5. **Een AI-agent veilig in een lokale workspace inzetten**: workspace afbakenen, rechten en sandbox instellen, goedkeuringsstanden kiezen, diff en logs controleren, en een rollback voorzien.
6. **Een persoonlijke AGENTS-repo opbouwen en onderhouden** met `AGENTS.md`, een append-only journal, curated memory, een promptbibliotheek en optionele skills; die repo via een symlink in projecten activeren.
7. **Resultaten opleveren in agentvriendelijke formaten** (Markdown, code, tabellen, JSON/CSV) met bronnen, verificatie en een AI-verantwoording.
8. **Ethisch en verantwoord met AI omgaan**: privacy, GDPR, licenties, academische integriteit, kosten, duurzaamheid en beveiligingsrisico's zoals prompt injection.

---

## 5. Didactische visie

### 5.1 Rode draad

> **De student bezit de *wat* en *waarom*. De AI mag de *hoe* leveren. De student bewijst dat de *hoe* klopt.**

Deze zin komt uit de AI-herwerking van het Linux-traject en past ook hier. De cursus verschuift de nadruk van commando's uit het hoofd kennen naar het systeem begrijpen en een AI gericht aansturen.

### 5.2 Doorlopende case

Elke student bouwt doorheen de cursus een **persoonlijke AI-werkplek** op rond een klein data-project, bijvoorbeeld:

- een Python-script dat een CSV met sensormetingen samenvat;
- een Git-repo met README, `.gitignore` en een mapstructuur;
- een `AGENTS.md` met projectafspraken;
- een journal met wekelijkse notities;
- een promptbibliotheek;
- een veiligheidschecklist;
- een korte demo en reflectie.

De case groeit per week: mapstructuur → terminal → Git → AI-uitleg → prompt → agent → AGENTS-repo → integratie. Zo is er één verhaal in plaats van losse oefeningen.

### 5.3 Progressieve zelfstandigheid

| Fase | Wat de student krijgt | Wat de student zelf doet |
| --- | --- | --- |
| Start (week 1–3) | Stappenplan, screenshots, voorbeelden | Uitvoeren, controleren, eigen notities maken |
| Midden (week 4–8) | Doel, randvoorwaarden, acceptatiecriteria | Zelf de weg kiezen, AI inschakelen, verifiëren |
| Eind (week 9–12) | Open opdracht en rubric | Zelf plannen, agent aansturen, opleveren en verdedigen |

### 5.4 Basis zonder AI, verdieping met AI

- **Zonder AI getoetst:** terminalnavigatie, bestandsbeheer, Git-basis, Markdown, een eenvoudige commit en push.
- **Met AI toegelaten:** complexere scripts, debugging, documentatie, een agent een feature laten toevoegen, een repo laten analyseren.
- **Altijd verplicht:** een AI-verantwoording met prompt, output, controle en eigen correcties.

### 5.5 AI-verantwoording

Elk labo bevat een kort blok:

```markdown
## AI-verantwoording

- **Doel van de opdracht:**
- **Prompt (samengevat of volledig):**
- **Wat leverde de AI:**
- **Welke aannames controleerde ik:**
- **Hoe testte ik het resultaat:**
- **Wat corrigeerde ik zelf:**
- **Bewijs (pad, uitvoer of schermafbeelding):**
```

---

## 6. Cursusopbouw in 12 weken

| Week | Hoofdstuk | Thema | Labo | Bewijs | Rol van AI |
| --- | --- | --- | --- | --- | --- |
| 1 | Ch1 | Digitale werkplek en Markdown | Werkplek inrichten, portfolio-repo maken, eerste Markdown-document | Checklist + repo met README | AI legt begrippen uit; student controleert |
| 2 | Ch2 | Terminal 1: navigeren en bestanden | Paden, mappen, kopiëren, verplaatsen, verwijderen, `git clone` | Terminalverslag + mapstructuur | AI als uitlegger; student typt zelf |
| 3 | Ch2 | Terminal 2: processen, pakketten, scripts | Processen bekijken, tool installeren, klein script, pipe en exitcode | Script + uitvoerbewijs | AI schetst script; student reviewt en test |
| 4 | Ch3 | Git 1: lokaal versiebeheer | `init`, `add`, `commit`, `log`, `diff`, `.gitignore` | Repo met betekenisvolle geschiedenis | AI verklaart; student commit zelf |
| 5 | Ch3 | Git 2: GitHub en samenwerken | Remote, `push`, `pull`, branch, conflict, issue, pull request, review | Issue + PR + mergebewijs | AI reviewt een diff; student beslist |
| 6 | Ch4 | Hoe AI-systemen werken | Tokenizer, contextvenster, modelvergelijking, hallucinatie zoeken | Experimentverslag + uitleg | AI is het studieobject |
| 7 | Ch5 | Prompting 1: van vraag naar opdracht | Zwakke prompts herschrijven, promptbibliotheek opbouwen | Voor/na + promptbibliotheek | AI als tool; student evalueert |
| 8 | Ch5 | Prompting 2: output, verificatie en injectie | Structuur vragen (Markdown/JSON/CSV), bronnen controleren, injectie-demo | Verificatierapport + demo | AI als tool en tegenspeler |
| 9 | Ch6 | AI in de terminal 1: agent en harnas | Agent starten in veilige repo, read-only taak, wijziging, diff, revert, grens testen | Sessielog + diff review + grensbewijs | Agent in begrensde workspace |
| 10 | Ch6 | AI in de terminal 2: veilig en verantwoord | Risico-audit, sandbox/allowlist, secrets scan, back-up en herstel, incident simuleren | Veiligheidschecklist + incidentrapport | Agent onder beperkingen; student als supervisor |
| 11 | Ch7 | Je eigen AGENTS-repo | `AGENTS.md`, journal, memory, prompts, symlink, werking testen | AGENTS-repo + symlinkbewijs | Agent gebruikt de repo; student onderhoudt |
| 12 | Ch8 | Integratie en oplevering | Project afwerken, peer review, demo, reflectie | Eindrepo + demo + reflectie | Agent als assistent; student is eigenaar |

---

## 7. Inhoud per hoofdstuk

### Ch1 — Je digitale werkplek en Markdown (week 1)

**Doel:** een geordende werkplek en documentatie die mens en agent begrijpen.

- Mappenstructuur, bestandsnamen, back-ups, accounts en software.
- Wat is Markdown; headings, lijsten, tabellen, links, afbeeldingen, codeblokken, taaklijsten, Mermaid, LaTeX.
- Waarom Markdown beter werkt dan Word voor agentwerk: platte tekst, diffbaar, versieerbaar, overdraagbaar, geen vendor lock-in.
- Wanneer je toch een `.docx` of `.pdf` nodig hebt: Pandoc als brug.
- README, `CONTRIBUTING.md`, `LICENSE`, relatieve links, alt-tekst.
- Labo: portfolio-repo, README, eerste laboverslag in Markdown.
- Bewijs: werkplekchecklist en een repo met een leesbare README.

### Ch2 — Terminal basis (weken 2–3)

**Doel:** zonder GUI een project kunnen vinden, starten en onderzoeken.

- Wat is een shell, terminal, CLI en GUI.
- Navigatie: `pwd`, `cd`, `ls`/`dir`, absolute en relatieve paden, `~`, `.`, `..`, root en schijfletters.
- Bestanden: `mkdir`, `touch`, `cp`/`copy`, `mv`/`move`, `rm`/`del`, `cat`/`type`, `less`, een editor.
- Zoeken: `find`, `grep`, `which`/`where`.
- Processen: `ps`, `top`, `kill`, `jobs`, `&`.
- Pakketten: `apt`, `brew`, `winget`, `choco`.
- Stromen: pipe, `>`, `>>`, `2>`, exitcodes, `&&`.
- Een eerste script in Bash of PowerShell.
- Labo: mapstructuur maken, startrepo klonen, een script schrijven en de exitcode controleren.
- Bewijs: terminalverslag met commando's, uitvoer en een korte verklaring.

**Cross-platform tabel**

| Taak | Linux/macOS | Windows PowerShell | Windows CMD |
| --- | --- | --- | --- |
| Huidige map | `pwd` | `Get-Location` of `pwd` | `cd` |
| Inhoud tonen | `ls` | `Get-ChildItem` of `ls` | `dir` |
| Map wisselen | `cd pad` | `Set-Location pad` of `cd pad` | `cd /d pad` |
| Map maken | `mkdir` | `New-Item -ItemType Directory` of `mkdir` | `mkdir` |
| Kopiëren | `cp` | `Copy-Item` of `cp` | `copy` |
| Verplaatsen | `mv` | `Move-Item` of `mv` | `move` |
| Verwijderen | `rm` | `Remove-Item` of `rm` | `del` |
| Scherm wissen | `clear` | `Clear-Host` of `clear` | `cls` |
| Commando zoeken | `which` | `Get-Command` of `where.exe` | `where` |
| Omgevingsvariabele | `echo $VAR` | `$env:VAR` | `%VAR%` |
| Padscheiding | `/` | `\` of `/` | `\` |
| Hoofdlettergevoelig | ja | nee | nee |
| Regeleinden | LF | CRLF | CRLF |

**Aanbeveling:** gebruik op Windows **Git Bash** of **WSL** voor de cursus, maar leer ook PowerShell kennen. Zo blijft de cursus consistent zonder de platformverschillen te verbergen.

### Ch3 — Git en GitHub (weken 4–5)

**Doel:** werk nooit meer kwijt en leer samenwerken via een gedeelde repo.

- Wat is versiebeheer; wat is Git; wat is GitHub; wat is een repository.
- Working tree, staging area, commit, history, diff.
- `git init`, `git status`, `git add`, `git commit`, `git log`, `git diff`, `git restore`.
- Remote, `origin`, `git clone`, `git push`, `git pull`, `git fetch`.
- Branch, merge, conflict oplossen.
- Issue, pull request, review, fork.
- `.gitignore`, README, LICENSE, commitboodschappen, atomic commits.
- `revert`, `reset` en `restore` conceptueel; wanneer je ze gebruikt en wanneer niet.
- SSH-sleutels versus HTTPS en personal access tokens.
- GitHub Student Developer Pack, GitHub Desktop als optionele GUI.
- "Git is geen back-up": een remote is geen vervanging voor een echte back-up.
- Labo: lokale repo, meerdere commits, branch, conflict, push, issue, PR, review en merge.
- Bewijs: repo met geschiedenis, een gesloten issue en een gemergde pull request.

### Ch4 — Hoe AI-systemen werken (week 6)

**Doel:** begrijpen wat er onder de motorkap zit, zodat je het gereedschap bewust kiest.

- Model, training en inferentie, parameters, transformer, next-token prediction.
- Tokens, tokenisatie, contextvenster, kosten en limieten.
- Embeddings, vectorzoekopdrachten en RAG.
- Fine-tuning versus prompting versus RAG.
- Temperatuur, determinisme en creativiteit.
- Multimodale modellen (tekst, beeld, audio, code).
- Hallucinatie, bias, knowledge cutoff en onzekerheid.
- Systeem-, gebruiker- en assistentberichten.
- Tools en function calling.
- De agent-loop: waarnemen, plannen, handelen, observeren.
- Harnas (harness): orchestratie, rechten, sandbox, contextbeheer, memory en logging.
- MCP (Model Context Protocol) als standaard voor toolkoppelingen.
- Lokaal versus cloud: privacy, kost, snelheid en kwaliteit.

```mermaid
flowchart TD
    S[Student] -->|doel, context, grenzen| H[Harness]
    H -->|stuurt prompt| M[Model]
    M -->|stelt tool call voor| H
    H -->|voert uit binnen rechten| T[Tools]
    T --> W[Workspace]
    T -->|resultaat| H
    H -->|observatie| M
    M -->|antwoord| S
```

**Analogie:** het model is het brein, het harnas is het kantoor met de sleutels, de tools zijn de handen, de workspace is het bureau, en memory is het notitieboek.

- Labo: tokenizer verkennen, contextvenster testen, twee modellen vergelijken, een hallucinatie opsporen.
- Bewijs: een korte uitleg in eigen woorden en een experimentverslag.

### Ch5 — Prompting (weken 7–8)

**Doel:** van een vage vraag naar een controleerbare opdracht.

- Anatomie van een goede prompt: rol, doel, context, randvoorwaarden, voorbeelden, outputformaat, verificatie, publiek en deadline.
- Technieken: few-shot, decomposition, verduidelijkende vragen laten stellen, alternatieven vragen, aannames en risico's laten benoemen, self-critique, itereren.
- Antipatronen: vaag blijven, geen context geven, alles in één keer vragen, blind vertrouwen, geheimen plakken, licenties negeren.
- Outputformaten: Markdown, tabellen, codeblokken, JSON, CSV, YAML, Mermaid, LaTeX.
- Waarom Markdown vaak beter is dan Word voor agentwerk; wanneer je toch een documentformaat nodig hebt.
- Contextbeheer: wat past in het contextvenster, samenvatten, opdelen, bronnen meegeven.
- Verificatie: bronnen controleren, testgevallen, expected output, exitcodes, tweede bron.
- Prompt injection: instructies in bestanden, webpagina's of data nooit blind volgen.
- Modelkeuze: snel versus redenerend, klein versus groot, lokaal versus cloud, kost en privacy.
- Een promptbibliotheek opbouwen voor studie, code, debugging, samenvatten, plannen en reviewen.
- Labo: zwakke prompts herschrijven, een promptbibliotheek maken, gestructureerde output vragen en valideren, een injectie-demo uitvoeren.
- Bewijs: voor/na-prompts, een promptbibliotheek en een verificatierapport.

**Prompttemplate**

```text
Ik werk op <platform en versie>.
Mijn doel is <gewenst resultaat>.
Mijn situatie: <paden, bestanden, foutmelding, wat ik al deed>.
Randvoorwaarden: <rechten, deadline, wat niet mag veranderen>.
Publiek: <medestudent, docent, gebruiker>.
Geef:
1. een korte uitleg van je aanpak;
2. de stappen of bestanden, met elke optie uitgelegd;
3. je aannames en de risico's;
4. een veilige test of dry-run die niets wijzigt;
5. hoe ik zie dat het resultaat correct is;
6. het resultaat in Markdown, met codeblokken en een tabel waar nuttig.
```

### Ch6 — AI in de terminal en veilig werken (weken 9–10)

**Doel:** een agent lokaal inzetten zonder dataverlies of ongewenste acties.

- Wat is een CLI-agent; wat is het verschil met een chatbot.
- Codex, Claude Code en Pi: installatie, aanmelding, starten in de projectmap.
- `pwd` controleren vóór je start; nooit in je thuismap beginnen.
- Goedkeuringsstanden: read-only/plan, ask for approval, approve for me.
- Tools: lezen, schrijven, zoeken, shell, web.
- Contextbestanden: `AGENTS.md`, `CLAUDE.md`, `.cursorrules`.
- Sessielogs, hervatten, kosten en limieten.
- Git-integratie: commit vóór je start, werk op een branch, review de diff, rollback.
- Wat een agent wel kan: bestanden lezen en wijzigen, commando's uitvoeren, tests draaien, documentatie schrijven, een project analyseren.
- Wat een agent niet kan: je intentie raden, correctheid garanderen, GUI-apps betrouwbaar bedienen, juridische of ethische verantwoordelijkheid dragen, buiten zijn rechten treden als het harnas dat blokkeert.
- Risico's: destructieve commando's, data-exfiltratie, prompt injection, supply chain, licentiebesmetting, kosten op hol.
- Good practices: least privilege, sandbox/VM/container, geen `sudo` of administrator, geheimen in omgevingsvariabelen, `.gitignore`, back-ups, kleine opdrachten, tests, diff review, audit, kill switch.
- Labo: veilige repo, read-only taak, een feature laten toevoegen, diff reviewen, revert, grens testen (agent mag niet buiten de workspace schrijven), risico-audit, incident simuleren.
- Bewijs: sessielog, diff review, grensbewijs, veiligheidschecklist en incidentrapport.

**Vergelijking van de drie voorbeeldtools**

| Tool | Aard | Goedkeuring | Let op |
| --- | --- | --- | --- |
| **Codex** | Terminalagent van OpenAI | Read-only, on-request, auto | Sandbox en approval zijn aparte instellingen; controleer per versie |
| **Claude Code** | Terminalagent van Anthropic | Planmodus, standaard, automatisch aanvaarden | Leest `CLAUDE.md`; bypass alleen bewust |
| **Pi** | Minimale terminalagent | Standaard snel, weinig goedkeuring | Leest `AGENTS.md`; gebruik een sandbox of wegwerp-VM |

> De namen, knoppen en vlaggen kunnen per versie verschillen. De principes blijven: workspace, rechten, sandbox, goedkeuring, logging en verificatie.

### Ch7 — Je eigen AGENTS-repo (week 11)

**Doel:** één centrale plek met blijvende context voor al je projecten.

**Structuur**

```text
mijn-agents/
  AGENTS.md              gedeelde werkwijze en veiligheidsregels
  journal/
    YYYY-MM.md           append-only logboek per maand
  memory/
    README.md            uitleg en afspraken
    <thema>.md           curated kennis, alleen op verzoek
  prompts/
    <taak>.md            herbruikbare prompts
  skills/
    <skill>/SKILL.md     optionele modulaire vaardigheden
  PROJECTS.md            optioneel: projectoverzicht
  inventory/             optioneel: machines en omgevingen
  bin/sync.sh            optioneel: commit en push in één stap
```

- `AGENTS.md`: rol, conventies, workflow, veiligheidsregels, tools, outputformaat en definition of done.
- Journal: `YYYY-MM.md`, append-only, met **Probleem → Oplossing → Reden**.
- Memory: alleen kennis die je bewust wilt bewaren; geen automatische dump van alles.
- Prompts: herbruikbare templates voor studie, code, debugging, review en documentatie.
- Skills: optionele, afgebakende vaardigheden met eigen instructies.
- Symlink: `ln -s /pad/naar/mijn-agents/AGENTS.md ./AGENTS.md` en idem voor `journal` en `memory`.
- Windows: `mklink` (als administrator) of Developer Mode; of gebruik een junction voor mappen.
- Absolute versus relatieve symlinks; wat gebeurt er als je de repo verplaatst.
- Instructiehiërarchie: globaal, project, submap.
- Context engineering: kort, concreet, testbaar; geen ellenlange prompts; progressieve openbaring.
- Veiligheid: geen geheimen in de repo, review vóór commit, symlinks omzeilen geen bestandsrechten.
- Labo: eigen AGENTS-repo bouwen, symlinken in het project, controleren dat de agent de instructies leest.
- Bewijs: repo, symlinkbewijs en een korte uitleg van je keuzes.

### Ch8 — Integratie en oplevering (week 12)

**Doel:** alles samenbrengen in een reproduceerbaar en verdedigbaar resultaat.

- Reproduceerbaarheid: versies, paden, startcommando's, testdata.
- Overdracht: README, installatie, voorbeeld, bekende beperkingen.
- Peer review: lees elkaars repo, test de installatie, geef concrete feedback.
- Demo: toon wat werkt, wat niet, en waarom.
- Reflectie: wat deed de AI, wat deed jij, wat controleerde je, wat zou je anders doen.
- AI-verantwoording en procesbewijs.
- Labo: project afwerken, peer review, demo, retrospective.
- Bewijs: eindrepo, demo, reflectie en peerreviewformulier.

---

## 8. Extra topics die ik voorstel

Deze topics zijn niet allemaal een apart hoofdstuk waard, maar ze horen in deze cursus thuis. Ze zijn deels al verwerkt; de tabel zegt waar.

| Topic | Waarom | Waar inzetten |
| --- | --- | --- |
| **Privacy en GDPR** | Studenten plakken nu vaak persoonsgegevens, klantdata of sleutels in prompts. | Ch5 en Ch6, met een vaste checklist |
| **Academische integriteit en AI-beleid** | Duidelijkheid over wat mag, wat je moet vermelden en hoe je je werk verdedigt. | Ch1, Ch5 en evaluatie |
| **Kritisch denken en hallucinatie** | AI klinkt overtuigend, ook als ze fout zit. | Ch4 en Ch5, met verificatieoefeningen |
| **Licenties en auteursrecht** | Code en tekst hebben voorwaarden; AI-output is niet automatisch vrij. | Ch3 en Ch6, met `choosealicense.com` |
| **Kosten en duurzaamheid** | Grote modellen kosten geld en energie; kies bewust. | Ch4 en Ch6, met een kostenraming |
| **Beveiliging en prompt injection** | Een agent die bestanden leest, kan ook kwaadwillige instructies tegenkomen. | Ch5 en Ch6, met een demo |
| **Back-ups en digitale hygiëne** | Git is geen back-up; dataverlies is duur. | Ch1 en Ch3, met 3-2-1-principe |
| **Samenwerken en code review** | Professioneel werk gebeurt in team en met review. | Ch3 en Ch8 |
| **Automatisering en scripting** | Kleine scripts besparen tijd en maken werk reproduceerbaar. | Ch2 en Ch6 |
| **Data-analyse en visualisatie** | Een CSV samenvatten en visualiseren is een kernvaardigheid in Elektronica-ICT. | Doorlopende case |
| **AI in elektronica en ICT** | Datasheets, embedded code, debugging, testgeneratie, documentatie. | Ch4 en Ch8, met domeinvoorbeelden |
| **Model- en toolandschap** | ChatGPT, Claude, Gemini, Copilot, lokale modellen; hoe kies je? | Ch4 |
| **Reproduceerbaarheid** | Een project moet op een andere machine opnieuw werken. | Ch8 |
| **Notities en kennisbeheer** | Een eigen journal en memory maken leren efficiënter. | Ch7 |
| **Presenteren en overdragen** | Een demo en een README zijn deel van het werk. | Ch8 |
| **Toegankelijkheid en inclusie** | AI mag drempels verlagen, niet verhogen. | Ch1 en Ch5 |
| **EU AI Act (bewustzijn)** | Studenten moeten weten dat AI regels heeft, zonder jurist te worden. | Ch4 en Ch6, kort |
| **Loopbaan en portfolio** | Een GitHub-profiel en een goede README helpen bij stage en sollicitatie. | Ch8 |
| **Over-reliance en skill atrophy** | Niet alles uitbesteden; basisvaardigheden blijven nodig. | Hele cursus, met AI-vrije ankerproeven |
| **Ethische cases en debat** | Leren argumenteren over AI-gebruik in beroep en samenleving. | Ch4 of Ch8, als discussie |

### Wat ik bewust niet toevoeg

- **Modeltraining en ML-wiskunde:** te diep voor 5 ECTS in jaar 1; hoort bij B3N216/B3N213.
- **Volledig Linux-beheer:** dat is het Linux-traject.
- **Advanced Git:** rebase, submodules en hooks alleen conceptueel.
- **Productie-DevOps:** CI/CD, Kubernetes en cloudinfrastructuur zijn te ver voor jaar 1.
- **Vendor-specifieke UI tot in detail:** de tools veranderen te snel; leer de principes.

---

## 9. Evaluatie

### 9.1 Weging

| Onderdeel | Gewicht | Wat het meet |
| --- | --- | --- |
| **Portfolio** | 30% | Wekelijkse labo's, AI-verantwoording, journal, promptbibliotheek |
| **Integratieproject** | 30% | Repo, documentatie, agentgebruik, veiligheid, demo, peer review |
| **Individueel praktijkexamen** | 40% | Zelfstandige beheersing van terminal, Git, prompting en agentveiligheid |

### 9.2 Praktijkexamen in twee delen

- **Deel A — zonder AI (50% van het examen):** navigeren, bestanden beheren, een repo maken, committen, een branch en een conflict oplossen, pushen, een issue aanmaken.
- **Deel B — met AI (50% van het examen):** een agent een kleine wijziging laten voorstellen in een sandbox, de diff controleren, een verboden actie laten weigeren, en de prompt en verificatie in Markdown documenteren.

Zo blijven de basisvaardigheden echt van de student, terwijl AI-regie ook meetelt.

### 9.3 Voorbeeldexamen

> Je krijgt een repo met een klein Python-project en een README die niet klopt.
>
> **Deel A:** navigeer naar de repo, maak een branch `fix-readme`, corrigeer de README, commit met een goede boodschap, push de branch en open een pull request. Maak ook een issue aan voor een ontbrekende test.
>
> **Deel B:** start een agent in een begrensde workspace. Laat hem een functie toevoegen die de CSV samenvat. Controleer de diff, draai de test, en bewijs dat de agent geen bestand buiten de workspace kan wijzigen. Documenteer je prompt, de output, je verificatie en je eigen correcties in Markdown.

### 9.4 Rubriccriteria

| Criterium | Onvoldoende | Voldoende | Sterk |
| --- | --- | --- | --- |
| Terminal en Git | Basishandelingen lukken niet zonder hulp | Zelfstandig, met kleine fouten | Vlot, veilig en met goede commitboodschappen |
| Prompting | Vage prompt, geen context | Duidelijke prompt met context en formaat | Doelgericht, met aannames, alternatieven en verificatie |
| AI-regie | Agent zonder grenzen of controle | Workspace, approval en diff review | Bewezen grens, rollback en audit |
| Documentatie | Onvolledig of onleesbaar | Leesbare README en laboverslag | Overdraagbaar, met bronnen en bewijs |
| Veiligheid en ethiek | Risico's niet gezien | Checklist toegepast | Risico's benoemd, gemitigeerd en verdedigd |
| Reflectie | Beschrijvend | Analyseert wat AI deed | Onderbouwt eigen rol en leerpunten |

### 9.5 AI-beleid

- **Basisvaardigheden:** zonder AI, met een korte praktische check.
- **Complexere taken:** AI toegelaten, met verplichte promptlog en verificatie.
- **Project:** AI toegelaten, maar de student verdedigt zijn keuzes mondeling en toont procesbewijs.
- **Examen:** deel A zonder AI, deel B met AI in een gecontroleerde omgeving.
- **Altijd:** geen persoonsgegevens, geen geheimen, geen vertrouwelijke data van derden.

---

## 10. Werkbelasting

5 ECTS komt in Vlaanderen neer op ongeveer 125–150 uur studietijd. Voorstel:

| Activiteit | Uren |
| --- | --- |
| 12 lesweken × 4 contacturen | 48 |
| Wekelijks zelfstandig oefenen (gemiddeld 2,5 uur) | 30 |
| Integratieproject | 30 |
| Examen voorbereiden en afleggen | 20 |
| Buffer, herhaling en feedback | 10 |
| **Totaal** | **138** |

Dat past binnen 5 ECTS zonder de student te overbelasten.

---

## 11. Randvoorwaarden en risico's

### 11.1 Minimale werkplek

| Onderdeel | Voorstel |
| --- | --- |
| **Laptop** | 8 GB RAM minimum, 16 GB aanbevolen; 20 GB vrije schijf; adminrechten of een portable installatie |
| **Editor** | VS Code met Markdown-preview en Git-integratie |
| **Terminal** | Ingebouwde terminal; op Windows Windows Terminal met Git Bash of WSL |
| **Git** | Git for Windows, Xcode Command Line Tools of de pakketbeheerder |
| **GitHub** | Gratis account; GitHub Student Developer Pack aanbevolen |
| **Python** | Bestaande installatie uit semester 1 |
| **Markdown** | VS Code; Obsidian optioneel |
| **AI** | Minstens één cloudassistent en één CLI-agent; optioneel een lokaal model via Ollama of LM Studio |
| **Documenten** | Pandoc optioneel voor `.docx`/`.pdf` |
| **Back-up** | OneDrive/Google Drive plus een Git-remote; 3-2-1-principe |

### 11.2 Accounts, privacy en kosten

- Gebruik waar mogelijk **gratis tiers** en **schoollicenties**.
- Vermijd verplichte betalende tools; voorzie een **lokaal model** als fallback.
- Geen echte persoonsgegevens, klantdata of geheimen in prompts of testrepo's.
- Documenteer welke data naar welke provider gaat.
- Spreek met IT af welke tools en netwerken toegelaten zijn.

### 11.3 Risico's en mitigatie

| Risico | Impact | Mitigatie |
| --- | --- | --- |
| Tools en versies veranderen | Materiaal veroudert | Concepten centraal; versiegebonden details per semester bijwerken |
| Betalende accounts | Ongelijkheid | Gratis tiers, schoollicenties, lokale modellen, uitleenlaptops |
| Privacylek | GDPR en vertrouwen | Testdata, `.gitignore`, secrets scan, vaste checklist |
| Destructieve agent | Dataverlies | Git, back-ups, sandbox, approval, geen adminrechten |
| Over-reliance | Basisvaardigheden verdwijnen | AI-vrije ankerproeven en mondelinge verdediging |
| Prompt injection | Data-exfiltratie | Untrusted content markeren, sandbox, netwerk beperken |
| Netwerk of firewall | Labo geblokkeerd | Offline fallback, vooraf gedownloade modellen |
| Werkdruk docent | Inconsistente begeleiding | Gedeeld materiaal, docenthandleiding, peer review |
| Vendor lock-in | Vaardigheden niet overdraagbaar | Meerdere tools, principes eerst |
| Fraude | Onbetrouwbare evaluatie | Procesbewijs, mondelinge verdediging, individueel examen |

### 11.4 Juridisch en ethisch

- **GDPR:** geen persoonsgegevens in prompts; data minimaliseren; bewaartermijnen respecteren.
- **EU AI Act:** bewustzijn van transparantie en hoog-risico-toepassingen, zonder juridische diepgang.
- **Academische integriteit:** duidelijke regels, AI-verantwoording en mondelinge verdediging.
- **Licenties:** open source respecteren; AI-gegenereerde code controleren; bronnen vermelden.
- **Auteursrecht:** geen beschermd materiaal plakken zonder toestemming.

---

## 12. Materialen en repositorystructuur

Ik stel dezelfde structuur voor als in de herbruikbare cursusprompt:

```text
README.md                        leerpad met links, voorkennis en benodigdheden
Ch1/
  cursus/                        theorie en Marp-slides
  workshop/
    student/                     opdracht voor studenten
    teacher/                     voorbereiding en begeleiding
    oplossing/                   uitgewerkte modeloplossing
    configs/student/             startbestanden
    configs/teacher/             referentiebestanden
  thuisopdracht/                 indien passend
  evaluatie/                     indien gevraagd
...
Ch8/opdracht/student/            integratieopdracht
```

Daarnaast:

- **Startrepo** `aiWerkplekStart` met een kleine CSV, een Python-script en een defecte README.
- **Templates:** `AGENTS.md`, `journal/YYYY-MM.md`, `memory/README.md`, `prompts/`, laboverslag en AI-verantwoording.
- **Slides:** Marp, 16:9, één kleurenpalet, circa 10 dia's per studiepunt als richtwaarde.
- **Toledo:** README, opdrachten, rubric en links; geen modeloplossingen in studentmateriaal.
- **Hergebruik:** concepten uit het Linux-traject (Ch3 AI-agents, Ch5 Git) en de AI-gids, maar eenvoudiger en cross-platform.

---

## 13. Implementatieplan

| Fase | Actie | Resultaat |
| --- | --- | --- |
| 1 | Beslissen over semester, naam, toolset en evaluatiegewicht | Goedgekeurd kader |
| 2 | Ch1 en Ch2 uitwerken en in een proefles testen | Werkende instap en feedback |
| 3 | Ch3 tot Ch8 uitwerken met labs, slides en oplossingen | Volledig cursusmateriaal |
| 4 | Docenten voorbereiden en labomgeving testen | Haalbare lespraktijk |
| 5 | Pilot draaien en studentfeedback verzamelen | Bijgestuurde cursus |
| 6 | Publiceren op Toledo en afstemmen met B3N162/B3N163 | Ingebed in het curriculum |

---

## 14. Open beslissingen

Deze punten wil ik met Mathieu afstemmen voor de uitwerking begint:

1. **Semester:** semester 2 (aanbevolen) of een gesplitste variant met semester 1?
2. **Cursusnaam:** "Productief werken met AI", "AI en basistools" of een andere naam?
3. **Tools:** welke CLI-agent is verplicht, welke optioneel? Zijn er schoolaccounts of moeten studenten een gratis tier gebruiken?
4. **Infrastructuur:** BYOD of labomachines? Welke mix van Windows, macOS en Linux?
5. **Git:** is B3N162 een strikte voorkennis, of start deze cursus bij nul?
6. **Evaluatie:** 30/30/40 zoals voorgesteld, of een andere verdeling?
7. **Examen:** twee delen (zonder/met AI) zoals voorgesteld?
8. **Project:** individueel of in duo's? Sluit het aan bij B3N163?
9. **Hergebruik:** hoe veel van het Linux-traject (Ch3/Ch5) nemen we over?
10. **AI-beleid:** hoe streng is de instelling, en wat moet in de examenregeling?

---

## 15. Bronnen en verder lezen

- Git-documentatie: <https://git-scm.com/doc>
- GitHub Docs: <https://docs.github.com>
- GitHub Student Developer Pack: <https://education.github.com/pack>
- AGENTS.md-standaard: <https://agents.md>
- OpenAI Codex CLI: <https://developers.openai.com/codex/cli/>
- Anthropic Claude Code: <https://docs.anthropic.com/en/docs/claude-code/overview>
- Pi: <https://pi.dev>
- Model Context Protocol: <https://modelcontextprotocol.io>
- Markdown Guide: <https://www.markdownguide.org>
- Pandoc: <https://pandoc.org>
- Choose a License: <https://choosealicense.com>
- OWASP Top 10 voor LLM-toepassingen: <https://owasp.org/www-project-top-10-for-large-language-model-applications/>
- GDPR: <https://gdpr.eu>
- EU AI Act: <https://artificialintelligenceact.eu>
- VIVES-studieprogramma Elektronica-ICT: <https://onderwijsaanbod.vives.be/opleidingen/n/SC_51917133>

---

## 16. Besluit

Dit voorstel levert een haalbare, praktische 5-ECTS-cursus op die aansluit bij het eerste jaar Elektronica-ICT. De student leert niet alleen prompts typen, maar ook de werkplek, het versiebeheer en de veiligheidsgrenzen beheersen. De combinatie van een doorlopende case, wekelijkse labo's, een integratieproject en een individueel praktijkexamen houdt de basisvaardigheden scherp en maakt AI-gebruik controleerbaar.

De belangrijkste meerwaarde zit in de combinatie: **terminal + Git + AI-begrip + veilige agent + eigen AGENTS-repo**. Elk onderdeel is op zich nuttig, maar samen vormen ze een werkwijze die studenten in elk volgend project kunnen hergebruiken.
