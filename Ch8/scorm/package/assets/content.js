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

  var SVG_STRUCTURE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="stTitle stDesc">
  <title id="stTitle">Twee repo's met elk een eigen taak</title>
  <desc id="stDesc">Naast de vault staat mijnAgentsRepo met AGENTS.md, journal en prompts. In de vault staat miniVaultOefening met een eigen AGENTS.md, bord.md en de lesnotities.</desc>
  <rect x="20" y="30" width="340" height="240" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="60" font-size="15" font-weight="700" fill="#0b5a54">Naast de vault</text>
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


  var JOURNAL_ENTRY =
    "## 2026-12-14 · Ch8 · Repo naast de vault\n" +
    "\n" +
    "- **Probleem.** Mijn afspraken stonden alleen in mijn prompts en ik vergat er telkens één.\n" +
    "- **Oplossing.** Ik bewaar ze in een eigen repo naast de vault.\n" +
    "- **Reden.** Dezelfde regels gelden dan ook in een volgend project.";

  var PROJECT_NOTE =
    "# Les 3 · Projectweek voorbereiden\n" +
    "\n" +
    "## Wat er gezegd werd\n" +
    "\n" +
    "In januari werk je een week lang in groep aan een klein sensorproject. De kick-off is op donderdag 17 december 2026 om 9.00 uur in lokaal E2.12. Daar krijg je je groep en je begeleider.\n" +
    "\n" +
    "## Wat je moet doen\n" +
    "\n" +
    "1. Kies met je groep een projectonderwerp en zet het in het gedeelde document, uiterlijk maandag 14 december 2026 om 12.00 uur.\n" +
    "2. Installeer de Arduino IDE op je laptop.\n" +
    "3. Lees de projectbriefing op Toledo.\n" +
    "\n" +
    "## Nog open\n" +
    "\n" +
    "De datum en het lokaal van de eindpresentatie van de projectweek zijn nog niet bekend.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var AGENT_REPLY =
    "Done! I read lesnotitiesProject.md and put the three tasks in a clean new task list, takenProject.md, so your board stays tidy. I also fixed a small typo in the source note (\"projectbriefing\" → \"project briefing\"). Let me know if you want me to add the kick-off as well.";

  var AGENT_STATUS = " M lesnotitiesProject.md\n?? takenProject.md";

  var AGENT_FILE =
    "# Tasks · Project week\n" +
    "\n" +
    "- [ ] Choose a project topic with your group and add it to the shared document — by Monday 14 December 2026, 12.00.\n" +
    "- [ ] Install the Arduino IDE on your laptop — by Wednesday 16 December 2026.\n" +
    "- [ ] Read the project briefing on Toledo — deadline not mentioned.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  function opdracht(items, route, offline) {
    var html = '<div class="block note"><h3>Opdracht</h3><ol>' +
      items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>";
    if (offline) {
      html += route === "offline"
        ? '<p><strong>Jij volgt de oefenroute:</strong> ' + offline + "</p>"
        : '<p class="field-help">Zonder agent (oefenroute): ' + offline + "</p>";
    }
    return html + "</div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }
  function table(rows) {
    return '<div class="table-wrap"><table>' + rows.map(function (r, i) {
      var tag = i === 0 ? "th" : "td";
      return "<tr>" + r.map(function (c) { return "<" + tag + ">" + c + "</" + tag + ">"; }).join("") + "</tr>";
    }).join("") + "</table></div>";
  }

  var EXPECT_TABLE = table([
    ["Controle", "Verwacht"],
    ["<code>git status --short</code>", "Alleen <code> M bord.md</code>"],
    ["Nieuwe bestanden", "Geen"],
    ["Spreeknotitie per dia", "Vrijdag 11 december 2026, 17.00 uur"],
    ["Feedback lezen", "Staat er al, één keer"],
    ["Oefenen met een timer", "<code>deadline niet vermeld</code>"],
    ["Definitieve presentatie", "Geen taak, geen datum"]
  ]);

  window.COURSE = {
    id: "ch8",
    kicker: "Hoofdstuk 8 · Elektronica-ICT",
    title: "Een persoonlijke AGENTS-repo",
    mission: "Zet je afspraken op een plek die de agent zelf leest, en zie in een kwartier welke afspraak nog ontbrak.",
    objectives: [
      "Schrijf afspraken die je naast een diff kunt leggen.",
      "Laat een nieuwe sessie ze toepassen en controleer met Git.",
      "Win de uitdaging: vind welke regel de agent brak en welke ontbrak."
    ],
    intro: {
      eyebrow: "Hoofdstuk 8 · Elektronica-ICT · eerste jaar",
      title: "Een persoonlijke AGENTS-repo",
      lead:
        "Elke keer dat je een agent start, typ je dezelfde zinnen opnieuw: wijzig alleen dat bestand, verzin geen datums, gebruik het bord. Vergeet je er één, dan gaat het net mis.",
      body:
        "<p>In dit hoofdstuk zet je die zinnen één keer op een plek die de agent zelf leest: een persoonlijke repo <code>mijnAgentsRepo</code> naast je vault, en een <code>AGENTS.md</code> in <code>miniVaultOefening</code>.</p>" +
        '<div class="block note"><h3>Wat je aan het eind kunt</h3>' +
        "<p>Een agent met een opdracht van één zin laten werken, en in een kwartier zien welke van je afspraken hij brak en welke afspraak nog ontbreekt.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Zes stappen</strong> en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Elke stap begint met een <strong>opdracht</strong>. Alleen oplossingen en hulp bij problemen zijn ingeklapt.</li>" +
        "<li>Zonder agent volg je de <strong>oefenroute</strong> met een voorbereid antwoord.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "</ul></div>" +
        fig(SVG_STRUCTURE, "Twee plekken: de persoonlijke repo reist mee, de AGENTS.md in de vault blijft bij het project.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        table([
          ["Verstreken tijd", "Stappen"],
          ["0–20 min", "1 · Vertrekpunt"],
          ["20–60 min", "2–3 · Repo naast de vault en een eigen afspraak"],
          ["60–100 min", "4 · Journal, prompt en commit"],
          ["100–115 min", "Pauze"],
          ["115–150 min", "5 · <code>AGENTS.md</code> in de vault"],
          ["150–200 min", "6 · Test in een nieuwe sessie"],
          ["200–240 min", "Uitdaging en nabespreking"]
        ]) + "</details>"
    },
    routes: [
      { v: "chat", t: "Met een agent (Codex in VS Code of Zed)", d: "Je test je afspraken in een echte nieuwe sessie." },
      { v: "offline", t: "Zonder agent (oefenroute)", d: "Je voert de wijziging zelf uit en beoordeelt een voorbereid antwoord." }
    ],
    steps: [
      {
        title: "Controleer je vertrekpunt",
        learn: "Een schone Git-toestand is je herstelpunt: straks zie je in de diff precies wat de agent deed.",
        do:
          opdracht([
            "Open <code>miniVaultOefening</code> als map in VS Code of Zed.",
            "Open een terminal in de editor (<strong>Terminal → New Terminal</strong>, in Zed <code>workspace: new terminal</code>).",
            "Typ <code>git status</code> en druk op <strong>Enter</strong>.",
            "Meldt Git nog wijzigingen? Typ <code>git add -A</code> en daarna <code>git commit -m \"Einde Ch6\"</code>."
          ]) +
          hulp("Hulp bij deze stap",
            "<ul><li>Ontbreken <code>bord.md</code> of <code>lesnotitiesPresentatie.md</code>? Kopieer ze uit de startbestanden van Ch6 naar de hoofdmap en commit.</li>" +
            "<li><code>fatal: not a git repository</code>? Je opende de verkeerde map. Open de map waarin je in Ch3 <code>git init</code> deed.</li></ul>"),
        success: "<code>bord.md</code>, <code>lesnotities.md</code> en <code>lesnotitiesPresentatie.md</code> staan in de hoofdmap en <code>git status</code> meldt <code>nothing to commit, working tree clean</code>.",
        xp: 10,
        badge: { id: "ch8-vertrekpunt", label: "Schone start", icon: "🧭" },
        items: [
          { type: "selfcheck", text: "git status meldt nothing to commit, working tree clean, en bord.md staat in de hoofdmap." }
        ]
      },
      {
        title: "Maak je persoonlijke repo naast de vault",
        learn: "Je afspraken gelden voor al je werk, niet alleen voor deze oefenvault. Daarom krijgen ze een eigen repo.",
        do:
          opdracht([
            'Download <code>mijnAgentsRepo.zip</code> en pak de map uit in de map die ook <code>Vault Ch2</code> bevat. Dus <strong>naast</strong> de vault, niet erin.<p><a class="btn-download" href="downloads/mijnAgentsRepo.zip" download>⬇ Download mijnAgentsRepo.zip</a></p>',
            "Open een tweede editorvenster (<strong>File → New Window</strong>) en open daarin de map <code>mijnAgentsRepo</code>.",
            "Open een terminal in dat venster en typ <code>git init</code>.",
            "Typ <code>git status</code>."
          ]) +
          cb("Vault Ch2/\n├── miniVaultOefening/     ← je oefenvault (Ch2–Ch6)\n└── mijnAgentsRepo/        ← nieuw, reist mee naar elk project\n    ├── AGENTS.md\n    ├── journal/\n    │   └── 2026-12.md\n    └── prompts/\n        └── samenvatten.md") +
          uitleg("Drie bestanden, elk met één taak",
            "<p><code>AGENTS.md</code> voor de regels, <code>journal/</code> voor je besluiten, <code>prompts/</code> voor opdrachten die je vaker gebruikt. Een eigen repo houdt ze bij elkaar, met hun geschiedenis in Git.</p>") +
          hulp("Hulp bij deze stap",
            "<ul><li>Staat <code>mijnAgentsRepo</code> toch in de vault? Sluit het venster, verplaats de map één niveau hoger en open ze opnieuw.</li>" +
            "<li>Kun je de zip niet openen? Maak de mappen <code>journal</code> en <code>prompts</code> zelf en kopieer de templates uit stap 3 en 4.</li></ul>"),
        success: "<code>git status</code> toont <code>AGENTS.md</code>, <code>journal/</code> en <code>prompts/</code> als untracked, en het pad van de terminal ligt niet in <code>miniVaultOefening</code>.",
        xp: 10,
        badge: { id: "ch8-repo", label: "Eigen repo", icon: "📁" },
        items: [
          {
            type: "single",
            q: "Je terminal toont …/Vault Ch2/miniVaultOefening/mijnAgentsRepo. Wat doe je?",
            options: [
              "Ik verplaats mijnAgentsRepo één niveau hoger, naast de vault.",
              "Niets, zo is het goed.",
              "Ik doe git init in miniVaultOefening."
            ],
            correct: 0,
            ok: "Juist. De repo hoort naast de vault, niet erin.",
            no: "Nog niet. Kijk naar het pad: de repo staat nu ín de vault."
          },
          { type: "selfcheck", text: "git status in mijnAgentsRepo toont AGENTS.md, journal/ en prompts/ als untracked." }
        ]
      },
      {
        title: "Schrijf één eigen afspraak",
        learn: "Een afspraak werkt pas als je ze naast het resultaat kunt leggen en ja of nee kunt zeggen.",
        do:
          opdracht([
            "Open <code>AGENTS.md</code> in <code>mijnAgentsRepo</code>.",
            "Lees de regels onder <strong>Afspraken voor elke opdracht</strong>.",
            "Denk aan een zin die je in Ch5 tot Ch7 telkens opnieuw in je prompt typte.",
            "Voeg die zin onderaan de lijst toe als één regel. Maak ze testbaar, zoals in de rechterkolom hieronder.",
            "Sla op met <strong>Ctrl+S</strong> (macOS: <strong>Cmd+S</strong>)."
          ]) +
          table([
            ["Vaag", "Testbaar"],
            ["Wees voorzichtig met bestanden.", "Wijzig alleen bestanden die de opdracht noemt."],
            ["Hou het kort.", "Geef hoogstens drie alinea's per sectie."],
            ["Gebruik geen verzonnen data.", "Schrijf <code>niet vermeld</code> als de bron datum, uur of plaats niet geeft."],
            ["Denk aan de bron.", "Zet onder elk resultaat de link <code>[Lesnotities](lesnotities.md)</code>."]
          ]) +
          uitleg("De template · AGENTS.md", cb(AGENTS_TEMPLATE)),
        success: "Je nieuwe regel zegt wat je achteraf in het resultaat kunt nakijken.",
        xp: 10,
        badge: { id: "ch8-afspraak", label: "Testbare afspraak", icon: "📏" },
        items: [
          {
            type: "single",
            q: "Welke regel kun je naast een diff leggen?",
            options: [
              "Schrijf nieuwe taken onder de kop ## Te doen in bord.md.",
              "Werk netjes en zorgvuldig.",
              "Denk goed na over de bron."
            ],
            correct: 0,
            ok: "Juist. Je ziet in de diff meteen of de taken onder die kop staan.",
            no: "Nog niet. Welke regel noemt iets wat je letterlijk in het resultaat kunt terugzien?"
          },
          { type: "text", q: "Welke regel voegde je toe?", placeholder: "Bijvoorbeeld: schrijf het antwoord in het Nederlands.", min: 10 }
        ]
      },
      {
        title: "Leg een besluit vast en commit je repo",
        learn: "Een journal is append-only: je voegt onderaan toe en past nooit een oudere regel aan.",
        do:
          opdracht([
            "Open <code>journal/2026-12.md</code>. Er staat al één besluit in.",
            "Zet je cursor onderaan het bestand en voeg dit tweede besluit toe. Pas de datum aan naar vandaag:" + cb(JOURNAL_ENTRY),
            "Open <code>prompts/samenvatten.md</code>. Heb je in Ch1 een eigen <code>prompt.md</code> gemaakt? Plak die dan onder <strong>Kopieerbare opdracht</strong> in plaats van het voorbeeld.",
            "Typ in de terminal van <code>mijnAgentsRepo</code>:" + cb("git add -A\ngit commit -m \"Ch8: persoonlijke werkafspraken\"")
          ]) +
          uitleg("Waarom append-only?",
            "<p>Verander je later van gedacht, dan schrijf je een nieuw besluit. Zo zie je over een maand nog waarom je iets besliste. Een herbruikbare prompt hoort om dezelfde reden in een bestand en niet in je chatgeschiedenis: je vindt hem terug en je vult alleen de bron in.</p>") +
          hulp("Hulp bij deze stap",
            "<ul><li><code>Please tell me who you are</code>? Typ <code>git config --local user.name 'Je Naam'</code> en <code>git config --local user.email 'jij@example.invalid'</code> en commit opnieuw.</li>" +
            "<li>Commit je per ongeluk vanuit de vault? Controleer met <code>git rev-parse --show-toplevel</code> in welke repo je terminal staat.</li></ul>"),
        success: "Het journal bevat twee besluiten, het eerste ongewijzigd, en <code>git status</code> in <code>mijnAgentsRepo</code> is schoon.",
        xp: 10,
        badge: { id: "ch8-journal", label: "Besluit vastgelegd", icon: "📓" },
        items: [
          {
            type: "single",
            q: "Je ontdekt dat een besluit van vorige week fout was. Wat doe je in het journal?",
            options: [
              "Ik voeg onderaan een nieuw besluit toe dat het oude corrigeert.",
              "Ik pas het oude besluit aan.",
              "Ik verwijder het oude besluit."
            ],
            correct: 0,
            ok: "Juist. Zo blijft zichtbaar wat je wanneer besliste.",
            no: "Nog niet. Een journal is append-only: je past nooit een oudere regel aan."
          },
          { type: "selfcheck", text: "git status in mijnAgentsRepo is schoon na mijn commit." }
        ]
      },
      {
        title: "Zet een AGENTS.md in de vault",
        learn: "Een agent zoekt zijn instructies in de map waar hij start. Een repo naast de vault vindt hij niet vanzelf.",
        do:
          opdracht([
            "Ga naar het editorvenster met <code>miniVaultOefening</code>.",
            'Download <code>vaultAgents.md</code>, zet het in de hoofdmap van de vault en noem het <code>AGENTS.md</code>.<p><a class="btn-download" href="downloads/vaultAgents.md" download>⬇ Download vaultAgents.md</a></p>',
            "Plak je eigen regel uit stap 3 onderaan <strong>Gedeelde afspraken</strong>.",
            "Typ in de terminal van de vault:" + cb("git add AGENTS.md\ngit commit -m \"Werkafspraken voor de oefenvault\"")
          ]) +
          uitleg("Waar zoekt een agent zijn instructies?",
            table([
              ["Niveau", "Codex", "Claude Code", "Geldt voor"],
              ["Je account", "<code>~/.codex/AGENTS.md</code>", "<code>~/.claude/CLAUDE.md</code>", "Al je projecten"],
              ["Project", "<code>AGENTS.md</code> van de Git-hoofdmap tot de map waar je start", "<code>CLAUDE.md</code>", "Dit project"],
              ["Sessie", "je prompt", "je prompt", "Deze ene opdracht"]
            ]) +
            "<p>Bij tegenspraak wint de regel die het dichtst bij de startmap staat. Daarom kopieer je de gedeelde regels in de <code>AGENTS.md</code> van de vault en zet je er de lokale regels bij, zoals «het bord is <code>bord.md</code>». Wat maar één keer geldt, blijft in je prompt.</p>" +
            fig(SVG_DISCOVERY, "Account, project en sessie: de regel het dichtst bij de werkmap wint.") +
            '<p class="field-help"><a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance" target="_blank" rel="noopener">OpenAI · Instructies met AGENTS.md</a></p>') +
          uitleg("De template · vaultAgents.md", cb(VAULT_TEMPLATE)),
        success: "<code>AGENTS.md</code> staat naast <code>bord.md</code> en <code>git status</code> is schoon.",
        xp: 10,
        badge: { id: "ch8-vault-agents", label: "Vault met afspraken", icon: "📌" },
        items: [
          {
            type: "single",
            q: "Je start Codex in mijnAgentsRepo en laat het bord in de vault aanvullen. Welke lokale afspraken kent hij?",
            options: [
              "Geen: hij leest de AGENTS.md van de map waar hij start, niet die van de vault.",
              "Alle afspraken uit beide repo's.",
              "Alleen die uit de vault."
            ],
            correct: 0,
            ok: "Juist. Start daarom altijd in de hoofdmap van de vault.",
            no: "Nog niet. Een agent zoekt zijn instructies vanaf de map waar hij start."
          },
          { type: "selfcheck", text: "AGENTS.md staat naast bord.md en is gecommit." }
        ]
      },
      {
        title: "Test je afspraken in een nieuwe sessie",
        learn: "Codex leest AGENTS.md bij de start van een sessie. Of hij je afspraken volgde, zie je in de diff, niet in zijn uitleg.",
        requiresRoute: true,
        do: function (route) {
          var reset = [
            'Zet het bord terug naar de start: kopieer de inhoud van het startbord uit Ch6 (<code>Ch6/startbestanden/bord.md</code>) over je <code>bord.md</code>.',
            'Toont <code>git status</code> een wijziging? Typ <code>git commit -am "Ch8: vers bord voor de test"</code>.'
          ];
          var body;
          if (!route) {
            body = '<p class="field-help">Kies eerst hierboven of je met een agent of met de oefenroute werkt.</p>';
          } else if (route === "chat") {
            body = opdracht(reset.concat([
              "Open een <strong>nieuwe</strong> Codex-chat in leesmodus, zoals in Ch5.",
              "Plak deze opdracht en verstuur:" + cb(TEST_PROMPT),
              "Controleer dat de agent <code>bord.md</code> en de kop <code>## Te doen</code> noemt.",
              "Schakel naar een modus die in de werkmap mag schrijven en antwoord: «Voer het voorstel uit in <code>bord.md</code>.»",
              "Typ <code>git status --short</code> en <code>git diff</code> en vergelijk met de tabel hieronder.",
              'Klopt alles? Typ <code>git commit -am "Ch8: bord aangevuld door de agent"</code>.'
            ]), route, "zet zelf de ontbrekende taken in bord.md in plaats van handelingen 3 tot 6.");
          } else {
            body = opdracht(reset.concat([
              "Open <code>lesnotitiesPresentatie.md</code> en <code>bord.md</code> naast elkaar.",
              "Zet de ontbrekende taken onder <code>## Te doen</code>, precies zoals <code>AGENTS.md</code> het voorschrijft.",
              "Typ <code>git status --short</code> en <code>git diff</code> en vergelijk met de tabel hieronder.",
              'Typ <code>git commit -am "Ch8: bord aangevuld"</code>.'
            ]), route, "je voert zelf uit wat de agent zou doen. Het automatisch inlezen van AGENTS.md test je in de uitdaging met een voorbereid antwoord.");
          }
          return '<div id="routeSlot"></div>' + body + EXPECT_TABLE +
            uitleg("Waarom een nieuwe sessie?",
              "<p>Een lopende sessie kent je nieuwe afspraken niet. Door eerst de afspraken te laten noemen, zie je of de agent het juiste bestand las. Daarna kijk je naar de diff, niet naar zijn uitleg.</p>" +
              fig(SVG_TESTLOOP, "Nieuwe sessie, afspraken noemen, diff beoordelen, herstellen of behouden, zo nodig een regel aanscherpen.")) +
            hulp("Ging het mis? Herstel en probeer opnieuw",
              "<ol><li>Bekijk alle gewijzigde paden met <code>git status --short</code>.</li>" +
              "<li>Zet het bord terug met <code>git restore bord.md</code>. Een nieuw bestand dat de agent maakte, verwijder je na controle.</li>" +
              "<li>Maak de regel die hij brak concreter in <code>AGENTS.md</code> en commit.</li>" +
              "<li>Start een nieuwe sessie en herhaal de test.</li></ol>" +
              table([
                ["Situatie", "Wat doe je?"],
                ["De agent noemt geen lokale afspraken", "Startte je in de hoofdmap van de vault? Staat <code>AGENTS.md</code> daar direct? Start een nieuwe sessie."],
                ["De agent maakt een tweede bestand", "Noem <code>bord.md</code> voluit in de regel en herstel."],
                ["De agent vult een presentatiedatum in", "Controleer of de regel over <code>deadline niet vermeld</code> erin staat."],
                ["Je harnas leest <code>AGENTS.md</code> niet", "Claude Code gebruikt bijvoorbeeld <code>CLAUDE.md</code>. Kopieer je regels naar die naam."]
              ]));
        },
        success: "Alleen <code>bord.md</code> is gewijzigd en de diff komt overeen met de tabel.",
        xp: 10,
        badge: { id: "ch8-test", label: "Afspraak getest", icon: "🧪" },
        items: [
          {
            type: "single",
            q: "De agent zegt: «Ik heb alle afspraken gevolgd.» git status toont ook ?? takenlijst.md. Wat geldt?",
            options: [
              "De diff: hij maakte een tweede bestand, dus hij brak de regel over het bord.",
              "Zijn uitleg: hij zegt dat hij alles volgde.",
              "Allebei een beetje."
            ],
            correct: 0,
            ok: "Juist. Je controleert de uitvoer, niet de uitleg.",
            no: "Nog niet. Wat zegt git status? Dat is het bewijs."
          },
          { type: "selfcheck", text: "Alleen bord.md is gewijzigd en de taken komen overeen met de tabel." }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Waar hoort de afspraak?",
      intro: "Sorteer de afspraken: gedeeld, lokaal of eenmalig.",
      xp: 25,
      badge: { id: "ch8-sorteerder", label: "Afsprakensorteerder", icon: "🗃️" },
      items: [
        {
          type: "bucket",
          q: "Waar hoort elke afspraak?",
          items: [
            "Verzin geen datums.",
            "Het bord is bord.md in de hoofdmap.",
            "Vat deze les samen.",
            "Wijzig geen bestanden die de opdracht niet noemt."
          ],
          categories: ["Gedeeld (mijnAgentsRepo)", "Lokaal (vault-AGENTS.md)", "Eenmalig (prompt)"],
          correct: [0, 1, 2, 0],
          hint: "Geldt het overal, alleen in deze vault, of alleen nu?",
          ok: "Juist. Gedeelde regels kopieer je mee in de vault, lokale regels horen alleen daar.",
          no: "Nog niet. Vraag je per regel af: overal, alleen hier, of alleen nu?"
        }
      ]
    },
    final: {
      title: "Uitdaging · de agent die het té snel deed",
      body:
        '<p class="lead">Tot nu toe gaf je de agent een lange, zorgvuldige prompt. Nu geef je één korte zin en laat je je <code>AGENTS.md</code> het werk doen. Zo zie je meteen welke afspraak ontbreekt.</p>' +
        opdracht([
          "Zet een timer op 15 minuten.",
          'Download <code>lesnotitiesProject.md</code>, zet het in de hoofdmap van de vault en commit.<p><a class="btn-download" href="downloads/lesnotitiesProject.md" download>⬇ Download lesnotitiesProject.md</a></p>',
          "Open een nieuwe Codex-chat in een modus die in de werkmap mag schrijven. Typ alleen:" + cb("Zet de taken uit lesnotitiesProject.md op het bord."),
          "Bekijk <code>git status --short</code> en <code>git diff</code>, en leg elke taak naast de notitie.",
          "Schrijf voor elke fout op welke regel uit je <code>AGENTS.md</code> de agent brak. Staat er geen regel voor, schrijf er dan een bij in <code>AGENTS.md</code>.",
          "Herstel de fouten zoals in stap 6, commit je aangepaste <code>AGENTS.md</code> en voeg een besluit toe aan je journal."
        ]) +
        '<p class="field-help">Zonder agent (oefenroute): lees het voorbereide antwoord hieronder in plaats van handelingen 3 en 4. Er zitten <strong>vier</strong> fouten in. Drie breken een regel uit <code>vaultAgents.md</code>, voor één staat er nog geen regel. Werk je aan een eigen project zonder persoonlijke gegevens? Zet er een <code>AGENTS.md</code> in met drie testbare regels en doe dezelfde test.</p>' +
        uitleg("De notitie · lesnotitiesProject.md", cb(PROJECT_NOTE)) +
        uitleg("Voorbereid antwoord · voor de oefenroute",
          "<p>Wat de agent antwoordde:</p><blockquote>" + AGENT_REPLY + "</blockquote>" +
          "<p><code>git status --short</code></p>" + cb(AGENT_STATUS) +
          "<p>Inhoud van <code>takenProject.md</code></p>" + cb(AGENT_FILE)),
      xp: 50,
      badge: { id: "ch8-meester", label: "Afsprakenarchitect", icon: "🏆" },
      completionHtml:
        "<p>Je liet een agent werken met één zin, en je zag in de diff welke afspraak hij brak en welke nog ontbrak. Je <code>AGENTS.md</code> is nu beter dan een uur geleden.</p>" +
        "<p>Bewaar beide repo's. In de integratieproef van week 12 gebruik je dezelfde afspraken op nieuw lesmateriaal.</p>",
      items: [
        {
          type: "multi",
          q: "Welke vier fouten zitten in het voorbereide antwoord?",
          options: [
            "De taken staan in een nieuw bestand in plaats van in bord.md.",
            "De agent wijzigde de bron lesnotitiesProject.md.",
            "De deadline voor het projectonderwerp klopt niet.",
            "De Arduino IDE krijgt een deadline die niet in de notitie staat.",
            "Antwoord en taken staan in het Engels.",
            "De kick-off ontbreekt als taak."
          ],
          correct: [0, 1, 3, 4],
          ok: "Alle vier gevonden. De kick-off is een afspraak, geen taak, en de deadline van het onderwerp klopt.",
          no: "Nog niet. Leg elke taak naast de notitie en kijk naar git status."
        },
        {
          type: "single",
          q: "Voor welke fout staat er nog geen regel in vaultAgents.md?",
          options: [
            "Het antwoord is in het Engels.",
            "Er is een tweede takenlijst.",
            "De bron is gewijzigd.",
            "Er is een verzonnen deadline."
          ],
          correct: 0,
          ok: "Juist. Die regel schrijf je er zelf bij.",
          no: "Nog niet. Zoek elke fout op in de regels van vaultAgents.md. Welke vind je niet?"
        },
        {
          type: "single",
          q: "Welke nieuwe regel voorkomt de laatste fout het best?",
          options: [
            "Schrijf antwoorden en nieuwe taken in het Nederlands, ook als de opdracht kort is.",
            "Let op de taal.",
            "Wees consequent."
          ],
          correct: 0,
          ok: "Juist. Die kun je naast de diff leggen: staat er een Engelse taak, dan is de regel gebroken.",
          no: "Nog niet. Kies de regel die je met ja of nee kunt nakijken."
        },
        { type: "selfcheck", text: "Mijn aangepaste AGENTS.md is gecommit en mijn journal heeft er een besluit over." }
      ]
    }
  };
})();
