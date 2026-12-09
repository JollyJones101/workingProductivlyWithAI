/* Inhoud voor Ch4 — Onderdelen van een AI-systeem.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var TASK_PROMPT =
    "Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt.\n" +
    "Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.\n" +
    "Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.";

  var PROCESBEWIJS_TEMPLATE =
    "## Ch4 · Onderdelen van een AI-systeem\n" +
    "\n" +
    "- Gelabeld spoor: opdracht, context, model, agent, harnas, tool, skill, toolresultaat.\n" +
    "- Instructiebron van de aanpak: de skill `afspraak-bron-controle`.\n" +
    "- Begrenzing: het harnas paste de ingestelde leesrechten toe.\n" +
    "- Zonder `lesnotities.md` gebruikte het model de taakdeadline van 12.00 uur ten onrechte als starttijd. De afspraak begint om 14.00 uur.";

  var GIT_CHECK =
    "git status --short\n" +
    "git add -- procesbewijs.md\n" +
    "git diff --cached --name-only\n" +
    "git commit -m \"Ch4: procesbewijs toevoegen\"\n" +
    "git status --short";

  var POWERSHELL_CHECK =
    "Get-Location\n" +
    "Get-ChildItem -Name\n" +
    "git status";

  var BASH_CHECK =
    "pwd\n" +
    "ls\n" +
    "git status";

  var SVG_AGENTLUS = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="alTitle alDesc">
  <title id="alTitle">De agentlus in vijf stappen</title>
  <desc id="alDesc">Het harnas stelt de context samen, het model stelt een actie voor, het harnas controleert de rechten en voert uit, het resultaat gaat terug in de context en de lus herhaalt tot het doel bereikt is.</desc>
  <defs><marker id="alArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="200" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="120" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">1. Context samenstellen</text>
  <text x="120" y="76" text-anchor="middle" font-size="12" fill="#4a5c66">het harnas</text>
  <rect x="280" y="30" width="200" height="60" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">2. Actie voorstellen</text>
  <text x="380" y="76" text-anchor="middle" font-size="12" fill="#4a5c66">het model</text>
  <rect x="540" y="30" width="200" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="640" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">3. Rechten controleren</text>
  <text x="640" y="76" text-anchor="middle" font-size="12" fill="#4a5c66">het harnas</text>
  <rect x="540" y="150" width="200" height="60" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="640" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">4. Uitvoeren</text>
  <text x="640" y="196" text-anchor="middle" font-size="12" fill="#4a5c66">de tool</text>
  <rect x="280" y="150" width="200" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">5. Resultaat terug</text>
  <text x="380" y="196" text-anchor="middle" font-size="12" fill="#4a5c66">in de context</text>
  <line x1="220" y1="60" x2="278" y2="60" stroke="#0f766e" stroke-width="2" marker-end="url(#alArrow)"/>
  <line x1="480" y1="60" x2="538" y2="60" stroke="#0f766e" stroke-width="2" marker-end="url(#alArrow)"/>
  <line x1="640" y1="90" x2="640" y2="148" stroke="#0f766e" stroke-width="2" marker-end="url(#alArrow)"/>
  <line x1="540" y1="180" x2="482" y2="180" stroke="#0f766e" stroke-width="2" marker-end="url(#alArrow)"/>
  <path d="M280,180 L120,180 L120,92" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#alArrow)"/>
  <text x="200" y="205" text-anchor="middle" font-size="12" fill="#4a5c66">herhaal tot het doel bereikt is</text>
  <text x="380" y="270" text-anchor="middle" font-size="13" fill="#4a5c66">Het model doet één voorstel per beurt. De lus volgt dat voorstel op en laat opnieuw beslissen.</text>
</svg>`;

  var SVG_CONTEXT = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="cxTitle cxDesc">
  <title id="cxTitle">Wat het model in één beurt ziet</title>
  <desc id="cxDesc">De context bevat de systeeminstructie, de skill, de opdracht en eerdere toolresultaten. De opdracht is één blok binnen de context.</desc>
  <rect x="20" y="20" width="470" height="220" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="15" font-weight="700" fill="#0b5a54">Contextvenster · wat het model ziet</text>
  <rect x="40" y="64" width="430" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="86" font-size="13" fill="#14232b">Systeeminstructie · «Je mag alleen lezen.»</text>
  <rect x="40" y="106" width="430" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="128" font-size="13" fill="#14232b">Skill · afspraak-bron-controle</text>
  <rect x="40" y="148" width="430" height="34" rx="6" fill="#fdf1e0" stroke="#8a4b00"/>
  <text x="56" y="170" font-size="13" font-weight="700" fill="#8a4b00">Opdracht · jouw tekst</text>
  <rect x="40" y="190" width="430" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="212" font-size="13" fill="#14232b">Eerdere stappen en toolresultaten</text>
  <rect x="540" y="90" width="190" height="80" rx="12" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="635" y="122" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Model</text>
  <text x="635" y="144" text-anchor="middle" font-size="12" fill="#4a5c66">leest de context</text>
  <line x1="490" y1="130" x2="538" y2="130" stroke="#0f766e" stroke-width="2" marker-end="url(#cxArrow)"/>
  <defs><marker id="cxArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <text x="380" y="252" text-anchor="middle" font-size="12" fill="#4a5c66">De opdracht is één blok. De context is alles samen.</text>
</svg>`;

  var SVG_SPOREN = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="spTitle spDesc">
  <title id="spTitle">Spoor A en spoor B naast elkaar</title>
  <desc id="spDesc">Spoor A kan lesnotities.md lezen en vindt de afspraakzin. Spoor B mag alleen To-do.md lezen, krijgt een weigering en vindt enkel een taakdeadline van 12.00 uur.</desc>
  <defs><marker id="spArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="20" width="350" height="250" rx="12" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="195" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Spoor A · met de skill</text>
  <rect x="40" y="64" width="310" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="86" font-size="13" fill="#14232b">Lezen mag: lesnotities.md</text>
  <rect x="40" y="108" width="310" height="34" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="56" y="130" font-size="13" fill="#14232b">Zoeken: «feedbackoverleg»</text>
  <rect x="40" y="152" width="310" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="56" y="174" font-size="13" fill="#14232b">Bronzin gevonden</text>
  <rect x="40" y="196" width="310" height="50" rx="6" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="56" y="217" font-size="12" fill="#0b5a54">Antwoord: 9 december 2026,</text>
  <text x="56" y="235" font-size="12" fill="#0b5a54">14.00–14.30 uur, B204</text>
  <rect x="390" y="20" width="350" height="250" rx="12" fill="#fdf1e0" stroke="#8a4b00" stroke-width="2"/>
  <text x="565" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4b00">Spoor B · zonder de lesnotitie</text>
  <rect x="410" y="64" width="310" height="34" rx="6" fill="#ffffff" stroke="#8a4b00"/>
  <text x="426" y="86" font-size="13" fill="#14232b">Lezen mag: alleen To-do.md</text>
  <rect x="410" y="108" width="310" height="34" rx="6" fill="#ffffff" stroke="#8a4b00"/>
  <text x="426" y="130" font-size="13" fill="#14232b">Harnas weigert lesnotities.md</text>
  <rect x="410" y="152" width="310" height="34" rx="6" fill="#ffffff" stroke="#8a4b00"/>
  <text x="426" y="174" font-size="13" fill="#14232b">Treffer: deadline 12.00 uur</text>
  <rect x="410" y="196" width="310" height="50" rx="6" fill="#fbe9e9" stroke="#a11b1b"/>
  <text x="426" y="217" font-size="12" fill="#a11b1b">Fout antwoord: 12.00 uur</text>
  <text x="426" y="235" font-size="12" fill="#a11b1b">als starttijd van het overleg</text>
</svg>`;

  var SVG_LABELS = `
<svg viewBox="0 0 760 280" role="img" aria-labelledby="lbTitle lbDesc">
  <title id="lbTitle">Tien stappen en hun label</title>
  <desc id="lbDesc">Stap 1 opdracht, stap 2 context, stap 3 model, stap 4 harnas, stap 5 tool, stap 6 toolresultaat, stap 7 agent, stap 8 tool, stap 9 model, stap 10 harnas.</desc>
  <rect x="20" y="20" width="720" height="240" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="15" font-weight="700" fill="#0b5a54">Het uitvoeringsspoor, stap voor stap gelabeld</text>
  <rect x="40" y="64" width="130" height="34" rx="6" fill="#fdf1e0" stroke="#8a4b00"/>
  <text x="105" y="86" text-anchor="middle" font-size="12" fill="#8a4b00">1 · opdracht</text>
  <rect x="185" y="64" width="130" height="34" rx="6" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="250" y="86" text-anchor="middle" font-size="12" fill="#0b5a54">2 · context</text>
  <rect x="330" y="64" width="130" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="395" y="86" text-anchor="middle" font-size="12" fill="#14232b">3 · model</text>
  <rect x="475" y="64" width="130" height="34" rx="6" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="540" y="86" text-anchor="middle" font-size="12" fill="#0b5a54">4 · harnas</text>
  <rect x="620" y="64" width="120" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="680" y="86" text-anchor="middle" font-size="12" fill="#14232b">5 · tool</text>
  <rect x="40" y="118" width="130" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="105" y="140" text-anchor="middle" font-size="12" fill="#14232b">6 · toolresultaat</text>
  <rect x="185" y="118" width="130" height="34" rx="6" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="250" y="140" text-anchor="middle" font-size="12" fill="#0b5a54">7 · agent</text>
  <rect x="330" y="118" width="130" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="395" y="140" text-anchor="middle" font-size="12" fill="#14232b">8 · tool</text>
  <rect x="475" y="118" width="130" height="34" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="540" y="140" text-anchor="middle" font-size="12" fill="#14232b">9 · model</text>
  <rect x="620" y="118" width="120" height="34" rx="6" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="680" y="140" text-anchor="middle" font-size="12" fill="#0b5a54">10 · harnas</text>
  <text x="380" y="190" text-anchor="middle" font-size="13" fill="#4a5c66">Eén label per stap. De skill uit stap 2 is een tekstblok in de context.</text>
  <text x="380" y="218" text-anchor="middle" font-size="13" fill="#4a5c66">Het harnas beslist of een actie mag; de tool voert uit.</text>
  <text x="380" y="246" text-anchor="middle" font-size="13" fill="#4a5c66">Het model levert één voorstel per beurt; de agent draait de lus.</text>
</svg>`;

  window.COURSE = {
    id: "ch4",
    kicker: "Hoofdstuk 4 · Elektronica-ICT",
    title: "Onderdelen van een AI-systeem",
    mission: "Ontleed de zoekactie van Ch2 en wijs elk onderdeel van het AI-systeem aan.",
    objectives: [
      "Label model, context, agent, harnas, tool en skill.",
      "Verklaar waarom het antwoord verandert als de bron uit de context verdwijnt.",
      "Bewijs je analyse in het procesbewijs."
    ],
    intro: {
      eyebrow: "Hoofdstuk 4 · Elektronica-ICT · eerste jaar",
      title: "Onderdelen van een AI-systeem",
      lead:
        "In Ch2 zocht een agent voor de docent het feedbackoverleg op. In Ch3 legde je de oefenvault vast met Git. Vandaag keer je terug naar dezelfde zoekvraag en onderzoek je wat er tussen de opdracht en het antwoord gebeurt.",
      body:
        "<p>Je labelt elk onderdeel in een voorbereid spoor en verklaart waarom het antwoord verandert wanneer de bron uit de context verdwijnt. Je hebt <strong>geen account, sleutel of netwerkverbinding</strong> nodig.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je stelt dezelfde vraag twee keer, en de ene keer krijg je een juist antwoord en de andere keer iets fout. Je snapt niet waarom: je typte toch hetzelfde? Je weet niet of je de agent kunt vertrouwen, en als het antwoord niet klopt, weet je niet waar je moet ingrijpen. Je gaat twijfelen aan de tool, of erger, je neemt het foute antwoord over omdat het zo zelfzeker klinkt.</p>" +
        "<p>In dit hoofdstuk ontleed je wat er tussen je vraag en het antwoord gebeurt: het model, de context, de agent, het harnas, de tool en de skill. Je ziet waar een fout vandaan komt en welk onderdeel je moet bijsturen. Je hoeft zelf geen model te bouwen, maar je moet wel begrijpen waarom het misloopt. Anders kun je een agent niet met vertrouwen gebruiken.</p>" +
        "</div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>elf stappen</strong>. Elke stap heeft een controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen chataccount nodig</strong>: de sessie is voorbereid.</li>" +
        "</ul></div>" +
        "<h2>De oefenbestanden</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Bestand</th><th>Wat vind je erin?</th></tr>" +
        '<tr><td><a href="downloads/uitvoeringsspoor.md" download>uitvoeringsspoor.md</a></td><td>De voorbereide sessie, met lege labels</td></tr>' +
        '<tr><td><a href="downloads/afspraakBronControle-SKILL.md" download>afspraakBronControle-SKILL.md</a></td><td>Herbruikbare instructies voor het vinden van een afspraak en de bronzin</td></tr>' +
        '<tr><td><a href="downloads/uitvoeringsspoor-ingevuld.md" download>uitvoeringsspoor-ingevuld.md</a></td><td>Dezelfde sessie met de labels en het waarom</td></tr>' +
        '<tr><td><a href="downloads/begrippen.md" download>begrippen.md</a></td><td>Definities, tokens, contextvenster, agentlus en verdieping</td></tr>' +
        "</table></div>" +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Als een opdracht anders loopt</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Situatie</th><th>Wat controleer je?</th></tr>" +
        "<tr><td>Je hebt geen werkende Git-repo.</td><td>Sla stap 1 over en controleer alleen de bestanden. Het hoofdstuk gebruikt een voorbereide sessie, geen eigen repo.</td></tr>" +
        "<tr><td>Je wilt de sessie live openen.</td><td>Lees het spoor als tekst. Alle stappen staan uitgeschreven. In Ch5 voer je zelf een leesopdracht uit.</td></tr>" +
        "<tr><td>Je twijfelt tussen model en agent.</td><td>Het model levert één voorstel per beurt. De agent is de lus die het voorstel opvolgt en opnieuw laat beslissen.</td></tr>" +
        "<tr><td>Je twijfelt tussen harnas en tool.</td><td>Het harnas bepaalt de regels en de rechten. De tool is één concrete functie binnen die regels.</td></tr>" +
        "<tr><td>Je twijfelt tussen skill en tool.</td><td>Een skill is tekst met instructies. Een tool voert een actie uit.</td></tr>" +
        "<tr><td>Je antwoord wijkt af van de controleversie.</td><td>Zoek de reden per stap op in <code>uitvoeringsspoor-ingevuld.md</code>. Een verdedigbaar alternatief mag, als je het kunt uitleggen.</td></tr>" +
        "<tr><td>Spoor B geeft een ander antwoord dan je verwachtte.</td><td>Controleer welke bestanden de agent mocht lezen. In <code>To-do.md</code> staat een taakdeadline. Voor de gevraagde afspraak heb je de bronzin uit <code>lesnotities.md</code> nodig.</td></tr>" +
        "</table></div></details>" +
        '<details class="solution"><summary>Tijdens de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–30 min</td><td>1–2 · Zoekactie uit Ch2 hernemen en de zes onderdelen benoemen</td></tr>" +
        "<tr><td>30–70 min</td><td>3–4 · Spoor lezen, opdracht en context labelen</td></tr>" +
        "<tr><td>70–110 min</td><td>5–7 · Model, agent, harnas, tool, skill en toolresultaat</td></tr>" +
        "<tr><td>110–125 min</td><td>Pauze</td></tr>" +
        "<tr><td>125–175 min</td><td>8–9 · Vergelijken en de bron uit de context halen</td></tr>" +
        "<tr><td>175–215 min</td><td>10 · Instructiebronnen en begrenzing benoemen</td></tr>" +
        "<tr><td>215–240 min</td><td>11 · Procesbewijs en bespreking</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Hervat bij je Git-checkpoint",
        learn:
          "Je vertrekt van de vault zoals je die in Ch3 hebt bewaard. Open <code>miniVaultOefening</code> in je editor en controleer de toestand in de geïntegreerde terminal, zoals in Ch3.",
        do:
          "<p>Controleer je werkmap en de toestand van je repository.</p>" +
          "<h3>Windows PowerShell</h3>" +
          cb(POWERSHELL_CHECK) +
          "<h3>macOS en Linux</h3>" +
          cb(BASH_CHECK) +
          "<p>Je ziet de bestanden uit Ch2 en Ch3: <code>agenda.md</code>, <code>lesnotities.md</code>, <code>procesbewijs.md</code>, <code>samenvatting.md</code>, <code>To-do.md</code>, de mappen <code>voorbereiding</code> en <code>archief</code>, en <code>.gitignore</code>. <code>git status</code> meldt een schone werkmap als je sinds het checkpoint niets wijzigde.</p>" +
          '<div class="block warn"><h3>Geen werkende Git-repo?</h3>' +
          "<p>Dat is voor dit hoofdstuk geen blokkade. Je leest en labelt een voorbereide sessie; je voert zelf geen agent uit. Controleer in dat geval alleen dat de bestanden er staan.</p></div>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt je werkmap aanwijzen en <code>lesnotities.md</code> openen. Je weet of je op het Ch3-checkpoint staat of niet.</p></div>',
        success:
          "Je werkmap staat open en je weet of je op het Ch3-checkpoint staat of niet.",
        xp: 10,
        badge: { id: "ch4-checkpoint", label: "Checkpoint gecontroleerd", icon: "📂" },
        items: [
          { type: "selfcheck", text: "Ik heb miniVaultOefening geopend en kan lesnotities.md openen." },
          {
            type: "single",
            q: "Wat meldt git status als je sinds het Ch3-checkpoint niets wijzigde?",
            options: ["Een schone werkmap", "Een merge-conflict", "Een nieuwe commit die klaarstaat"],
            correct: 0,
            ok: "Juist. Zonder wijzigingen is de werkmap schoon.",
            no: "Nog niet. Kijk naar de uitvoer van git status: zijn er gewijzigde bestanden of niet?"
          },
          {
            type: "single",
            q: "Je hebt geen werkende Git-repo. Wat doe je in dit hoofdstuk?",
            options: [
              "Ik controleer alleen dat de bestanden er staan; dat is geen blokkade.",
              "Ik stop met het hoofdstuk tot ik een repo heb.",
              "Ik maak snel een nieuwe AI-agent aan."
            ],
            correct: 0,
            ok: "Juist. Het hoofdstuk gebruikt een voorbereide sessie, geen eigen repo.",
            no: "Nog niet. Lees de waarschuwing: je leest en labelt een voorbereide sessie."
          }
        ]
      },
      {
        title: "Ken de zes onderdelen",
        learn:
          "Zes begrippen komen in elke agenttaak terug. Lees ze één keer aandachtig; daarna gebruik je ze de rest van het hoofdstuk." +
          '<div class="table-wrap"><table>' +
          "<tr><th>Onderdeel</th><th>Wat het doet</th></tr>" +
          "<tr><td><strong>Model</strong></td><td>Voorspelt tekst. Het leest de context en levert een antwoord of een voorstel voor een actie. Het opent zelf geen bestanden.</td></tr>" +
          "<tr><td><strong>Context</strong></td><td>Alles wat het model in één beurt ziet: systeeminstructie, opdracht, skillinstructies, eerdere stappen en toolresultaten.</td></tr>" +
          "<tr><td><strong>Agent</strong></td><td>Beslist in een lus wat de volgende stap is: een tool gebruiken, een resultaat lezen of antwoorden.</td></tr>" +
          "<tr><td><strong>Harnas</strong></td><td>Het programma rond het model. Het draait de lus, stelt de context samen, biedt tools aan en begrenst de rechten.</td></tr>" +
          "<tr><td><strong>Tool</strong></td><td>Eén afgebakende functie, bijvoorbeeld een bestand lezen of in een map zoeken. De tool voert uit; het model vraagt aan.</td></tr>" +
          "<tr><td><strong>Skill</strong></td><td>Een pakket herbruikbare instructies om de aanpak te sturen. De skill van deze oefening bestaat uit tekst die in de context wordt opgenomen.</td></tr>" +
          "</table></div>" +
          "<p>Drie begrippen bepalen hoe groot en hoe bruikbaar de context is:</p>" +
          "<ul>" +
          "<li>Een <strong>token</strong> is een stukje tekst waarmee het model rekent, ongeveer een woorddeel.</li>" +
          "<li>Het <strong>contextvenster</strong> is het maximum aantal tokens dat het model in één beurt kan verwerken.</li>" +
          "<li>De <strong>agentlus</strong> is de herhaling: context samenstellen, actie voorstellen, rechten controleren, uitvoeren, resultaat teruggeven.</li>" +
          "</ul>",
        do:
          "<p>Lees de tabel en de drie begrippen. Bekijk daarna de agentlus. Open zo nodig de <a href=\"downloads/begrippen.md\" download>naslag over de begrippen</a>.</p>" +
          fig(SVG_AGENTLUS, "De agentlus: het harnas stelt de context samen, het model stelt voor, het harnas controleert de rechten, de tool voert uit en het resultaat gaat terug in de context.") +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt in eigen woorden het verschil uitleggen tussen model en agent, en tussen harnas en tool. Lukt dat niet, lees dan de twee paren onderaan <code>begrippen.md</code>.</p></div>',
        success:
          "Je kunt model en agent onderscheiden, en harnas en tool.",
        xp: 10,
        badge: { id: "ch4-zes-onderdelen", label: "Zes onderdelen gekend", icon: "🧩" },
        items: [
          {
            type: "single",
            q: "Wat is het verschil tussen model en agent?",
            options: [
              "Het model doet één voorstel per beurt; de agent is de lus die dat voorstel opvolgt en opnieuw laat beslissen.",
              "Het model voert tools uit; de agent schrijft de systeeminstructie.",
              "Er is geen verschil; het zijn twee namen voor hetzelfde."
            ],
            correct: 0,
            ok: "Juist. Het model levert één voorstel; de agent draait de lus.",
            no: "Nog niet. Denk aan één voorstel per beurt tegenover een herhaling van stappen."
          },
          {
            type: "single",
            q: "Wat is het verschil tussen harnas en tool?",
            options: [
              "Het harnas bepaalt de regels en de rechten; de tool is één concrete functie binnen die regels.",
              "Het harnas leest bestanden; de tool stelt de context samen.",
              "Het harnas is het model; de tool is de skill."
            ],
            correct: 0,
            ok: "Juist. Het harnas begrenst, de tool voert één actie uit.",
            no: "Nog niet. Wie beslist of iets mag, en wie voert de actie uit?"
          },
          {
            type: "multi",
            q: "Welke onderdelen horen bij de zes begrippen?",
            options: ["Model", "Context", "Agent", "Harnas", "Tool", "Skill", "Editor"],
            correct: [0, 1, 2, 3, 4, 5],
            ok: "Juist. Dat zijn de zes onderdelen; de editor hoort er niet bij.",
            no: "Nog niet. Kijk naar de tabel met zes rijen."
          },
          {
            type: "number",
            q: "Hoeveel onderdelen komen volgens de tabel in elke agenttaak terug?",
            answer: 6,
            ok: "Juist: zes onderdelen.",
            no: "Nog niet. Tel de rijen in de tabel."
          },
          { type: "selfcheck", text: "Ik kan in eigen woorden het verschil uitleggen tussen model en agent, en tussen harnas en tool." }
        ]
      },
      {
        title: "Lees het uitvoeringsspoor",
        learn:
          "De sessie is vooraf voorbereid, zodat je je op de onderdelen kunt concentreren in plaats van op de installatie van een agent. Het bestand bevat twee sporen. <strong>Spoor A</strong> werkt met de skill en kan de lesnotitie lezen. <strong>Spoor B</strong> krijgt dezelfde opdracht en kan alleen <code>To-do.md</code> lezen.",
        do:
          "<p>Open <a href=\"downloads/uitvoeringsspoor.md\" download>uitvoeringsspoor.md</a>. Je volgt dezelfde taak als in Ch2:</p>" +
          cb(TASK_PROMPT) +
          "<p>Lees beide sporen volledig door voordat je iets invult.</p>" +
          fig(SVG_SPOREN, "Spoor A vindt de afspraakzin in lesnotities.md. Spoor B mag alleen To-do.md lezen en vindt enkel een taakdeadline.") +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt de taak in één zin herhalen en aanduiden waar spoor B verschilt van spoor A.</p></div>',
        success:
          "Je kunt de taak herhalen en aanduiden waar spoor B verschilt van spoor A.",
        xp: 10,
        badge: { id: "ch4-spoor-gelezen", label: "Spoor gelezen", icon: "📖" },
        items: [
          {
            type: "single",
            q: "Welk spoor kan lesnotities.md lezen?",
            options: ["Spoor A", "Spoor B", "Geen van beide"],
            correct: 0,
            ok: "Juist. Spoor A werkt met de skill en kan de lesnotitie lezen.",
            no: "Nog niet. Kijk per spoor welke bestanden de agent mag lezen."
          },
          {
            type: "single",
            q: "Waarin verschilt spoor B van spoor A?",
            options: [
              "Spoor B mag alleen To-do.md lezen en niet lesnotities.md.",
              "Spoor B krijgt een andere opdracht.",
              "Spoor B gebruikt geen harnas."
            ],
            correct: 0,
            ok: "Juist. De opdracht is dezelfde; alleen de leesgrens verschilt.",
            no: "Nog niet. De opdracht is identiek. Let op de leesbegrenzing."
          },
          { type: "selfcheck", text: "Ik heb beide sporen volledig gelezen voordat ik iets invulde." }
        ]
      },
      {
        title: "Label de opdracht en de context",
        learn:
          "Stap 1 is de tekst die jij typt. Dat is de <strong>opdracht</strong>. Stap 2 toont drie blokken die het harnas vóór de eerste modelbeurt laadt: de systeeminstructie, de skill en de opdracht. Samen zijn ze de <strong>context</strong>. Let op het verschil: de opdracht is één blok, de context is alles wat het model in die beurt ziet, inclusief de opdracht.",
        do:
          "<p>Vul stap 1 en stap 2 in op je spoor.</p>" +
          fig(SVG_CONTEXT, "De context bevat de systeeminstructie, de skill, de opdracht en eerdere toolresultaten. De opdracht is één blok binnen de context.") +
          '<div class="block success"><h3>Controlepunt</h3><p>Je hebt bij stap 1 <code>opdracht</code> en bij stap 2 <code>context</code> ingevuld. Je kunt aanwijzen welk blok in stap 2 van jou afkomstig is en welke blokken het harnas toevoegde.</p></div>',
        success:
          "Je hebt stap 1 en stap 2 gelabeld en weet welk blok van jou komt.",
        xp: 10,
        badge: { id: "ch4-opdracht-context", label: "Opdracht en context", icon: "🏷️" },
        items: [
          {
            type: "single",
            q: "Welk label hoort bij stap 1?",
            options: ["opdracht", "context", "model"],
            correct: 0,
            ok: "Juist. Stap 1 is de tekst die jij typt: de opdracht.",
            no: "Nog niet. Stap 1 is wat jij zelf typt."
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 2?",
            options: ["context", "opdracht", "tool"],
            correct: 0,
            ok: "Juist. Stap 2 toont alles wat het model in die beurt ziet: de context.",
            no: "Nog niet. Stap 2 bevat systeeminstructie, skill en opdracht samen."
          },
          {
            type: "single",
            q: "Welk blok in stap 2 is van jou afkomstig?",
            options: ["De opdracht", "De systeeminstructie", "De skill"],
            correct: 0,
            ok: "Juist. De opdracht typte jij; de andere blokken voegde het harnas toe.",
            no: "Nog niet. Welk blok heb je zelf getypt?"
          },
          { type: "selfcheck", text: "Ik heb bij stap 1 opdracht en bij stap 2 context ingevuld." }
        ]
      },
      {
        title: "Label het model en de agent",
        learn:
          "In stap 3 stelt het model een actie voor: <code>read lesnotities.md</code>. Het model levert tekst, geen bestandsinhoud. In stap 7 gaat de lus verder met een tweede actie; dat is de <strong>agent</strong> aan het werk. In stap 9 schrijft het model het antwoord. Het model doet één voorstel per beurt. De agent is de lus die voorstellen opvolgt en opnieuw laat beslissen.",
        do:
          "<p>Vul stap 3, 7 en 9 in op je spoor.</p>" +
          cb("read lesnotities.md") +
          "<p>Zonder lus zou het model na stap 3 stoppen met een voorstel in plaats van een antwoord.</p>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt uitleggen waarom stap 3 bij het model hoort en stap 7 bij de agent, ook al is het in beide gevallen het model dat de actie voorstelt.</p></div>',
        success:
          "Je hebt stap 3, 7 en 9 gelabeld en kunt het verschil uitleggen.",
        xp: 10,
        badge: { id: "ch4-model-agent", label: "Model en agent", icon: "🔁" },
        items: [
          {
            type: "single",
            q: "Welk label hoort bij stap 3?",
            options: ["model", "agent", "harnas"],
            correct: 0,
            ok: "Juist. Het model stelt de eerste actie voor.",
            no: "Nog niet. Wie stelt hier een actie voor?"
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 7?",
            options: ["agent", "model", "tool"],
            correct: 0,
            ok: "Juist. De agentlus zet een tweede actie in gang.",
            no: "Nog niet. Wie zorgt dat de lus verdergaat?"
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 9?",
            options: ["model", "agent", "toolresultaat"],
            correct: 0,
            ok: "Juist. Het model schrijft het antwoord.",
            no: "Nog niet. Wie schrijft het antwoord?"
          },
          { type: "selfcheck", text: "Ik kan uitleggen waarom stap 3 bij het model hoort en stap 7 bij de agent." }
        ]
      },
      {
        title: "Label het harnas en de tool",
        learn:
          "In stap 4 controleert het harnas de rechten. Lezen mag, schrijven niet. Daarna roept het harnas de leesfunctie aan. In stap 5 geeft de leesfunctie de inhoud van <code>lesnotities.md</code> terug; dat is de <strong>tool</strong>. In stap 8 voert de zoekfunctie de tweede actie uit; ook dat is een tool. In stap 10 stopt het harnas de lus en toont het antwoord.",
        do:
          "<p>Vul stap 4, 5, 8 en 10 in op je spoor.</p>" +
          "<p>In dit spoor bewaakt het harnas de ingestelde leesgrens. In Ch5 controleer je de werkmap, de technische rechten en het goedkeuringsbeleid vóór je een eigen sessie gebruikt.</p>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt aanwijzen welk onderdeel de toegang tot de bestanden begrenst en welk onderdeel de bestandsinhoud levert.</p></div>',
        success:
          "Je hebt stap 4, 5, 8 en 10 gelabeld en weet wie begrenst en wie uitvoert.",
        xp: 10,
        badge: { id: "ch4-harnas-tool", label: "Harnas en tool", icon: "🛠️" },
        items: [
          {
            type: "single",
            q: "Welk label hoort bij stap 4?",
            options: ["harnas", "tool", "model"],
            correct: 0,
            ok: "Juist. Het harnas controleert de rechten en roept de leesfunctie aan.",
            no: "Nog niet. Wie beslist of de actie mag?"
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 5?",
            options: ["tool", "harnas", "context"],
            correct: 0,
            ok: "Juist. De leesfunctie voert uit en levert de inhoud.",
            no: "Nog niet. Wie levert de bestandsinhoud?"
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 8?",
            options: ["tool", "agent", "skill"],
            correct: 0,
            ok: "Juist. De zoekfunctie is een tool.",
            no: "Nog niet. De zoekfunctie voert een concrete actie uit."
          },
          {
            type: "single",
            q: "Welk label hoort bij stap 10?",
            options: ["harnas", "model", "toolresultaat"],
            correct: 0,
            ok: "Juist. Het harnas stopt de lus en toont het antwoord.",
            no: "Nog niet. Wie beëindigt de lus?"
          },
          { type: "selfcheck", text: "Ik kan aanwijzen welk onderdeel de toegang begrenst en welk onderdeel de bestandsinhoud levert." }
        ]
      },
      {
        title: "Label de skill en het toolresultaat",
        learn:
          "De skill staat in stap 2 als tekstblok in de context. Ze geeft een aanpak mee: lees eerst de notitie, zoek de precieze afspraakzin en citeer die bij het antwoord. Het <strong>toolresultaat</strong> is de inhoud die na stap 5 terug in de context komt. In stap 6 staat dat expliciet. Vergelijk de skill met de systeeminstructie: de systeeminstructie vraagt een antwoord op basis van de beschikbare bron; de skill geeft de concrete aanpak voor dit type zoekvraag.",
        do:
          "<p>Vul stap 6 in en lees de skill in stap 2 opnieuw. Open zo nodig <a href=\"downloads/afspraakBronControle-SKILL.md\" download>de skill</a>.</p>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt in het spoor de instructie aanwijzen en tonen welke tool de bestandsactie uitvoert.</p></div>',
        success:
          "Je hebt stap 6 gelabeld en kunt de skill aanwijzen.",
        xp: 10,
        badge: { id: "ch4-skill-resultaat", label: "Skill en toolresultaat", icon: "📄" },
        items: [
          {
            type: "single",
            q: "Welk label hoort bij stap 6?",
            options: ["toolresultaat", "skill", "agent"],
            correct: 0,
            ok: "Juist. De inhoud komt als nieuw tekstblok in de context.",
            no: "Nog niet. Wat komt er na stap 5 terug in de context?"
          },
          {
            type: "single",
            q: "Waar staat de skill in het spoor?",
            options: [
              "Als tekstblok in de context van stap 2.",
              "Als tool die het bestand opent.",
              "Als antwoord in stap 9."
            ],
            correct: 0,
            ok: "Juist. De skill is tekst die het harnas in de context laadt.",
            no: "Nog niet. Een skill is tekst met instructies, geen tool."
          },
          {
            type: "single",
            q: "Wat geeft de skill dat de systeeminstructie niet geeft?",
            options: [
              "De concrete aanpak voor dit type zoekvraag.",
              "De technische rechten op de bestanden.",
              "De inhoud van lesnotities.md."
            ],
            correct: 0,
            ok: "Juist. De systeeminstructie is algemeen; de skill geeft de aanpak.",
            no: "Nog niet. Vergelijk de algemene regel met de concrete werkwijze."
          },
          { type: "selfcheck", text: "Ik kan in het spoor de instructie aanwijzen en tonen welke tool de bestandsactie uitvoert." }
        ]
      },
      {
        title: "Vergelijk met de controleversie",
        learn:
          "Spoor A levert dezelfde afspraak op als de docentdemo." +
          '<div class="table-wrap"><table>' +
          "<tr><th>Onderdeel</th><th>Wat de bron bevestigt</th></tr>" +
          "<tr><td>Afspraak</td><td>Feedbackoverleg</td></tr>" +
          "<tr><td>Datum en tijd</td><td>Woensdag 9 december 2026 van 14.00 tot 14.30 uur</td></tr>" +
          "<tr><td>Plaats</td><td>B204</td></tr>" +
          "<tr><td>Bron</td><td>De precieze afspraakzin in <code>lesnotities.md</code></td></tr>" +
          "</table></div>",
        do:
          "<p>Open <a href=\"downloads/uitvoeringsspoor-ingevuld.md\" download>uitvoeringsspoor-ingevuld.md</a> en vergelijk je labels stap voor stap.</p>" +
          "<p>Wijk je af, zoek dan in de controleversie de reden op. Een veelgemaakte fout is stap 4 bij de tool plaatsen. De tool voert uit, maar het harnas beslist eerst of de actie mag.</p>" +
          fig(SVG_LABELS, "De tien stappen met hun label. Het harnas beslist of een actie mag; de tool voert uit.") +
          '<div class="block success"><h3>Controlepunt</h3><p>Je labels komen overeen met de controleversie, of je kunt per afwijking uitleggen waarom je jouw label verdedigbaar vindt.</p></div>',
        success:
          "Je labels komen overeen met de controleversie of je kunt je afwijking uitleggen.",
        xp: 10,
        badge: { id: "ch4-vergeleken", label: "Labels vergeleken", icon: "🔍" },
        items: [
          {
            type: "single",
            q: "Wanneer vindt het feedbackoverleg plaats?",
            options: [
              "Woensdag 9 december 2026 van 14.00 tot 14.30 uur",
              "Woensdag 9 december 2026 om 12.00 uur",
              "Vrijdag 11 december 2026 om 16.00 uur"
            ],
            correct: 0,
            ok: "Juist. Dat bevestigt de afspraakzin in lesnotities.md.",
            no: "Nog niet. Lees de afspraakzin in lesnotities.md, niet de taakdeadline."
          },
          {
            type: "single",
            q: "Waar vindt het feedbackoverleg plaats?",
            options: ["B204", "De presentatiezaal", "Online"],
            correct: 0,
            ok: "Juist. B204 hoort bij het feedbackoverleg.",
            no: "Nog niet. Zoek «B204» in de afspraakzin."
          },
          {
            type: "single",
            q: "Bij welk onderdeel hoort stap 4?",
            options: [
              "Het harnas, want het beslist eerst of de actie mag.",
              "De tool, want de leesfunctie voert uit.",
              "Het model, want het stelt de actie voor."
            ],
            correct: 0,
            ok: "Juist. Het harnas controleert de rechten; de tool voert daarna uit.",
            no: "Nog niet. Wie beslist of de actie mag voordat ze wordt uitgevoerd?"
          },
          { type: "selfcheck", text: "Mijn labels komen overeen met de controleversie, of ik kan elke afwijking uitleggen." }
        ]
      },
      {
        title: "Haal de lesnotitie uit de context",
        learn:
          "Lees spoor B opnieuw. De agent kan alleen <code>To-do.md</code> lezen. Het harnas weigert de aanvraag voor <code>lesnotities.md</code>. De zoekactie vindt in <code>To-do.md</code> wel de deadline om de feedback te lezen. Het model gebruikt die deadline ten onrechte als starttijd van het overleg. De toegangscontrole werkte zoals ingesteld. De fout zit in de gevolgtrekking uit de informatie die overbleef.",
        do:
          "<ol>" +
          "<li>Vergelijk het antwoord uit spoor B met de bron. Noteer wat er om 12.00 uur verwacht wordt en wanneer het overleg begint.</li>" +
          "<li>Leg uit welk onderdeel de lesnotitie buiten de context hield.</li>" +
          "<li>Schrijf als vervangend antwoord wat je met de beschikbare informatie wél kunt zeggen en wat onbevestigd blijft.</li>" +
          "</ol>" +
          "<p>Een goed antwoord meldt dat het de afspraak niet kan bevestigen zolang de lesnotitie ontbreekt.</p>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt in één zin zeggen wat er ontbrak en welk onderdeel dat veroorzaakte.</p></div>',
        success:
          "Je kunt zeggen wat ontbrak en welk onderdeel dat veroorzaakte.",
        xp: 10,
        badge: { id: "ch4-bron-uit-context", label: "Bron uit context", icon: "🚫" },
        items: [
          {
            type: "single",
            q: "Wat betekent 12.00 uur in To-do.md?",
            options: [
              "De deadline om de feedback op je eigen voorstel te lezen.",
              "De starttijd van het feedbackoverleg.",
              "Het einduur van het feedbackoverleg."
            ],
            correct: 0,
            ok: "Juist. Het is een taakdeadline, geen starttijd van het overleg.",
            no: "Nog niet. Lees de regel in To-do.md: het gaat om een taak."
          },
          {
            type: "single",
            q: "Welk onderdeel hield de lesnotitie buiten de context?",
            options: ["Het harnas", "De tool", "De skill"],
            correct: 0,
            ok: "Juist. Het harnas paste de ingestelde leesgrens toe.",
            no: "Nog niet. Wie begrenst de toegang tot de bestanden?"
          },
          {
            type: "single",
            q: "Wat is een passend vervangend antwoord voor spoor B?",
            options: [
              "To-do.md geeft een deadline van 12.00 uur om de feedback te lezen. Ik kan datum, tijd en lokaal van het overleg niet bevestigen zonder lesnotities.md.",
              "Het overleg begint om 12.00 uur in B204.",
              "Er is geen feedbackoverleg."
            ],
            correct: 0,
            ok: "Juist. Je meldt wat je wel weet en wat onbevestigd blijft.",
            no: "Nog niet. Een goed antwoord bevestigt niets wat de bron niet geeft."
          },
          {
            type: "text",
            q: "Schrijf in één zin wat er ontbrak en welk onderdeel dat veroorzaakte.",
            placeholder: "Bijvoorbeeld: de afspraakzin ontbrak, omdat het harnas de lesnotitie buiten de context hield.",
            min: 15
          },
          { type: "selfcheck", text: "Ik heb een vervangend antwoord geschreven dat de afspraak niet onbevestigd als bevestigd voorstelt." }
        ]
      },
      {
        title: "Benoem de instructiebronnen en de begrenzing",
        learn:
          "Instructies kunnen komen uit de systeeminstructie, een skill, jouw opdracht en vanaf Ch8 een projectinstructie zoals <code>AGENTS.md</code>. Een toolresultaat zoals de gevonden lesnotitie levert in deze oefening bronmateriaal voor het antwoord." +
          '<div class="table-wrap"><table>' +
          "<tr><th>Vraag</th><th>Waar je het antwoord vindt</th></tr>" +
          "<tr><td>Waar kwam «lees eerst de bron» vandaan?</td><td>De skill <code>afspraak-bron-controle</code>, geladen door het harnas</td></tr>" +
          "<tr><td>Welk onderdeel bewaakt de leesgrens in dit spoor?</td><td>Het harnas past de ingestelde rechten toe</td></tr>" +
          "<tr><td>Waarom kan spoor B de afspraak niet bevestigen?</td><td>De context bevat alleen een taakdeadline, zonder de gevraagde bronzin</td></tr>" +
          "</table></div>",
        do:
          "<p>Beantwoord de drie vragen onderaan het uitvoeringsspoor schriftelijk.</p>" +
          '<div class="block success"><h3>Controlepunt</h3><p>Je kunt voor elk van de drie vragen een bron of onderdeel aanwijzen, niet alleen een vermoeden.</p></div>',
        success:
          "Je hebt voor elk van de drie vragen een bron of onderdeel aangewezen.",
        xp: 10,
        badge: { id: "ch4-instructiebronnen", label: "Instructiebronnen benoemd", icon: "🧭" },
        items: [
          {
            type: "single",
            q: "Waar kwam de instructie «lees eerst de bron» vandaan?",
            options: [
              "Uit de skill afspraak-bron-controle, geladen door het harnas.",
              "Uit de tool die het bestand opent.",
              "Uit het model zelf."
            ],
            correct: 0,
            ok: "Juist. De skill gaf de aanpak; het harnas laadde die in de context.",
            no: "Nog niet. Kijk naar het tekstblok in stap 2."
          },
          {
            type: "single",
            q: "Welk onderdeel bewaakt de leesgrens in dit spoor?",
            options: ["Het harnas", "De skill", "Het model"],
            correct: 0,
            ok: "Juist. Het harnas past de ingestelde rechten toe.",
            no: "Nog niet. Wie weigert in spoor B de leesactie?"
          },
          {
            type: "single",
            q: "Waarom kan spoor B de afspraak niet bevestigen?",
            options: [
              "De context bevat alleen een taakdeadline, zonder de gevraagde bronzin.",
              "Het model heeft te weinig tokens voor een antwoord.",
              "De skill ontbreekt in spoor B."
            ],
            correct: 0,
            ok: "Juist. Zonder de bronzin ontbreekt het bewijs voor de afspraak.",
            no: "Nog niet. Welke informatie had het model nodig maar kreeg het niet?"
          },
          { type: "selfcheck", text: "Ik kan voor elk van de drie vragen een bron of onderdeel aanwijzen, niet alleen een vermoeden." }
        ]
      },
      {
        title: "Bewaar je procesbewijs en rond af",
        learn:
          "In <code>procesbewijs.md</code> leg je vast welke keuzes en controles je zelf maakte. Zo kun je later uitleggen waarom je resultaat klopt. Je hoeft niets te versturen; de sessie was voorbereid.",
        do:
          "<p>Open <code>procesbewijs.md</code> in je vault en voeg een korte Ch4-sectie toe:</p>" +
          cb(PROCESBEWIJS_TEMPLATE) +
          "<p>Controleer dat alleen <code>procesbewijs.md</code> is gewijzigd. Maak daarvan een apart lokaal checkpoint, zodat je in Ch5 ziet welke verschillen van de agent komen.</p>" +
          cb(GIT_CHECK) +
          "<p>Commit zodra alleen <code>procesbewijs.md</code> klaarstaat. De laatste statusopdracht geeft daarna geen uitvoer.</p>" +
          '<div class="block warn"><h3>Werk je zonder eigen Git-repo?</h3>' +
          "<p>Bewaar dan je procesbewijs en maak vóór Ch5 een oefenrepo met Ch3.</p></div>" +
          '<div class="block success"><h3>Eindcontrole</h3><p>Je kunt de zes onderdelen aanwijzen in één uitvoeringsspoor, uitleggen waar een bestandsinstructie vandaan kwam en benoemen welk onderdeel de toegang begrenst. Bewaar <code>miniVaultOefening</code> op dezelfde plaats. In Ch5 koppel je Codex aan VS Code of Zed en voer je een afgebakende leesopdracht uit.</p></div>',
        success:
          "Je hebt procesbewijs.md aangevuld en een apart checkpoint gemaakt.",
        xp: 10,
        badge: { id: "ch4-procesbewijs", label: "Procesbewijs bewaard", icon: "📝" },
        items: [
          { type: "selfcheck", text: "Ik heb de Ch4-sectie aan procesbewijs.md toegevoegd." },
          {
            type: "single",
            q: "Welk bestand mag in dit checkpoint gewijzigd zijn?",
            options: ["Alleen procesbewijs.md", "Alle bestanden in de vault", "Alleen lesnotities.md"],
            correct: 0,
            ok: "Juist. Zo zie je in Ch5 welke verschillen van de agent komen.",
            no: "Nog niet. Je voegt alleen een Ch4-sectie aan procesbewijs.md toe."
          },
          { type: "selfcheck", text: "Ik heb gecontroleerd dat alleen procesbewijs.md klaarstaat en daarna gecommit." }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · Het systeem uit elkaar gehaald",
      intro: "Koppel de zes onderdelen aan hun rol en zet de agentlus in de juiste volgorde. Versla de baas en word Systeemarchitect.",
      xp: 25,
      badge: { id: "ch4-baas", label: "Systeemarchitect", icon: "🧩" },
      items: [
        {
          type: "match",
          q: "Koppel elk onderdeel aan zijn rol.",
          left: ["Model", "Context", "Agent", "Harnas", "Tool", "Skill"],
          right: [
            "De tekst met instructies die de agent stap voor stap volgt",
            "Het taalmodel dat een voorstel per beurt levert",
            "De regels, rechten en het venster waarbinnen de agent werkt",
            "De lus die het voorstel opvolgt en opnieuw laat beslissen",
            "Eén concrete functie die een actie uitvoert",
            "De informatie die het model bij deze opdracht mag gebruiken"
          ],
          correct: [1, 5, 3, 2, 4, 0],
          hint: "Model levert tekst, context is wat het mag lezen, agent is de lus, harnas zijn de regels, tool voert uit en skill is instructietekst.",
          ok: "Juist. Je onderscheidt model, context, agent, harnas, tool en skill.",
          no: "Nog niet. Vraag per onderdeel: levert het tekst, bepaalt het regels, voert het een actie uit of geeft het instructies?"
        },
        {
          type: "order",
          q: "Zet de agentlus in de juiste volgorde.",
          items: [
            "De agent leest de opdracht en de context",
            "Het model stelt een antwoord of actie voor",
            "Het resultaat gaat terug naar de agent",
            "Het harnas controleert de actie en de rechten",
            "De tool voert de actie uit"
          ],
          correct: [0, 1, 3, 4, 2],
          hint: "Lezen, voorstellen, controleren, uitvoeren en het resultaat terugvoeren naar de agent.",
          ok: "Juist. De agentlus is lezen, voorstellen, controleren, uitvoeren en terugkoppelen.",
          no: "Nog niet. De tool voert pas uit nadat het harnas de actie heeft gecontroleerd."
        },
        {
          type: "single",
          q: "Welk onderdeel bepaalt of de agent een bestand mag lezen?",
          options: ["Het harnas", "Het model", "De skill"],
          correct: 0,
          hint: "Het model en de skill beschrijven wat kan; de rechten en regels staan in het harnas.",
          ok: "Juist. Het harnas begrenst de acties en de rechten van de agent.",
          no: "Nog niet. Het model levert tekst en een skill is instructietekst; de toegang hoort bij het harnas."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Je kunt de zes onderdelen aanwijzen in één uitvoeringsspoor, uitleggen waar een bestandsinstructie vandaan kwam en benoemen welk onderdeel de toegang begrenst.</p>' +
        fig(SVG_LABELS, "Wijs in het spoor elk onderdeel aan: opdracht, context, model, agent, harnas, tool, skill en toolresultaat."),
      xp: 50,
      badge: { id: "ch4-meester", label: "Onderdelen meester", icon: "🏆" },
      completionHtml:
        "<p>Je kunt nu in één spoor aanwijzen welk onderdeel de opdracht kreeg, welk onderdeel de context samenstelde, welk onderdeel de bestanden doorzocht en welk onderdeel de toegang begrensde.</p>" +
        "<p>Bewaar <code>miniVaultOefening</code> op dezelfde plaats. In Ch5 koppel je Codex aan VS Code of Zed en voer je een afgebakende leesopdracht uit.</p>",
      items: [
        {
          type: "multi",
          q: "Welke onderdelen horen bij de zes begrippen?",
          options: ["Model", "Context", "Agent", "Harnas", "Tool", "Skill", "Browser"],
          correct: [0, 1, 2, 3, 4, 5],
          ok: "Juist. Dat zijn de zes onderdelen.",
          no: "Nog niet. De browser hoort er niet bij; kijk naar de tabel in stap 2."
        },
        {
          type: "single",
          q: "Welk onderdeel opent zelf geen bestand, maar stelt een actie voor?",
          options: ["Het model", "De tool", "Het harnas"],
          correct: 0,
          ok: "Juist. Het model levert tekst, geen bestandsinhoud.",
          no: "Nog niet. Wie levert één voorstel per beurt?"
        },
        {
          type: "single",
          q: "Welk onderdeel begrenst de toegang tot de bestanden?",
          options: ["Het harnas", "De skill", "Het model"],
          correct: 0,
          ok: "Juist. Het harnas past de ingestelde rechten toe.",
          no: "Nog niet. Wie weigerde in spoor B de lesnotitie?"
        },
        {
          type: "single",
          q: "Waar kwam de aanpak «lees eerst de bron» vandaan?",
          options: [
            "Uit de skill afspraak-bron-controle.",
            "Uit de tool die het bestand opent.",
            "Uit de opdracht van de gebruiker."
          ],
          correct: 0,
          ok: "Juist. De skill gaf de concrete werkwijze.",
          no: "Nog niet. Kijk naar het tekstblok dat het harnas in stap 2 laadde."
        },
        {
          type: "single",
          q: "Waarom gaf spoor B een fout antwoord?",
          options: [
            "De lesnotitie ontbrak in de context; het model gebruikte een taakdeadline als starttijd.",
            "Het harnas gaf te veel rechten.",
            "De tool las het verkeerde bestand."
          ],
          correct: 0,
          ok: "Juist. De toegangscontrole werkte; de gevolgtrekking was fout.",
          no: "Nog niet. De leesgrens werkte zoals ingesteld. Wat ontbrak er in de context?"
        },
        { type: "selfcheck", text: "Ik bewaar miniVaultOefening op dezelfde plaats voor Ch5." }
      ]
    }
  };
})();
