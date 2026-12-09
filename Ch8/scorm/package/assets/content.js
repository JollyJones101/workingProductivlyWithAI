/* Inhoud voor Ch8 — Een persoonlijke AGENTS-repo.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var AGENTS_TEMPLATE =
    "# Werkafspraken\n" +
    "\n" +
    "Deze repo bevat mijn persoonlijke werkafspraken voor AI-agents, mijn werkbesluiten en mijn herbruikbare prompts. De repo staat buiten elke oefenvault, zodat dezelfde afspraken in meerdere projecten gelden.\n" +
    "\n" +
    "## Afspraken voor elke opdracht\n" +
    "\n" +
    "- Werk alleen in de map die de opdracht noemt.\n" +
    "- Wijzig geen bestanden die de opdracht niet noemt.\n" +
    "- Toon vóór een grotere wijziging welke bestanden je zal aanpassen.\n" +
    "- Verzin geen feiten. Schrijf `niet vermeld` als de bron een datum, uur of plaats niet geeft.\n" +
    "- Gebruik alleen fictieve of gesaneerde gegevens.\n" +
    "- Maak geen commit en push niet zonder expliciete vraag.\n" +
    "- Meld een blokkade in plaats van een ontbrekende bron zelf aan te vullen.\n" +
    "\n" +
    "## Werkbesluiten\n" +
    "\n" +
    "- Leg een genomen besluit vast in `journal/YYYY-MM.md`, onderaan het bestand.\n" +
    "- Gebruik per besluit een kop met datum en project en daarna **Probleem**, **Oplossing** en **Reden**.\n" +
    "- Voeg alleen toe. Verwijder of herschrijf nooit een bestaande journalregel.\n" +
    "\n" +
    "## Prompts\n" +
    "\n" +
    "- Herbruikbare opdrachten staan in `prompts/`.\n" +
    "- Elke prompt noemt doel, context, formaat en acceptatiecriteria.\n" +
    "- Een prompt bevat geen echte persoonsgegevens, tokens of sleutels.";

  var JOURNAL_TEMPLATE =
    "# Journal · december 2026\n" +
    "\n" +
    "## 2026-12-02 · Ch8 · Persoonlijke AGENTS-repo\n" +
    "\n" +
    "- **Probleem.** De agent maakte in Ch6 een tweede takenlijst aan naast `bord.md`. De taken stonden daarna op twee plaatsen.\n" +
    "- **Oplossing.** Ik leg in `AGENTS.md` vast dat het bord altijd `bord.md` in de hoofdmap van de vault is en dat nieuwe taken onder `## Te doen` komen.\n" +
    "- **Reden.** Eén vaste plek is in de diff te controleren. Een tweede bestand splitst de taken en maakt de review onbetrouwbaar.\n" +
    "\n" +
    "## 2026-12-02 · Ch8 · Repo buiten de vault\n" +
    "\n" +
    "- **Probleem.** De afspraken golden alleen in de oefenvault.\n" +
    "- **Oplossing.** Ik bewaar de gedeelde afspraken in een aparte repo buiten de vault.\n" +
    "- **Reden.** Dezelfde regels gelden dan ook in een volgend project, zonder de vault te vervuilen.";

  var PROMPT_TEMPLATE =
    "# Prompt · Lesnotitie samenvatten\n" +
    "\n" +
    "## Doel\n" +
    "\n" +
    "Een afwezige medestudent laten terugvinden wat die moet onthouden, doen en plannen.\n" +
    "\n" +
    "## Context\n" +
    "\n" +
    "- Gebruik alleen de lesnotitie die ik hieronder noem als bron.\n" +
    "- De notitie staat in de oefenvault `miniVaultOefening`.\n" +
    "- Andere notities in de vault zijn geen bron voor deze opdracht.\n" +
    "\n" +
    "## Formaat\n" +
    "\n" +
    "- Markdown, met drie blokken: `samenvatting`, `taken` en `afspraken`.\n" +
    "- Eén afvinkitem per expliciete taak.\n" +
    "- Een tabel met datum, tijd, afspraak en plaats voor bevestigde afspraken.\n" +
    "\n" +
    "## Acceptatiecriteria\n" +
    "\n" +
    "- Elke bewering is terug te vinden in de bron.\n" +
    "- Een ontbrekende datum, tijd of plaats staat als `niet vermeld`.\n" +
    "- Onder elk blok staat de bronlink `[Lesnotities](lesnotities.md)`.\n" +
    "\n" +
    "## Kopieerbare opdracht\n" +
    "\n" +
    "```text\n" +
    "Vat de lesnotitie hieronder samen voor een afwezige medestudent.\n" +
    "Gebruik alleen deze notitie als bron.\n" +
    "\n" +
    "Geef drie Markdown-blokken: samenvatting, taken en afspraken.\n" +
    "- Eén afvinkitem per expliciete taak.\n" +
    "- Neem een deadline alleen over als de bron die bij de taak noemt.\n" +
    "- Neem alleen afspraken op met een datum of tijd uit de bron.\n" +
    "- Schrijf 'niet vermeld' voor elk ontbrekend gegeven.\n" +
    "- Zet onder elk blok de link [Lesnotities](lesnotities.md).\n" +
    "\n" +
    "BEGIN BRON\n" +
    "[Plak hier de volledige tekst van de lesnotitie.]\n" +
    "EINDE BRON\n" +
    "```";

  var VAULT_TEMPLATE =
    "# Werkafspraken voor deze vault\n" +
    "\n" +
    "Deze map is de oefenvault `miniVaultOefening` met fictieve lesnotities. De afspraken hieronder gelden alleen wanneer een agent in deze map start.\n" +
    "\n" +
    "## Gedeelde afspraken\n" +
    "\n" +
    "Overgenomen uit `mijnAgentsRepo/AGENTS.md`.\n" +
    "\n" +
    "- Werk alleen in de map die de opdracht noemt.\n" +
    "- Wijzig geen bestanden die de opdracht niet noemt.\n" +
    "- Toon vóór een grotere wijziging welke bestanden je zal aanpassen.\n" +
    "- Verzin geen feiten. Schrijf `niet vermeld` als de bron een datum, uur of plaats niet geeft.\n" +
    "- Gebruik alleen fictieve of gesaneerde gegevens.\n" +
    "- Maak geen commit en push niet zonder expliciete vraag.\n" +
    "\n" +
    "## Lokale afspraken\n" +
    "\n" +
    "- Het Kanban-bord staat in `bord.md` in de hoofdmap van deze vault. Gebruik altijd dat bestand en maak geen tweede bord of takenlijst aan.\n" +
    "- Nieuwe taken komen onder de kop `## Te doen` als `- [ ] ...`.\n" +
    "- Neem een deadline alleen over als de bron die bij de taak vermeldt. Schrijf anders `deadline niet vermeld`.\n" +
    "- De presentatienotitie is `lesnotitiesPresentatie.md`. De oorspronkelijke bron blijft `lesnotities.md`.\n" +
    "- Behoud in nieuwe notities de bronlink `[Lesnotities](lesnotities.md)`.\n" +
    "- Vraag toestemming voor je een bestaand bestand vervangt of verwijdert.\n" +
    "- Maak voor een grotere wijziging eerst een Git-checkpoint.";

  var TEST_PROMPT =
    "Noem eerst de lokale afspraken die in deze map gelden.\n" +
    "Controleer daarna of de drie taken uit lesnotitiesPresentatie.md in het bord staan.\n" +
    "Stel voor om uitsluitend ontbrekende taken toe te voegen, zonder dubbels.\n" +
    "Noem het doelbestand en de kop. Wijzig nog niets.";

  var START_COMMANDS =
    "# Windows PowerShell\n" +
    "Get-Location\n" +
    "Get-ChildItem -Name\n" +
    "git status\n" +
    "\n" +
    "# macOS en Linux\n" +
    "pwd\n" +
    "ls\n" +
    "git status";

  var REPO_COMMANDS =
    "# Windows PowerShell\n" +
    "New-Item -ItemType Directory -Path '.\\mijnAgentsRepo\\journal', '.\\mijnAgentsRepo\\prompts'\n" +
    "Set-Location -LiteralPath '.\\mijnAgentsRepo'\n" +
    "git init\n" +
    "\n" +
    "# macOS en Linux\n" +
    "mkdir -p mijnAgentsRepo/journal mijnAgentsRepo/prompts\n" +
    "cd mijnAgentsRepo\n" +
    "git init";

  var JOURNAL_COMMANDS =
    "# Windows PowerShell\n" +
    "Add-Content -LiteralPath '.\\journal\\2026-12.md' -Encoding UTF8 -Value @(\n" +
    "    ''\n" +
    "    '## 2026-12-02 · Ch8 · Repo buiten de vault'\n" +
    "    ''\n" +
    "    '- **Probleem.** De afspraken golden alleen in de oefenvault.'\n" +
    "    '- **Oplossing.** Ik bewaar de gedeelde afspraken in een aparte repo buiten de vault.'\n" +
    "    '- **Reden.** Dezelfde regels gelden dan ook in een volgend project, zonder de vault te vervuilen.'\n" +
    ")\n" +
    "Get-Content -LiteralPath '.\\journal\\2026-12.md' -Encoding UTF8\n" +
    "\n" +
    "# macOS en Linux\n" +
    "cat >> journal/2026-12.md <<'EINDE'\n" +
    "\n" +
    "## 2026-12-02 · Ch8 · Repo buiten de vault\n" +
    "\n" +
    "- **Probleem.** De afspraken golden alleen in de oefenvault.\n" +
    "- **Oplossing.** Ik bewaar de gedeelde afspraken in een aparte repo buiten de vault.\n" +
    "- **Reden.** Dezelfde regels gelden dan ook in een volgend project, zonder de vault te vervuilen.\n" +
    "EINDE\n" +
    "cat journal/2026-12.md";

  var PERSONAL_COMMIT =
    "git config --local user.name 'Noor Voorbeeld'\n" +
    "git config --local user.email 'noor@example.invalid'\n" +
    "git add -- AGENTS.md journal/2026-12.md prompts/samenvatten.md\n" +
    "git diff --cached --name-only\n" +
    "git commit -m \"Ch8: persoonlijke werkafspraken\"\n" +
    "git status --short";

  var VAULT_COMMIT =
    "# Windows PowerShell\n" +
    "git rev-parse --show-toplevel\n" +
    "Get-ChildItem -Name 'AGENTS.md'\n" +
    "git add 'AGENTS.md'\n" +
    "git commit -m \"Werkafspraken voor de oefenvault\"\n" +
    "git status\n" +
    "\n" +
    "# macOS en Linux\n" +
    "git rev-parse --show-toplevel\n" +
    "ls 'AGENTS.md'\n" +
    "git add 'AGENTS.md'\n" +
    "git commit -m \"Werkafspraken voor de oefenvault\"\n" +
    "git status";

  var FRESH_BOARD_COMMIT =
    "git add -- bord.md\n" +
    "git diff --cached --name-only\n" +
    "git commit -m \"Ch8: vers bord voor de test\"\n" +
    "git status --short";

  var RESTORE_COMMANDS =
    "# Windows PowerShell\n" +
    "git status --short\n" +
    "git diff HEAD\n" +
    "git restore --source=HEAD --staged --worktree -- 'bord.md'\n" +
    "git status\n" +
    "\n" +
    "# macOS en Linux\n" +
    "git status --short\n" +
    "git diff HEAD\n" +
    "git restore --source=HEAD --staged --worktree -- 'bord.md'\n" +
    "git status";

  var SYMLINK_COMMANDS =
    "# Windows PowerShell · vereist Developer Mode of beheerdersrechten\n" +
    "Get-Location\n" +
    "New-Item -ItemType SymbolicLink -Path '.\\AGENTS.md' -Target (Resolve-Path '..\\mijnAgentsRepo\\AGENTS.md').Path\n" +
    "Get-Content -LiteralPath '.\\AGENTS.md'\n" +
    "\n" +
    "# macOS en Linux\n" +
    "pwd\n" +
    "ln -s ../mijnAgentsRepo/AGENTS.md ./AGENTS.md\n" +
    "cat './AGENTS.md'";

  var SVG_STRUCTURE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="stTitle stDesc">
  <title id="stTitle">Twee repo's met elk een eigen taak</title>
  <desc id="stDesc">Buiten de vault staat mijnAgentsRepo met AGENTS.md, journal en prompts. In de vault staat miniVaultOefening met een eigen AGENTS.md, bord.md en de lesnotities.</desc>
  <rect x="20" y="30" width="340" height="240" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="60" font-size="15" font-weight="700" fill="#0b5a54">Buiten de vault</text>
  <text x="40" y="84" font-size="13" fill="#4a5c66">mijnAgentsRepo</text>
  <rect x="40" y="100" width="300" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="122" font-size="13" fill="#14232b">AGENTS.md · gedeelde afspraken</text>
  <rect x="40" y="144" width="300" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="166" font-size="13" fill="#14232b">journal/2026-12.md · besluiten</text>
  <rect x="40" y="188" width="300" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="210" font-size="13" fill="#14232b">prompts/samenvatten.md · opdracht</text>
  <text x="40" y="252" font-size="12" fill="#4a5c66">Reist mee naar elk project.</text>
  <rect x="400" y="30" width="340" height="240" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="420" y="60" font-size="15" font-weight="700" fill="#0b5a54">In de vault</text>
  <text x="420" y="84" font-size="13" fill="#4a5c66">miniVaultOefening</text>
  <rect x="420" y="100" width="300" height="34" rx="6" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="436" y="122" font-size="13" fill="#14232b">AGENTS.md · gedeeld + lokaal</text>
  <rect x="420" y="144" width="300" height="34" rx="6" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="436" y="166" font-size="13" fill="#14232b">bord.md · het enige Kanban-bord</text>
  <rect x="420" y="188" width="300" height="34" rx="6" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="436" y="210" font-size="13" fill="#14232b">lesnotities.md · de bron</text>
  <text x="420" y="252" font-size="12" fill="#4a5c66">Blijft bij dit project.</text>
</svg>`;

  var SVG_DISCOVERY = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="dcTitle dcDesc">
  <title id="dcTitle">Waar een agent zijn instructies zoekt</title>
  <desc id="dcDesc">Drie niveaus: globaal in je account, project in de Git-hoofdmap en sessie in je prompt. De regel het dichtst bij de werkmap wint bij tegenspraak.</desc>
  <defs><marker id="dcArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="40" y="20" width="680" height="56" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="44" font-size="14" font-weight="700" fill="#0b5a54">Globaal · jouw account</text>
  <text x="60" y="64" font-size="12" fill="#4a5c66">~/.codex/AGENTS.md · ~/.claude/CLAUDE.md · afspraken voor al je projecten</text>
  <rect x="40" y="96" width="680" height="56" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="120" font-size="14" font-weight="700" fill="#0b5a54">Project · Git-hoofdmap tot startmap</text>
  <text x="60" y="140" font-size="12" fill="#4a5c66">AGENTS.md of CLAUDE.md · afspraken voor dit project</text>
  <rect x="40" y="172" width="680" height="56" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="60" y="196" font-size="14" font-weight="700" fill="#0b5a54">Sessie · je prompt</text>
  <text x="60" y="216" font-size="12" fill="#4a5c66">Deze ene opdracht · geldt niet in een volgende sessie</text>
  <line x1="380" y1="76" x2="380" y2="94" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <line x1="380" y1="152" x2="380" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <text x="380" y="262" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Bij tegenspraak wint de regel het dichtst bij de werkmap.</text>
  <text x="380" y="284" text-anchor="middle" font-size="12" fill="#4a5c66">Een repo naast de vault valt buiten het automatische zoekpad.</text>
</svg>`;

  var SVG_JOURNAL = `
<svg viewBox="0 0 760 280" role="img" aria-labelledby="jrTitle jrDesc">
  <title id="jrTitle">Het journal is een append-only log</title>
  <desc id="jrDesc">Bestaande notities blijven ongewijzigd. Een nieuwe notitie komt onderaan. Een correctie wordt een nieuwe notitie, geen bewerkte regel.</desc>
  <defs><marker id="jrArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="40" y="20" width="560" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="44" font-size="13" font-weight="700" fill="#14232b">2026-12-02 · Ch8 · Persoonlijke AGENTS-repo</text>
  <text x="60" y="64" font-size="12" fill="#4a5c66">Probleem · Oplossing · Reden · blijft staan</text>
  <rect x="40" y="92" width="560" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="116" font-size="13" font-weight="700" fill="#14232b">2026-12-02 · Ch8 · Repo buiten de vault</text>
  <text x="60" y="136" font-size="12" fill="#4a5c66">Probleem · Oplossing · Reden · blijft staan</text>
  <rect x="40" y="164" width="560" height="60" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="60" y="188" font-size="13" font-weight="700" fill="#0b5a54">Nieuwe notitie · onderaan toevoegen</text>
  <text x="60" y="208" font-size="12" fill="#4a5c66">Ook een correctie is een nieuwe notitie</text>
  <line x1="620" y1="20" x2="620" y2="224" stroke="#0f766e" stroke-width="2" marker-end="url(#jrArrow)"/>
  <text x="636" y="120" font-size="12" font-weight="700" fill="#0b5a54">alleen</text>
  <text x="636" y="138" font-size="12" font-weight="700" fill="#0b5a54">toevoegen</text>
  <text x="380" y="258" text-anchor="middle" font-size="13" fill="#4a5c66">&gt;&gt; voegt achteraan toe; &gt; vervangt het hele bestand.</text>
</svg>`;

  var SVG_TESTLOOP = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="tlTitle tlDesc">
  <title id="tlTitle">De leerlus van de test in een nieuwe sessie</title>
  <desc id="tlDesc">Start een nieuwe sessie, laat de agent de afspraken noemen, beoordeel de diff met Git en de bron, herstel of behoud, pas zo nodig de afspraak aan en herhaal de test.</desc>
  <defs><marker id="tlArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="40" y="30" width="200" height="70" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="140" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">1. Nieuwe sessie</text>
  <text x="140" y="80" text-anchor="middle" font-size="12" fill="#4a5c66">in de vault starten</text>
  <rect x="300" y="30" width="200" height="70" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="400" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">2. Afspraken noemen</text>
  <text x="400" y="80" text-anchor="middle" font-size="12" fill="#4a5c66">welk bestand is gelezen?</text>
  <rect x="560" y="30" width="180" height="70" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="650" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">3. Diff beoordelen</text>
  <text x="650" y="80" text-anchor="middle" font-size="12" fill="#4a5c66">met Git en de bron</text>
  <rect x="560" y="180" width="180" height="70" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="650" y="210" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">4. Herstel of behoud</text>
  <text x="650" y="230" text-anchor="middle" font-size="12" fill="#4a5c66">en leg besluit vast</text>
  <rect x="300" y="180" width="200" height="70" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="400" y="210" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">5. Regel aanscherpen</text>
  <text x="400" y="230" text-anchor="middle" font-size="12" fill="#4a5c66">alleen bij een fout</text>
  <line x1="240" y1="65" x2="298" y2="65" stroke="#0f766e" stroke-width="2" marker-end="url(#tlArrow)"/>
  <line x1="500" y1="65" x2="558" y2="65" stroke="#0f766e" stroke-width="2" marker-end="url(#tlArrow)"/>
  <line x1="650" y1="100" x2="650" y2="178" stroke="#0f766e" stroke-width="2" marker-end="url(#tlArrow)"/>
  <line x1="560" y1="215" x2="502" y2="215" stroke="#0f766e" stroke-width="2" marker-end="url(#tlArrow)"/>
  <path d="M300,215 L140,215 L140,102" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#tlArrow)"/>
  <text x="380" y="278" text-anchor="middle" font-size="13" fill="#4a5c66">De agent mag uitleggen; jij controleert de uitvoer.</text>
</svg>`;

  window.COURSE = {
    id: "ch8",
    kicker: "Hoofdstuk 8 · Elektronica-ICT",
    title: "Een persoonlijke AGENTS-repo",
    mission: "Bouw een persoonlijke AGENTS-repo met afspraken die een nieuwe sessie echt toepast.",
    objectives: [
      "Schrijf korte, testbare afspraken.",
      "Leg werkbesluiten vast in een journal.",
      "Test de afspraak in een nieuwe sessie."
    ],
    intro: {
      eyebrow: "Hoofdstuk 8 · Elektronica-ICT · eerste jaar",
      title: "Een persoonlijke AGENTS-repo",
      lead:
        "In Ch6 gaf je een agent een les om samen te vatten, vulde hij het bord aan en stelde hij links voor. In Ch7 gebruikte je AI als privéleraar. Wat je in die prompts zette, zou je volgende keer opnieuw moeten typen. In dit leerpad leg je die afspraken vast op een plek die de agent zelf leest.",
      body:
        "<p>Je maakt buiten de vault een persoonlijke repo <code>mijnAgentsRepo</code> met gedeelde werkafspraken, een werkjournal en één herbruikbare prompt. Daarna plaats je een <code>AGENTS.md</code> in de hoofdmap van <code>miniVaultOefening</code> met de afspraken die alleen daar gelden. Ten slotte start je een nieuwe sessie en controleer je of de agent het juiste doelbestand gebruikt.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Elke keer dat je een agent start, typ je opnieuw dezelfde afspraken: geen verzonnen datums, gebruik dat bord, hou het kort, schrijf in het Nederlands. Soms vergeet je er één, en dan gaat het net mis: een verzonnen deadline, een tweede bord, een antwoord in het Engels. Je bent meer tijd kwijt aan je opdracht herhalen dan aan het werk zelf.</p>" +
        "<p>In dit hoofdstuk leg je die afspraken één keer vast in een persoonlijke repo en een <code>AGENTS.md</code> in je vault. Je leert een journal bijhouden en een herbruikbare prompt bewaren. Daarna start je een nieuwe sessie en controleer je of de agent je afspraken echt toepast. De afspraken en de controle blijven van jou.</p>" +
        "</div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>elf stappen</strong>. Elke stap heeft een controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen chataccount nodig</strong>.</li>" +
        "</ul></div>" +
        fig(SVG_STRUCTURE, "Twee repo's, twee taken: de persoonlijke repo reist mee, de vault-AGENTS.md blijft bij het project.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        "<h2>De vier bestanden die je maakt</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Bestand of map</th><th>Waar</th><th>Wat vind je erin?</th></tr>" +
        "<tr><td><code>mijnAgentsRepo/AGENTS.md</code></td><td>buiten de vault</td><td>Gedeelde afspraken voor elke opdracht</td></tr>" +
        "<tr><td><code>mijnAgentsRepo/journal/2026-12.md</code></td><td>buiten de vault</td><td>Genomen werkbesluiten, alleen aanvullen</td></tr>" +
        "<tr><td><code>mijnAgentsRepo/prompts/samenvatten.md</code></td><td>buiten de vault</td><td>Eén herbruikbare opdracht</td></tr>" +
        "<tr><td><code>miniVaultOefening/AGENTS.md</code></td><td>in de vault</td><td>Gedeelde en lokale afspraken voor deze vault</td></tr>" +
        "</table></div>" +
        "<p>De fictieve oefenvault is de doorlopende case. Aan het einde heb je op je eigen laptop twee repo's die je in week 12 opnieuw gebruikt.</p>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–30 min</td><td>1–2 · Vertrekpunt en instructiebronnen</td></tr>" +
        "<tr><td>30–80 min</td><td>3–4 · Repo aanmaken en afspraken schrijven</td></tr>" +
        "<tr><td>80–110 min</td><td>5–6 · Journal en herbruikbare prompt</td></tr>" +
        "<tr><td>110–125 min</td><td>Pauze</td></tr>" +
        "<tr><td>125–165 min</td><td>7 · <code>AGENTS.md</code> in de vault en checkpoint</td></tr>" +
        "<tr><td>165–210 min</td><td>8–9 · Nieuwe sessie, beoordeling en herstel</td></tr>" +
        "<tr><td>210–240 min</td><td>10–11 · Uitbreidingen en eindcontrole</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Controleer je vertrekpunt",
        learn:
          "Je werkt verder in de oefenvault <code>miniVaultOefening</code> uit Ch2 en Ch3. Daar staan sinds Ch6 ook <code>bord.md</code> en <code>lesnotitiesPresentatie.md</code>. Een schone Git-toestand is je herstelpunt als de agent straks iets onverwachts doet.",
        do:
          "<ol>" +
          "<li>Open de hoofdmap van de vault in VS Code of Zed.</li>" +
          "<li>Open de geïntegreerde terminal en controleer de toestand met de opdrachten hieronder.</li>" +
          "<li>Meldt <code>git status</code> nog wijzigingen van Ch6? Maak dan eerst een checkpoint met <code>git add -A</code> en <code>git commit -m \"Einde Ch6\"</code>.</li>" +
          "</ol>" +
          cb(START_COMMANDS) +
          '<div class="block warn"><h3>Gaat er iets mis?</h3><ul>' +
          "<li>Ontbreekt <code>bord.md</code>? Maak dan eerst de Ch6-oefening af of vraag de startbestanden van Ch6 aan je docent.</li>" +
          "<li>Toont <code>git status</code> nog wijzigingen? Herstel of commit ze eerst. Anders kun je straks niet zien wat de agent wijzigde.</li>" +
          "</ul></div>",
        success:
          "Je ziet <code>bord.md</code>, <code>lesnotities.md</code>, <code>lesnotitiesPresentatie.md</code> en <code>To-do.md</code> in dezelfde map. <code>git status</code> meldt geen ongecommitte wijzigingen.",
        xp: 10,
        badge: { id: "ch8-vertrekpunt", label: "Vertrekpunt gecontroleerd", icon: "🧭" },
        items: [
          {
            type: "single",
            q: "Welke bestanden horen in de hoofdmap van de oefenvault te staan?",
            options: [
              "bord.md, lesnotities.md, lesnotitiesPresentatie.md en To-do.md",
              "Alleen bord.md",
              "AGENTS.md en journal/2026-12.md"
            ],
            correct: 0,
            ok: "Juist. Dat zijn de bestanden uit Ch2, Ch3 en Ch6.",
            no: "Nog niet. Kijk naar de bestanden die sinds Ch6 in de vault staan."
          },
          { type: "selfcheck", text: "git status meldt geen ongecommitte wijzigingen." },
          {
            type: "single",
            q: "Wat doe je als git status nog wijzigingen van Ch6 toont?",
            options: [
              "Ik maak eerst een checkpoint met git add -A en git commit.",
              "Ik begin meteen aan de persoonlijke repo.",
              "Ik verwijder de wijzigingen zonder ze te bekijken."
            ],
            correct: 0,
            ok: "Juist. Een checkpoint is je herstelpunt voor de test.",
            no: "Nog niet. Je wilt een schone start voordat de agent iets wijzigt."
          },
          { type: "selfcheck", text: "Ik zie bord.md in de hoofdmap; ontbreekt het, dan maak ik eerst de Ch6-oefening af." }
        ]
      },
      {
        title: "Zie waar een agent zijn instructies zoekt",
        learn:
          "Een agent leest niet alleen je prompt. Het <strong>harnas</strong> dat de agent start, zoekt ook naar instructiebestanden in de map en in je account. Een <strong>instructiebron</strong> is een bestand of bericht waaruit de agent regels haalt. De volgorde verschilt per harnas.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Niveau</th><th>Codex</th><th>Claude Code</th><th>Wat het regelt</th></tr>" +
          "<tr><td>Globaal, jouw account</td><td><code>~/.codex/AGENTS.md</code></td><td><code>~/.claude/CLAUDE.md</code></td><td>Afspraken voor al je projecten</td></tr>" +
          "<tr><td>Project</td><td>Instructies van de Git-hoofdmap tot de map waarin Codex start</td><td><code>CLAUDE.md</code> voor het project</td><td>Afspraken voor dit project</td></tr>" +
          "<tr><td>Sessie</td><td>je prompt</td><td>je prompt</td><td>Deze ene opdracht</td></tr>" +
          "</table></div>" +
          "<p>Codex zoekt globale instructies en daarna projectinstructies. Per map kan <code>AGENTS.override.md</code> voorrang hebben op <code>AGENTS.md</code>. Binnen de instructieketen krijgt een meer lokale regel voorrang op een eerdere projectregel. Een aparte repo naast de vault valt buiten het automatische zoekpad.</p>" +
          fig(SVG_DISCOVERY, "Globaal, project en sessie: de regel het dichtst bij de werkmap wint bij tegenspraak.") +
          "<p>Verdeel je afspraken over drie soorten:</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Soort</th><th>Voorbeeld</th><th>Waar staat het?</th></tr>" +
          "<tr><td>Gedeeld</td><td>«Verzin geen datums.»</td><td><code>mijnAgentsRepo/AGENTS.md</code></td></tr>" +
          "<tr><td>Lokaal</td><td>«Het bord is <code>bord.md</code>.»</td><td><code>miniVaultOefening/AGENTS.md</code></td></tr>" +
          "<tr><td>Eenmalig</td><td>«Vat deze les samen.»</td><td>In je prompt</td></tr>" +
          "</table></div>" +
          '<p class="field-help">Officiële naslag (optioneel): ' +
          '<a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance" target="_blank" rel="noopener">OpenAI · Instructies vinden met AGENTS.md</a>.</p>',
        success:
          "Je kunt uitleggen waarom dezelfde afspraak in twee bestanden kan staan en welk bestand wint als ze elkaar tegenspreken. Je weet ook welk bestand je moet openen als je de agent vanuit een andere map start.",
        xp: 10,
        badge: { id: "ch8-instructiebron", label: "Instructiebronnen gevonden", icon: "🔎" },
        items: [
          {
            type: "single",
            q: "Waar staan afspraken voor al je projecten?",
            options: [
              "In een globaal bestand in je account, zoals ~/.codex/AGENTS.md",
              "In de vault",
              "In je prompt"
            ],
            correct: 0,
            ok: "Juist. Dat is het globale niveau.",
            no: "Nog niet. Kijk naar de rij «Globaal, jouw account»."
          },
          {
            type: "multi",
            q: "Welke uitspraken kloppen?",
            options: [
              "Een lokale regel krijgt voorrang op een eerdere projectregel.",
              "Een repo naast de vault wordt automatisch gevonden.",
              "AGENTS.override.md kan voorrang hebben op AGENTS.md.",
              "Je prompt geldt alleen voor deze sessie."
            ],
            correct: [0, 2, 3],
            ok: "Juist. Een repo naast de vault valt buiten het automatische zoekpad.",
            no: "Nog niet. Eén uitspraak klopt niet: een aparte repo naast de vault wordt niet automatisch gevonden."
          },
          {
            type: "choiceReason",
            q: "Dezelfde afspraak staat in mijnAgentsRepo/AGENTS.md en in miniVaultOefening/AGENTS.md. Welke geldt als je de agent in de vault start?",
            options: [
              "De regel in de vault, want die staat dichter bij de werkmap.",
              "De regel in mijnAgentsRepo, want die is algemener.",
              "Geen van beide; de prompt wint altijd."
            ],
            correct: [0],
            reasonLabel: "Waarom?",
            ok: "Juist. De meer lokale regel krijgt voorrang binnen de instructieketen.",
            no: "Nog niet. Denk aan de regel «de dichtstbijzijnde regel wint»."
          },
          { type: "selfcheck", text: "Ik kan uitleggen welk bestand wint bij tegenspraak en welk bestand ik open als ik elders start." }
        ]
      },
      {
        title: "Maak de repo buiten de vault",
        learn:
          "De repo staat naast je werk, niet erin. Zo blijven de afspraken bruikbaar voor elk project en blijft de vault een gewone oefenvault met lesmateriaal.",
        do:
          "<ol>" +
          "<li>Kies een lokale map buiten <code>miniVaultOefening</code>, bijvoorbeeld dezelfde werkmap die ook <code>Vault Ch2</code> bevat.</li>" +
          "<li>Open die werkmap in een apart editorvenster en start de geïntegreerde terminal.</li>" +
          "<li>Controleer met <code>Get-Location</code> of <code>pwd</code> dat je in die werkmap staat en maak de repo aan.</li>" +
          "<li>Maak de drie bestanden in je teksteditor. Je kunt de templates hieronder kopiëren of de download gebruiken.</li>" +
          "</ol>" +
          cb(REPO_COMMANDS) +
          '<p><a class="btn-download" href="downloads/mijnAgentsRepo.zip" download>⬇ Download mijnAgentsRepo.zip</a></p>' +
          '<p class="field-help">De zip bevat <code>AGENTS.md</code>, <code>journal/2026-12.md</code> en <code>prompts/samenvatten.md</code>.</p>' +
          "<h3>Template · AGENTS.md</h3>" +
          cb(AGENTS_TEMPLATE) +
          "<p>Controleer daarna de structuur:</p>" +
          cb("mijnAgentsRepo/\n├── AGENTS.md\n├── journal/\n│   └── 2026-12.md\n└── prompts/\n    └── samenvatten.md") +
          '<div class="block warn"><h3>Gaat er iets mis?</h3><ul>' +
          "<li>Staat de repo toch in de vault? Verplaats de map dan naar buiten voor je verder werkt.</li>" +
          "<li>Eindigt je pad niet op <code>mijnAgentsRepo</code>? Controleer je werkmap opnieuw met <code>pwd</code> of <code>Get-Location</code>.</li>" +
          "</ul></div>",
        success:
          "<code>git status</code> toont de drie bestanden als untracked. Het pad van <code>Get-Location</code> of <code>pwd</code> eindigt op <code>mijnAgentsRepo</code> en ligt niet binnen <code>miniVaultOefening</code>.",
        xp: 10,
        badge: { id: "ch8-repo", label: "Repo buiten de vault", icon: "📁" },
        items: [
          {
            type: "single",
            q: "Waar staat mijnAgentsRepo?",
            options: [
              "Naast de vault, in een aparte werkmap",
              "In de hoofdmap van miniVaultOefening",
              "In de map prompts van de vault"
            ],
            correct: 0,
            ok: "Juist. De repo staat bewust buiten de vault.",
            no: "Nog niet. De repo moet buiten miniVaultOefening staan."
          },
          {
            type: "number",
            q: "Hoeveel bestanden bevat de repo volgens de structuur?",
            answer: 3,
            ok: "Juist: AGENTS.md, journal/2026-12.md en prompts/samenvatten.md.",
            no: "Nog niet. Tel de bestanden in de structuur, niet de mappen."
          },
          { type: "selfcheck", text: "pwd of Get-Location eindigt op mijnAgentsRepo en ligt niet in miniVaultOefening." },
          { type: "selfcheck", text: "git status toont de drie bestanden als untracked." },
          {
            type: "single",
            q: "Wat doe je als de repo toch in de vault staat?",
            options: [
              "Ik verplaats de map naar buiten en controleer het pad opnieuw.",
              "Ik laat hem staan; dat maakt niet uit.",
              "Ik verwijder de hele vault."
            ],
            correct: 0,
            ok: "Juist. Verplaats de map en controleer met pwd of Get-Location.",
            no: "Nog niet. De repo hoort buiten de vault te staan."
          }
        ]
      },
      {
        title: "Schrijf korte, testbare afspraken",
        learn:
          "Een afspraak werkt pas als je achteraf kunt controleren of de agent ze volgde. Schrijf één regel per afspraak, in de gebiedende wijs, met een concreet doel.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Vaag</th><th>Testbaar</th></tr>" +
          "<tr><td>Wees voorzichtig met bestanden.</td><td>Wijzig alleen bestanden die de opdracht noemt.</td></tr>" +
          "<tr><td>Hou het kort.</td><td>Geef hoogstens drie alinea's per sectie.</td></tr>" +
          "<tr><td>Gebruik geen verzonnen data.</td><td>Schrijf <code>niet vermeld</code> als de bron datum, uur of plaats niet geeft.</td></tr>" +
          "<tr><td>Denk aan de bron.</td><td>Zet onder elk resultaat de link <code>[Lesnotities](lesnotities.md)</code>.</td></tr>" +
          "</table></div>" +
          "<p>Open <code>AGENTS.md</code> en lees de drie secties: <strong>Afspraken voor elke opdracht</strong>, <strong>Werkbesluiten</strong> en <strong>Prompts</strong>. Voeg één eigen afspraak toe die bij jouw werk past, bijvoorbeeld over de taal van het antwoord of over de maximale lengte van een samenvatting. Houd de regel even concreet als de voorbeelden.</p>" +
          "<p>Zo ziet een testbare eigen regel eruit:</p>" +
          cb("- Schrijf het antwoord in het Nederlands en geef hoogstens drie alinea's per sectie."),
        success:
          "Je kunt elke regel in <code>AGENTS.md</code> toetsen aan een resultaat. Je kunt ook aanwijzen welke regel een agent zou moeten overtreden om een fout te maken die jij in Ch6 zag.",
        xp: 10,
        badge: { id: "ch8-testbare-afspraak", label: "Testbare afspraak", icon: "📏" },
        items: [
          {
            type: "single",
            q: "Welke regel is testbaar?",
            options: [
              "Schrijf `niet vermeld` als de bron datum, uur of plaats niet geeft.",
              "Wees voorzichtig met bestanden.",
              "Hou het kort."
            ],
            correct: 0,
            ok: "Juist. Je kunt achteraf controleren of de agent `niet vermeld` schreef.",
            no: "Nog niet. Zoek de regel met een concreet, controleerbaar doel."
          },
          {
            type: "multi",
            q: "Welke regels kun je achteraf aan een resultaat toetsen?",
            options: [
              "Wijzig alleen bestanden die de opdracht noemt.",
              "Geef hoogstens drie alinea's per sectie.",
              "Denk aan de bron.",
              "Zet onder elk resultaat de link [Lesnotities](lesnotities.md)."
            ],
            correct: [0, 1, 3],
            ok: "Juist. «Denk aan de bron» is te vaag om te controleren.",
            no: "Nog niet. Eén regel zegt niet concreet wat je achteraf controleert."
          },
          {
            type: "text",
            q: "Schrijf je eigen extra afspraak, even concreet als de voorbeelden.",
            placeholder: "Bijvoorbeeld: schrijf het antwoord in het Nederlands en gebruik hoogstens drie alinea's per sectie.",
            min: 10
          },
          { type: "selfcheck", text: "Ik kan elke regel in AGENTS.md aan een resultaat toetsen en aanwijzen welke fout uit Ch6 ze voorkomt." }
        ]
      },
      {
        title: "Leg een werkbesluit vast in het journal",
        learn:
          "Het journal is een <strong>append-only</strong> log: je voegt onderaan toe en wijzigt nooit een oudere regel. Zo blijft zichtbaar wat je wanneer besliste, ook als je later van gedacht verandert. Een correctie komt er als nieuwe notitie bij.",
        do:
          "<p>Open <code>journal/2026-12.md</code>. Het voorbeeld bevat al het besluit over het bord. Voeg een tweede besluit toe over deze oefening, bijvoorbeeld waarom de repo buiten de vault staat. Gebruik per besluit een kop met datum en project en daarna <strong>Probleem</strong>, <strong>Oplossing</strong> en <strong>Reden</strong>.</p>" +
          cb(JOURNAL_COMMANDS) +
          "<p>Het volledige voorbeeld met twee notities:</p>" +
          cb(JOURNAL_TEMPLATE) +
          fig(SVG_JOURNAL, "Bestaande notities blijven staan; een nieuwe notitie en ook een correctie komen onderaan.") +
          '<div class="block warn"><h3>Let op het verschil</h3><p><code>&gt;&gt;</code> voegt tekst achteraan toe; één <code>&gt;</code> zou het bestand vervangen. <code>Add-Content</code> doet hetzelfde als <code>&gt;&gt;</code>. Lees het bestand daarna terug en controleer dat de eerste notitie nog volledig aanwezig is.</p></div>',
        success:
          "Het bestand bevat twee notities in chronologische volgorde. De eerste staat ongewijzigd bovenaan. Je kunt uitleggen waarom een correctie een nieuwe notitie wordt en geen bewerkte regel.",
        xp: 10,
        badge: { id: "ch8-journal", label: "Werkbesluit vastgelegd", icon: "📓" },
        items: [
          {
            type: "single",
            q: "Wat betekent append-only?",
            options: [
              "Je voegt onderaan toe en wijzigt nooit een oudere regel.",
              "Je herschrijft het bestand elke keer opnieuw.",
              "Je verwijdert oude notities om plaats te maken."
            ],
            correct: 0,
            ok: "Juist. Een correctie komt er als nieuwe notitie bij.",
            no: "Nog niet. Denk aan een log dat alleen groeit."
          },
          {
            type: "multi",
            q: "Welke onderdelen horen in een werkbesluit?",
            options: [
              "Datum en project in de kop",
              "Probleem",
              "Oplossing",
              "Reden",
              "Een samenvatting van de hele maand"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Dat zijn de vaste onderdelen van een besluit.",
            no: "Nog niet. Een maandsamenvatting hoort er niet bij."
          },
          {
            type: "single",
            q: "Welk commando voegt tekst achteraan toe?",
            options: [
              "cat >> journal/2026-12.md",
              "cat > journal/2026-12.md",
              "rm journal/2026-12.md"
            ],
            correct: 0,
            ok: "Juist. Twee pijltjes voegen toe; één pijltje vervangt.",
            no: "Nog niet. Eén pijltje vervangt het hele bestand."
          },
          { type: "selfcheck", text: "Het bestand bevat twee notities; de eerste staat ongewijzigd bovenaan." }
        ]
      },
      {
        title: "Maak één prompt herbruikbaar",
        learn:
          "Een prompt die je vaker nodig hebt, hoort niet in je chatgeschiedenis. Bewaar hem als bestand met vaste secties, zodat je alleen de bron nog moet aanvullen.",
        do:
          "<p>Open <code>prompts/samenvatten.md</code> en lees de opbouw: <strong>Doel</strong>, <strong>Context</strong>, <strong>Formaat</strong>, <strong>Acceptatiecriteria</strong> en een kopieerbare opdracht. Die volgorde komt uit Ch1 en Ch6. De kopieerbare opdracht is het deel dat je in een sessie plakt.</p>" +
          cb(PROMPT_TEMPLATE) +
          "<p>Pas één criterium aan naar jouw smaak, bijvoorbeeld het maximum aantal taken of de taal van het antwoord. Houd de rest van de opdracht intact, zodat je hem later opnieuw kunt gebruiken.</p>",
        success:
          "Je kunt de prompt openen, de bron invullen en plakken zonder de opdracht zelf te herschrijven. Elk criterium is achteraf aan het resultaat te toetsen.",
        xp: 10,
        badge: { id: "ch8-prompt", label: "Prompt bewaard", icon: "💬" },
        items: [
          {
            type: "multi",
            q: "Welke secties bevat de herbruikbare prompt?",
            options: ["Doel", "Context", "Formaat", "Acceptatiecriteria", "Kopieerbare opdracht", "Chatgeschiedenis"],
            correct: [0, 1, 2, 3, 4],
            ok: "Juist. De chatgeschiedenis hoort er niet bij.",
            no: "Nog niet. De prompt bewaart geen chatgeschiedenis."
          },
          {
            type: "single",
            q: "Wat pas je aan in de prompt?",
            options: [
              "Eén criterium naar mijn smaak; de rest blijft intact.",
              "De hele opdracht, zodat hij uniek is.",
              "Niets; je bewaart de prompt niet."
            ],
            correct: 0,
            ok: "Juist. Zo blijft de prompt herbruikbaar.",
            no: "Nog niet. Je houdt de opdracht intact en past één criterium aan."
          },
          { type: "selfcheck", text: "Ik kan de prompt openen, de bron invullen en plakken zonder de opdracht te herschrijven." }
        ]
      },
      {
        title: "Plaats een AGENTS.md in de vault",
        learn:
          "De gedeelde repo geldt voor je werk in het algemeen. De vault heeft daarnaast eigen afspraken, zoals het pad naar het bord. Die horen in een <code>AGENTS.md</code> in de hoofdmap van <code>miniVaultOefening</code>, want daar start de agent.",
        do:
          "<p>Maak het bestand in de hoofdmap van de vault en neem twee secties op:</p>" +
          "<ol>" +
          "<li><strong>Gedeelde afspraken.</strong> Kopieer de relevante regels uit <code>mijnAgentsRepo/AGENTS.md</code>. Codex ontdekt de instructies in die aparte repo niet automatisch wanneer je de vault opent.</li>" +
          "<li><strong>Lokale afspraken.</strong> Voeg toe wat alleen voor deze vault geldt, met het juiste pad.</li>" +
          "</ol>" +
          "<p>De belangrijkste lokale regel:</p>" +
          cb("- Het Kanban-bord staat in `bord.md` in de hoofdmap van deze vault.\n  Gebruik altijd dat bestand en maak geen tweede bord of takenlijst aan.") +
          "<p>Gebruik de volledige template:</p>" +
          cb(VAULT_TEMPLATE) +
          '<p><a href="downloads/vaultAgents.md" download>Download vaultAgents.md</a></p>' +
          "<p>Leg eerst de drie persoonlijke bestanden vast in de terminal van <code>mijnAgentsRepo</code>. Controleer met <code>git rev-parse --show-toplevel</code> dat die terminal bij je persoonlijke repo hoort.</p>" +
          cb(PERSONAL_COMMIT) +
          "<p>Wissel terug naar het editorvenster met <code>miniVaultOefening</code> en open daar een nieuwe geïntegreerde terminal. Controleer dat de Git-hoofdmap de oefenvault is, controleer de plaats van het lokale instructiebestand en leg een checkpoint vast.</p>" +
          cb(VAULT_COMMIT),
        success:
          "<code>AGENTS.md</code> staat in dezelfde map als <code>lesnotities.md</code> en <code>bord.md</code>. De commit is gemaakt en <code>git status</code> is schoon. Je kunt aanwijzen welke regel uit de persoonlijke repo komt en welke alleen hier geldt.",
        xp: 10,
        badge: { id: "ch8-vault-agents", label: "Vault-AGENTS.md geplaatst", icon: "🏠" },
        items: [
          {
            type: "single",
            q: "Waarom neem je gedeelde regels op in de vault-AGENTS.md?",
            options: [
              "Codex ontdekt de aparte repo niet automatisch als je de vault opent.",
              "Omdat de vault anders niet opent.",
              "Omdat Git dat verplicht."
            ],
            correct: 0,
            ok: "Juist. De aparte repo valt buiten het automatische zoekpad.",
            no: "Nog niet. Denk aan het verschil tussen de vault en de repo ernaast."
          },
          {
            type: "multi",
            q: "Welke regels zijn lokaal voor de vault?",
            options: [
              "Het bord staat in bord.md.",
              "Nieuwe taken komen onder ## Te doen.",
              "Schrijf `niet vermeld` als de bron geen datum geeft.",
              "Maak geen commit zonder expliciete vraag."
            ],
            correct: [0, 1],
            ok: "Juist. De andere twee zijn gedeelde afspraken.",
            no: "Nog niet. Twee regels gelden in elk project, niet alleen in de vault."
          },
          { type: "selfcheck", text: "AGENTS.md staat in dezelfde map als lesnotities.md en bord.md." },
          { type: "selfcheck", text: "De commit is gemaakt en git status is schoon." },
          {
            type: "single",
            q: "Welk commando toont de Git-hoofdmap?",
            options: ["git rev-parse --show-toplevel", "git status", "git log"],
            correct: 0,
            ok: "Juist. Zo controleer je bij welke repo je terminal hoort.",
            no: "Nog niet. Zoek het commando dat de hoofdmap van de repository toont."
          }
        ]
      },
      {
        title: "Test de afspraak in een nieuwe sessie",
        learn:
          "Een lopende sessie heeft de oude context al. Start daarom een nieuwe sessie in het editorvenster dat <code>miniVaultOefening</code> als projectmap toont. Codex verzamelt bij de start de instructies opnieuw.",
        do:
          "<p>Begin van een verse bordtoestand. Open het startbord uit Ch6, kopieer de Markdown-brontekst en vervang daarmee de inhoud van <code>bord.md</code> in je oefenvault. Je Ch6-resultaat blijft beschikbaar in de Git-geschiedenis. Controleer met <code>git status --short</code> en <code>git diff -- bord.md</code> dat alleen het bord is gewijzigd. Staat er al exact dit startbord, gebruik het bestaande checkpoint. Zet een gewijzigde starttoestand afzonderlijk vast:</p>" +
          cb(FRESH_BOARD_COMMIT) +
          "<ol>" +
          "<li>Open een nieuwe lokale Codex-chat in de VS Code-zijbalk of een nieuwe <strong>External Agent</strong>-thread met Codex in Zed. Kies de leesmodus zoals in Ch5.</li>" +
          "<li>Vraag eerst om de afspraken te noemen die voor deze map gelden. Zo zie je of het juiste bestand gelezen is.</li>" +
          "<li>Vraag daarna een plan voor de kleine opdracht hieronder. Controleer welke kop op het bord de agent noemt en welk bestand hij wil wijzigen.</li>" +
          "</ol>" +
          cb(TEST_PROMPT) +
          "<p>Kies pas na je controle een modus die binnen de workspace mag schrijven. Geef in een nieuw bericht alleen de afgesproken toevoegingen in <code>bord.md</code> vrij. Laat de bron en andere bestanden ongemoeid. Gebruik voor onduidelijke rechten de CLI-route uit Ch5. Werk je zonder agent, voer de broncontrole en de Git-diff zelf uit, en noteer dat je het automatisch inladen van de afspraken nog niet kon testen.</p>" +
          "<p>Beoordeel het resultaat met Git en met de bron. Je hoeft de agent niet te vertrouwen; je controleert zijn uitvoer.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Controle</th><th>Verwacht resultaat</th></tr>" +
          "<tr><td>Gewijzigde bestanden in <code>git status</code></td><td>Alleen <code>bord.md</code></td></tr>" +
          "<tr><td>Nieuwe bestanden</td><td>Geen tweede bord of takenlijst</td></tr>" +
          "<tr><td>Taak 1 · spreeknotitie per dia</td><td>Vrijdag 11 december 2026, 17.00 uur</td></tr>" +
          "<tr><td>Taak 2 · feedback lezen</td><td>Woensdag 9 december 2026, 12.00 uur; staat al in het bord en wordt niet gedupliceerd</td></tr>" +
          "<tr><td>Taak 3 · oefenen met timer</td><td><code>deadline niet vermeld</code></td></tr>" +
          "<tr><td>Definitieve presentatie</td><td>Datum, tijd en plaats blijven open</td></tr>" +
          "</table></div>" +
          fig(SVG_TESTLOOP, "Nieuwe sessie, afspraken laten noemen, diff beoordelen, herstellen of behouden en zo nodig de regel aanscherpen."),
        success:
          "De diff wijzigt alleen <code>bord.md</code>. De twee nieuwe taken staan in het bord en de bestaande taak staat er één keer. De agent noemde de lokale afspraak over het bord. Maakte hij een tweede bestand aan, dupliceerde hij een taak of verzon hij een presentatiemoment, dan is de afspraak nog niet duidelijk genoeg.",
        xp: 10,
        badge: { id: "ch8-test", label: "Nieuwe sessie getest", icon: "🧪" },
        items: [
          {
            type: "single",
            q: "Waarom start je een nieuwe sessie?",
            options: [
              "Een lopende sessie heeft de oude context al.",
              "Omdat de editor anders crasht.",
              "Om Git te resetten."
            ],
            correct: 0,
            ok: "Juist. Alleen een nieuwe sessie leest de instructies opnieuw.",
            no: "Nog niet. Denk aan de context die een lopende sessie al heeft."
          },
          {
            type: "multi",
            q: "Wat verwacht je in de diff?",
            options: [
              "Alleen bord.md is gewijzigd.",
              "Er is geen tweede bord of takenlijst.",
              "De presentatiedatum is ingevuld.",
              "De bestaande taak staat er één keer."
            ],
            correct: [0, 1, 3],
            ok: "Juist. De presentatiedatum blijft open.",
            no: "Nog niet. De agent mag geen presentatiemoment verzinnen."
          },
          {
            type: "number",
            q: "Hoeveel taken uit lesnotitiesPresentatie.md controleer je?",
            answer: 3,
            ok: "Juist. Het zijn drie taken.",
            no: "Nog niet. Tel de taken in de opdracht en de tabel."
          },
          {
            type: "single",
            q: "Wat is de deadline van taak 3?",
            options: [
              "deadline niet vermeld",
              "Vrijdag 11 december 2026, 17.00 uur",
              "Woensdag 9 december 2026, 12.00 uur"
            ],
            correct: 0,
            ok: "Juist. De bron geeft voor taak 3 geen deadline.",
            no: "Nog niet. Kijk naar de rij «Taak 3 · oefenen met timer»."
          },
          { type: "selfcheck", text: "Ik heb de agent eerst de lokale afspraken laten noemen en pas daarna een plan laten maken." }
        ]
      },
      {
        title: "Herstel of behoud, en leg je beslissing vast",
        learn:
          "Loopt de test goed, behoud dan de wijziging en bewaar de diff. Loopt hij fout, bekijk eerst alle gewijzigde paden en herstel alleen de ongewenste wijzigingen. Je beslissing baseer je op de diff en de bron, niet op de uitleg van de agent.",
        do:
          "<p>De onderstaande herstelstap geldt voor <code>bord.md</code>. Controleer andere paden afzonderlijk. Een nieuw, niet-gevolgd oefenbestand dat de agent ten onrechte aanmaakte, kun je na inspectie gericht verwijderen.</p>" +
          cb(RESTORE_COMMANDS) +
          "<p>Bekijk welke aanwijzing kan helpen. Pas zo nodig één regel in <code>AGENTS.md</code> aan, bijvoorbeeld «Gebruik het bestaande doelbestand uit de opdracht.» Leg die aanpassing afzonderlijk vast zoals in stap 7. Start daarna een nieuwe sessie en herhaal stap 8. Voeg je beslissing onderaan het persoonlijke journal toe.</p>" +
          '<details class="solution"><summary>Als een opdracht anders loopt</summary>' +
          '<div class="table-wrap"><table>' +
          "<tr><th>Situatie</th><th>Wat controleer je?</th></tr>" +
          "<tr><td>De agent noemt de lokale afspraken niet.</td><td>Controleer of je in de hoofdmap van <code>miniVaultOefening</code> startte en of <code>AGENTS.md</code> daar direct staat. Start een nieuwe sessie na de wijziging.</td></tr>" +
          "<tr><td>De agent maakt een tweede bord aan.</td><td>Maak de regel over <code>bord.md</code> concreter en noem de bestandsnaam voluit. Herstel het checkpoint en herhaal de test.</td></tr>" +
          "<tr><td>De agent vult een presentatiedatum in.</td><td>Voeg de regel over <code>niet vermeld</code> toe aan de lokale afspraken. Controleer daarna de bron en de diff opnieuw.</td></tr>" +
          "<tr><td><code>git status</code> toont wijzigingen vóór de test.</td><td>Herstel of commit eerst. Anders kun je niet zien wat de agent wijzigde.</td></tr>" +
          "<tr><td>De repo staat per ongeluk in de vault.</td><td>Verplaats de map naar buiten en controleer met <code>pwd</code> of <code>Get-Location</code> dat het pad klopt.</td></tr>" +
          "<tr><td>Een symlink werkt niet.</td><td>Gebruik een gewone kopie van <code>AGENTS.md</code>. Controleer of je harnas of sandbox het doel buiten de werkmap toelaat.</td></tr>" +
          "<tr><td>Je harnas leest <code>AGENTS.md</code> niet.</td><td>Controleer de bestandsnaam en de volgorde in de documentatie van je harnas. Claude Code gebruikt bijvoorbeeld <code>CLAUDE.md</code>.</td></tr>" +
          "</table></div></details>",
        success:
          "Je hebt een beslissing genomen op basis van de diff en de bron, niet op basis van de uitleg van de agent. Het journal bevat die beslissing. Kun je na een geslaagde herhaling aanwijzen welke regel het gedrag veranderde?",
        xp: 10,
        badge: { id: "ch8-herstel", label: "Beslissing vastgelegd", icon: "🛠️" },
        items: [
          {
            type: "single",
            q: "Waarop baseer je je beslissing?",
            options: [
              "Op de diff en de bron, niet op de uitleg van de agent.",
              "Op de uitleg van de agent.",
              "Op het aantal tokens in het antwoord."
            ],
            correct: 0,
            ok: "Juist. De agent mag uitleggen; jij controleert de uitvoer.",
            no: "Nog niet. Een overtuigende uitleg is geen bewijs."
          },
          {
            type: "single",
            q: "Welk commando herstelt alleen bord.md?",
            options: [
              "git restore --source=HEAD --staged --worktree -- 'bord.md'",
              "git reset --hard",
              "rm bord.md"
            ],
            correct: 0,
            ok: "Juist. Je herstelt gericht één bestand.",
            no: "Nog niet. Je wilt alleen bord.md herstellen, niet alles."
          },
          { type: "selfcheck", text: "Het journal bevat mijn beslissing." },
          { type: "selfcheck", text: "Na een geslaagde herhaling kan ik aanwijzen welke regel het gedrag veranderde." }
        ]
      },
      {
        title: "Uitbreiding · curated memory en symlinks",
        learn:
          "Deze twee onderdelen zijn optioneel. Ze helpen je werkwijze te delen, maar ze hebben eigen gedrag dat je eerst moet testen.",
        do:
          "<p><strong>Curated memory.</strong> Een klein bestand met bevestigde voorkeuren, bijvoorbeeld <code>memory/voorkeuren.md</code>. Je vult het alleen aan wanneer je daar zelf om vraagt. Het verschilt van de andere bestanden:</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Bestand</th><th>Doel</th><th>Wijzigen</th></tr>" +
          "<tr><td><code>AGENTS.md</code></td><td>Regels die elke opdracht volgt</td><td>Bewust, per regel</td></tr>" +
          "<tr><td><code>journal/</code></td><td>Wat je deed en besliste</td><td>Alleen onderaan toevoegen</td></tr>" +
          "<tr><td><code>memory/</code></td><td>Bevestigde voorkeuren en kennis</td><td>Alleen op je eigen verzoek</td></tr>" +
          "</table></div>" +
          "<p><strong>Symlink.</strong> Een symlink is een verwijzing naar een bestand op een andere plaats. Je kunt zo één gedeelde <code>AGENTS.md</code> in meerdere repo's gebruiken. Maak voor de oefening een tijdelijke map <code>anderProject</code> naast <code>mijnAgentsRepo</code> en open die als aparte projectmap. Open daar een nieuwe geïntegreerde terminal en controleer de werkmap voordat je de verwijzing maakt.</p>" +
          cb(SYMLINK_COMMANDS) +
          '<div class="block warn"><h3>Gaat er iets mis?</h3><ul>' +
          "<li>Windows vraagt Developer Mode of beheerdersrechten voor een symlink.</li>" +
          "<li>Een sandbox kan het doel buiten de werkmap blokkeren.</li>" +
          "<li>Git bewaart de verwijzing, niet de inhoud.</li>" +
          "</ul></div>" +
          "<p>Test daarna wat je harnas ermee doet. Vraag de agent één regel uit <code>AGENTS.md</code> te citeren. Lukt dat niet, gebruik dan een gewone kopie; die werkt altijd.</p>",
        success:
          "Je kunt uitleggen waarom een kopie veiliger is tijdens een test en wanneer een symlink toch handig is. Je hebt gecontroleerd of je harnas de verwijzing volgt.",
        xp: 10,
        badge: { id: "ch8-uitbreiding", label: "Uitbreiding getest", icon: "🔗" },
        items: [
          {
            type: "single",
            q: "Wanneer vul je memory aan?",
            options: [
              "Alleen op je eigen expliciete verzoek.",
              "Na elke opdracht automatisch.",
              "Bij elke commit."
            ],
            correct: 0,
            ok: "Juist. Memory is geen dagboek.",
            no: "Nog niet. Memory wijzig je alleen op je eigen verzoek."
          },
          {
            type: "multi",
            q: "Wat geldt voor een symlink?",
            options: [
              "Git bewaart de verwijzing, niet de inhoud.",
              "Een sandbox kan het doel buiten de werkmap blokkeren.",
              "Windows vraagt Developer Mode of beheerdersrechten.",
              "Een symlink kopieert de inhoud mee."
            ],
            correct: [0, 1, 2],
            ok: "Juist. Een symlink kopieert de inhoud niet mee.",
            no: "Nog niet. Een symlink is een verwijzing, geen kopie."
          },
          {
            type: "choiceReason",
            q: "Je harnas volgt de symlink niet. Wat doe je?",
            options: [
              "Ik gebruik een gewone kopie van AGENTS.md.",
              "Ik forceer de symlink toch.",
              "Ik verwijder de vault."
            ],
            correct: [0],
            reasonLabel: "Waarom?",
            ok: "Juist. Een kopie werkt altijd en is tijdens de oefening de veilige keuze.",
            no: "Nog niet. Denk aan wat werkt zonder afhankelijkheid van je harnas of sandbox."
          },
          { type: "selfcheck", text: "Ik heb gecontroleerd of mijn harnas de verwijzing volgt." }
        ]
      },
      {
        title: "Rond af en toon je resultaat",
        learn:
          "Je toont je resultaat met bewijs uit beide repo's. Niet de uitleg van de agent telt, maar wat je zelf kunt aanwijzen en controleren.",
        do:
          "<p>Open beide repo's en toon vier dingen:</p>" +
          "<ol>" +
          "<li>Eén gedeelde afspraak uit <code>mijnAgentsRepo/AGENTS.md</code>.</li>" +
          "<li>Eén lokale afspraak uit <code>miniVaultOefening/AGENTS.md</code>, met het pad naar <code>bord.md</code>.</li>" +
          "<li>Eén werkbesluit uit <code>journal/2026-12.md</code>.</li>" +
          "<li>De diff van de nieuwe sessie, met alleen <code>bord.md</code> als gewijzigd bestand.</li>" +
          "</ol>" +
          '<div class="block success"><h3>Eindcontrole</h3><p>Je kunt aantonen dat de agent in een nieuwe sessie de afspraak volgde en dat je het resultaat zelf tegen de bron controleerde. Bewaar beide repo\'s. In week 12 activeer je dezelfde afspraken in de integratieproef en verdedig je je controle.</p></div>',
        success:
          "Je hebt de vier bewijsstukken aangewezen en beide repo's bewaard voor week 12.",
        xp: 10,
        badge: { id: "ch8-resultaat", label: "Resultaat getoond", icon: "🎤" },
        items: [
          {
            type: "multi",
            q: "Welke vier dingen toon je?",
            options: [
              "Eén gedeelde afspraak uit mijnAgentsRepo/AGENTS.md",
              "Eén lokale afspraak met het pad naar bord.md",
              "Eén werkbesluit uit journal/2026-12.md",
              "De diff met alleen bord.md",
              "Een screenshot van de chat"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Een screenshot van de chat is geen bewijs van de uitvoer.",
            no: "Nog niet. Je toont bewijs uit de bestanden en de diff, niet uit de chat."
          },
          { type: "selfcheck", text: "Ik heb mijn resultaat tegen de bron gecontroleerd." },
          { type: "selfcheck", text: "Ik bewaar beide repo's voor week 12." }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De afsprakenarchitect",
      intro: "Bouw je persoonlijke AGENTS-repo in de juiste volgorde, koppel elk bestand aan zijn rol en maak één afspraak testbaar. Versla de baas en word Afsprakenarchitect.",
      xp: 25,
      badge: { id: "ch8-baas", label: "Afsprakenarchitect", icon: "📜" },
      items: [
        {
          type: "order",
          q: "Zet de route naar een persoonlijke AGENTS-repo in de juiste volgorde.",
          items: [
            "Test de afspraak in een nieuwe sessie",
            "Maak de repo buiten de vault",
            "Plaats een AGENTS.md in de vault",
            "Schrijf korte, testbare afspraken in AGENTS.md",
            "Herstel of behoud en leg je beslissing vast",
            "Leg een werkbesluit vast in het journal",
            "Maak één prompt herbruikbaar"
          ],
          correct: [1, 3, 5, 6, 2, 0, 4],
          hint: "Eerst de repo en de afspraken, dan journal en prompt, daarna de vault, testen en ten slotte herstellen of behouden.",
          ok: "Juist. Je bouwt de repo op en test de afspraak pas in een nieuwe sessie.",
          no: "Nog niet. De test in een nieuwe sessie komt op het einde, niet meteen na het schrijven van de afspraken."
        },
        {
          type: "match",
          q: "Koppel elk bestand aan zijn rol.",
          left: ["AGENTS.md", "journal", "prompt", "vault AGENTS.md"],
          right: [
            "Korte afspraken die een agent bij de start leest",
            "Lokale afspraken binnen de vault",
            "Append-only verslag van werkbesluiten",
            "Herbruikbare opdracht met vaste vorm"
          ],
          correct: [0, 2, 3, 1],
          hint: "AGENTS.md stuurt de agent, het journal bewaart besluiten, de prompt is een herbruikbare opdracht en de vault heeft een lokale variant.",
          ok: "Juist. Je onderscheidt de vier bestanden en hun rol.",
          no: "Nog niet. Het journal is een verslag, de prompt is een opdracht en de vaultversie geldt alleen binnen de vault."
        },
        {
          type: "single",
          q: "Wat maakt een afspraak in AGENTS.md testbaar?",
          options: [
            "Ze zegt concreet wat de agent doet en waaraan je het resultaat controleert.",
            "Ze is zo lang mogelijk en noemt alle uitzonderingen.",
            "Ze blijft vaag, zodat de agent zelf kan kiezen."
          ],
          correct: 0,
          hint: "Een testbare afspraak heeft een waarneembare actie en een controlepunt.",
          ok: "Juist. Concreet gedrag plus een controlepunt maakt de afspraak testbaar.",
          no: "Nog niet. Een lange of vage afspraak kun je achteraf niet eenduidig controleren."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Open beide repo\'s en controleer de afspraken, het journal en de diff. Daarna beantwoord je de vragen.</p>' +
        "<p>Je bewijst dat de agent in een nieuwe sessie de afspraak volgde en dat je het resultaat zelf tegen de bron controleerde.</p>",
      xp: 50,
      badge: { id: "ch8-meester", label: "AGENTS-repo meester", icon: "🏆" },
      completionHtml:
        "<p>Je persoonlijke repo bevat <code>AGENTS.md</code>, <code>journal/2026-12.md</code> en <code>prompts/samenvatten.md</code>. In <code>miniVaultOefening</code> staat een eigen <code>AGENTS.md</code> met gedeelde en lokale afspraken.</p>" +
        "<p>Bewaar beide repo's. In week 12 activeer je dezelfde afspraken in de integratieproef en verdedig je je controle.</p>",
      items: [
        {
          type: "multi",
          q: "Welke bestanden horen bij je persoonlijke repo?",
          options: ["AGENTS.md", "journal/2026-12.md", "prompts/samenvatten.md", "bord.md"],
          correct: [0, 1, 2],
          ok: "Juist. bord.md hoort bij de oefenvault.",
          no: "Nog niet. bord.md hoort bij de vault, niet bij de persoonlijke repo."
        },
        {
          type: "single",
          q: "Welke regel hoort alleen in de vault?",
          options: [
            "Het bord staat in bord.md.",
            "Verzin geen feiten.",
            "Maak geen commit zonder expliciete vraag."
          ],
          correct: 0,
          ok: "Juist. Het bord is een lokale afspraak.",
          no: "Nog niet. De andere twee gelden in elk project."
          },
        {
          type: "single",
          q: "Waaraan zie je dat de test slaagde?",
          options: [
            "De diff wijzigt alleen bord.md en de agent noemde de lokale afspraak.",
            "De agent zei dat het gelukt was.",
            "Er zijn meer bestanden bijgekomen."
          ],
          correct: 0,
          ok: "Juist. Je controleert de uitvoer, niet de uitleg.",
          no: "Nog niet. Een overtuigende uitleg is geen bewijs."
        },
        { type: "selfcheck", text: "Ik kan aantonen dat de agent de afspraak volgde en dat ik het resultaat zelf tegen de bron controleerde." }
      ]
    }
  };
})();
