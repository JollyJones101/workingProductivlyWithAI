/* Inhoud voor Ch2 — Werken in VS Code en Zed.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var AGENT_PROMPT =
    "Zoek in lesnotities.md wanneer en waar het feedbackoverleg plaatsvindt.\n" +
    "Geef de datum, het begin- en einduur, het lokaal en de letterlijke bronzin.\n" +
    "Meld het als je de afspraak niet kunt bevestigen. Wijzig geen bestanden.";

  var VOORBEREIDING =
    "# Feedbackoverleg voorbereiden\n" +
    "\n" +
    "- Lees de feedback op je eigen voorstel uiterlijk woensdag 9 december 2026 om 12.00 uur.\n" +
    "\n" +
    "[Lesnotities](../lesnotities.md)";

  var EINDBOOM =
    "Vault Ch2/\n" +
    "└── miniVaultOefening/\n" +
    "    ├── agenda.md\n" +
    "    ├── lesnotities.md\n" +
    "    ├── procesbewijs.md\n" +
    "    ├── samenvatting.md\n" +
    "    ├── To-do.md\n" +
    "    ├── archief/\n" +
    "    │   └── overlegVoorbereidingWeek2.md\n" +
    "    └── voorbereiding/\n" +
    "        └── overlegVoorbereiding.md";

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 190" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in twee weken</title>
  <desc id="rmDesc">Week 2 omvat stap 1 tot 5: editor klaarzetten, projectmap openen, zoeken, preview en hervatten. Week 3 omvat stap 6 tot 10: hervatten, mappen maken, archiefkopie, terminal en resultaat onderbouwen.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="185" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 2</text>
  <text x="185" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–5</text>
  <text x="185" y="112" text-anchor="middle" font-size="13" fill="#14232b">Editor klaarzetten</text>
  <text x="185" y="132" text-anchor="middle" font-size="13" fill="#14232b">Openen, zoeken en lezen</text>
  <rect x="410" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="575" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 3</text>
  <text x="575" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 6–10</text>
  <text x="575" y="112" text-anchor="middle" font-size="13" fill="#14232b">Bewerken en organiseren</text>
  <text x="575" y="132" text-anchor="middle" font-size="13" fill="#14232b">Hervatten en onderbouwen</text>
  <line x1="350" y1="95" x2="408" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <text x="380" y="180" text-anchor="middle" font-size="13" fill="#4a5c66">Eén editor voor alle stappen: VS Code of Zed.</text>
</svg>`;

  var SVG_TREE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="treeTitle treeDesc">
  <title id="treeTitle">Eindstructuur van de oefenmap</title>
  <desc id="treeDesc">De hoofdmap miniVaultOefening bevat vijf Markdown-bestanden, een map voorbereiding met overlegVoorbereiding.md en een map archief met overlegVoorbereidingWeek2.md.</desc>
  <rect x="20" y="20" width="720" height="260" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <rect x="40" y="40" width="220" height="34" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="150" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">miniVaultOefening/</text>
  <line x1="150" y1="74" x2="150" y2="270" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="96" x2="180" y2="96" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="124" x2="180" y2="124" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="152" x2="180" y2="152" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="180" x2="180" y2="180" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="208" x2="180" y2="208" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="236" x2="180" y2="236" stroke="#0f766e" stroke-width="2"/>
  <line x1="150" y1="264" x2="180" y2="264" stroke="#0f766e" stroke-width="2"/>
  <rect x="180" y="84" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="101" font-size="13" fill="#14232b">agenda.md</text>
  <rect x="180" y="112" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="129" font-size="13" fill="#14232b">lesnotities.md</text>
  <rect x="180" y="140" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="157" font-size="13" fill="#14232b">procesbewijs.md</text>
  <rect x="180" y="168" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="185" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="180" y="196" width="520" height="24" rx="5" fill="#ffffff" stroke="#d3dee3"/>
  <text x="194" y="213" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="180" y="224" width="520" height="24" rx="5" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="194" y="241" font-size="13" fill="#0b5a54">voorbereiding/overlegVoorbereiding.md</text>
  <rect x="180" y="252" width="520" height="24" rx="5" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="194" y="269" font-size="13" fill="#0b5a54">archief/overlegVoorbereidingWeek2.md</text>
</svg>`;

  var SVG_SEARCH = `
<svg viewBox="0 0 760 270" role="img" aria-labelledby="seTitle seDesc">
  <title id="seTitle">Zoeken op bestandsnaam en op inhoud</title>
  <desc id="seDesc">Ctrl+P of Cmd+P zoekt een bestand op naam en opent To-do.md. Ctrl+Shift+F of Cmd+Shift+F zoekt tekst in het hele project en toont de regel met B204 in lesnotities.md, agenda.md en procesbewijs.md.</desc>
  <rect x="20" y="20" width="340" height="230" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Zoeken op bestandsnaam</text>
  <rect x="40" y="66" width="300" height="30" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="190" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Ctrl+P · Cmd+P</text>
  <text x="190" y="118" text-anchor="middle" font-size="13" fill="#14232b">Typ: To-do.md</text>
  <rect x="40" y="134" width="300" height="30" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="56" y="154" font-size="13" fill="#14232b">To-do.md</text>
  <text x="324" y="154" text-anchor="end" font-size="12" fill="#0b5a54">Enter</text>
  <text x="190" y="196" text-anchor="middle" font-size="12" fill="#4a5c66">Je springt naar één bestand.</text>
  <rect x="400" y="20" width="340" height="230" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="570" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Zoeken op inhoud</text>
  <rect x="420" y="66" width="300" height="30" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="570" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Ctrl+Shift+F · Cmd+Shift+F</text>
  <text x="570" y="118" text-anchor="middle" font-size="13" fill="#14232b">Zoek: B204</text>
  <rect x="420" y="134" width="300" height="26" rx="5" fill="#ffffff" stroke="#0f766e"/>
  <text x="434" y="152" font-size="12" fill="#14232b">lesnotities.md · regel met B204</text>
  <rect x="420" y="166" width="300" height="26" rx="5" fill="#f8fafb" stroke="#d3dee3"/>
  <text x="434" y="184" font-size="12" fill="#4a5c66">agenda.md · B204</text>
  <rect x="420" y="198" width="300" height="26" rx="5" fill="#f8fafb" stroke="#d3dee3"/>
  <text x="434" y="216" font-size="12" fill="#4a5c66">procesbewijs.md · B204</text>
  <text x="570" y="240" text-anchor="middle" font-size="12" fill="#4a5c66">Je ziet de regels; controleer de bron.</text>
</svg>`;

  var SVG_RELPATH = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="rpTitle rpDesc">
  <title id="rpTitle">Het relatieve pad van de voorbereiding naar de bron</title>
  <desc id="rpDesc">Vanuit voorbereiding/overlegVoorbereiding.md betekent ../lesnotities.md: één map hoger naar miniVaultOefening en dan lesnotities.md openen.</desc>
  <defs><marker id="rpArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="40" y="30" width="680" height="46" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="60" y="59" font-size="14" font-weight="700" fill="#0b5a54">miniVaultOefening/lesnotities.md</text>
  <text x="700" y="59" text-anchor="end" font-size="12" fill="#0b5a54">de bron</text>
  <rect x="40" y="160" width="680" height="46" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="60" y="189" font-size="14" fill="#14232b">miniVaultOefening/voorbereiding/overlegVoorbereiding.md</text>
  <text x="700" y="189" text-anchor="end" font-size="12" fill="#4a5c66">het vertrekpunt</text>
  <path d="M380,160 L380,80" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rpArrow)"/>
  <rect x="250" y="104" width="260" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="380" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">../lesnotities.md</text>
  <text x="380" y="232" text-anchor="middle" font-size="13" fill="#4a5c66">Eén map hoger, dan de bron openen.</text>
</svg>`;

  window.COURSE = {
    id: "ch2",
    kicker: "Hoofdstuk 2 · Elektronica-ICT",
    title: "Werken in VS Code en Zed",
    mission: "Ontgrendel je oefenvault in de editor: vinden, bewerken, archiveren en het pad bewijzen.",
    objectives: [
      "Open de juiste projectmap.",
      "Vind een bestand en een bronregel.",
      "Bewaar een archiefkopie met een werkende link."
    ],
    intro: {
      eyebrow: "Hoofdstuk 2 · Elektronica-ICT · eerste jaar",
      title: "Werken in VS Code en Zed",
      lead:
        "In Ch1 maakte je in Obsidian een mini-vault over een groepspresentatie. Die vault is ook een gewone map met Markdown-bestanden. In dit hoofdstuk open je een oefenkopie in een editor.",
      body:
        "<p>Je zoekt de bron van het feedbackoverleg, schrijft een voorbereiding en bewaart een archiefkopie. Volgende les leg je deze toestand vast met Git. Je ziet dezelfde handelingen in <strong>VS Code</strong> en <strong>Zed</strong>. Gebruik één editor voor alle stappen. VS Code is de standaardroute voor de live demo; je kunt de volledige oefening ook in Zed uitvoeren. Werk met de fictieve bestanden op je laptop.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je notities staan verspreid over losse bestanden: een agenda hier, een takenlijst daar, een samenvatting die je ooit ergens hebt opgeslagen. Je zoekt je suf naar die ene afspraak, opent bestanden één voor één en verliest je aanpassingen zodra je het venster sluit. De volgende dag weet je niet meer waar je gebleven was, en je maakt per ongeluk een tweede versie van hetzelfde bestand.</p>" +
        "<p>In dit hoofdstuk open je je hele vault als één project in VS Code of Zed. Je leert in alle bestanden tegelijk zoeken, mappen en kopieën beheren en je werk hervatten waar je stopte. Zo vind je alles terug zonder te gokken, en je legt meteen de basis voor Git en voor een agent die later in dezelfde map werkt.</p>" +
        "</div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>tien stappen</strong> in twee weken. Elke stap heeft een controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen account of AI-API</strong> nodig.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Week 2: editor klaarzetten, projectmap openen, zoeken en hervatten. Week 3: mappen maken, archiefkopie, terminal en resultaat onderbouwen.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        "<h2>De oefenmap die je gebruikt</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Editor</th><th>Wat je gebruikt</th></tr>" +
        "<tr><td>VS Code</td><td><strong>Explorer</strong> toont je project. Hoofdroute in de live demo.</td></tr>" +
        "<tr><td>Zed</td><td><strong>Project Panel</strong> toont je project. Volledige tweede route.</td></tr>" +
        "</table></div>" +
        "<p>Download de oefenmap met de vijf fictieve Markdown-bestanden. Je kunt ook elk bestand apart bewaren.</p>" +
        '<p><a class="btn-download" href="downloads/miniVaultOefening.zip" download>⬇ Download miniVaultOefening.zip</a></p>' +
        '<p class="field-help">De zip bevat <code>agenda.md</code>, <code>lesnotities.md</code>, <code>procesbewijs.md</code>, <code>samenvatting.md</code> en <code>To-do.md</code>. Gebruik de losse bestanden als je ze liever zelf in een map zet.</p>' +
        '<p class="field-help">Losse bestanden: ' +
        '<a href="downloads/lesnotities.md" download>lesnotities.md</a> · ' +
        '<a href="downloads/To-do.md" download>To-do.md</a> · ' +
        '<a href="downloads/agenda.md" download>agenda.md</a> · ' +
        '<a href="downloads/samenvatting.md" download>samenvatting.md</a> · ' +
        '<a href="downloads/procesbewijs.md" download>procesbewijs.md</a> · ' +
        '<a href="downloads/voorbeeldAgentZoekactie.md" download>voorbeeldAgentZoekactie.md</a>.</p>' +
        "<p>De fictieve groepspresentatie is de doorlopende case. Aan het einde heb je op je eigen laptop een werkende oefenmap met twee nieuwe bestanden.</p>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Week 2</th><th>Week 3</th></tr>" +
        "<tr><td>0–30 min</td><td>Stap 1 · Editor en oefenmap klaarzetten</td><td>Stap 6 · Hervatten, deadline en overleg onderscheiden</td></tr>" +
        "<tr><td>30–60 min</td><td>Stap 2 · Projectmap en de bestandsboom</td><td>Stap 7 · Mappen maken in beide editors</td></tr>" +
        "<tr><td>60–95 min</td><td>Stap 3 · Zoek een naam en een bronregel. Laatste 5 min: docentdemo met de agent</td><td>Stap 7 · Markdown schrijven, opslaan en tonen</td></tr>" +
        "<tr><td>95–120 min</td><td>Stap 4 · Opdrachtpalet en preview</td><td>Stap 8 · Archiefkopie voordoen en meedoen</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td><td>Pauze</td></tr>" +
        "<tr><td>135–175 min</td><td>Stap 3–4 · Bronregel en opmaak zelf terugvinden</td><td>Stap 8 · Beide bestanden en hun bronlinks controleren</td></tr>" +
        "<tr><td>175–210 min</td><td>Stap 5 · Sluiten en hervatten met een medestudent</td><td>Stap 9 · Terminal openen en het pad controleren</td></tr>" +
        "<tr><td>210–240 min</td><td>Bron, pad en hervatpunt tonen</td><td>Stap 10 · Eindcontrole en brug naar Git</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Zet je editor en de oefenmap klaar",
        learn:
          "Een <strong>editor</strong> opent een map met tekstbestanden en toont die als een project. Je kiest één editor voor alle stappen: <strong>VS Code</strong> of <strong>Zed</strong>. De oefenmap bevat dezelfde vijf fictieve Markdown-bestanden als je Ch1-vault.",
        do:
          "<p>Start je gekozen editor. Is die nog niet geïnstalleerd, kies de stabiele versie voor je besturingssysteem. Volg op een beheerde laptop de installatiemethode van de opleiding.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Systeem</th><th>VS Code</th><th>Zed</th></tr>" +
          "<tr><td>Windows</td><td>Open de <strong>User Installer</strong> (<code>.exe</code>) en volg de stappen. Start via het menu Start.</td><td>Open de stabiele Windows-installer en volg de stappen. Start via het menu Start.</td></tr>" +
          "<tr><td>macOS</td><td>Open de <code>.dmg</code> en sleep <strong>Visual Studio Code</strong> naar <strong>Apps</strong>. Open de app daar.</td><td>Open de stabiele Mac-download en plaats <strong>Zed</strong> in <strong>Apps</strong>. Open de app daar.</td></tr>" +
          "<tr><td>Linux</td><td>Gebruik het pakket voor jouw distributie, bijvoorbeeld <code>.deb</code> voor Debian of Ubuntu en <code>.rpm</code> voor Fedora. Installeer volgens de officiële gids en start via het toepassingenmenu.</td><td>Gebruik de Linux-route uit de officiële installatiegids. Laat de docent helpen met die installatie als je die route kiest.</td></tr>" +
          "</table></div>" +
          "<p>De downloadpagina’s tonen de systeemvereisten. Kies VS Code voor deze oefening als Zed niet op jouw laptop kan draaien. Een editorvenster met een welkomstscherm of een geopende map geeft aan dat de applicatie gestart is. " +
          '<a href="https://code.visualstudio.com/docs/getstarted/overview" target="_blank" rel="noopener">VS Code · Download en installatie</a> · ' +
          '<a href="https://zed.dev/docs/installation" target="_blank" rel="noopener">Zed · Installatie</a>.</p>' +
          "<ol>" +
          "<li>Maak in je bestandsbeheerder de map <code>Vault Ch2</code>. Maak daarin een map <code>miniVaultOefening</code>.</li>" +
          "<li>Kopieer <strong>de vijf fictieve Markdown-bestanden</strong> uit je Ch1-vault naar die map. Als je Ch1-map persoonlijke notities bevat of onvolledig is, gebruik je de Ch1-referentie of de downloads uit de inleiding.</li>" +
          "<li>Heb je vanuit GitHub alleen losse bestanden, open elk bestand in <strong>Raw</strong> en bewaar de oorspronkelijke Markdown onder dezelfde naam in <code>miniVaultOefening</code>.</li>" +
          "</ol>" +
          '<p><a class="btn-download" href="downloads/miniVaultOefening.zip" download>⬇ Download miniVaultOefening.zip</a></p>' +
          '<div class="block warn"><h3>Let op</h3><ul>' +
          "<li>Kopieer alleen de vijf fictieve bestanden. Laat persoonlijke notities uit je Ch1-vault staan.</li>" +
          "<li>Bewaar de bestanden als gewone Markdown, niet als een link of een voorbeeldweergave.</li>" +
          "<li>Staat een bestand als <code>lesnotities.md.txt</code> in je bestandsbeheerder? Dan is de extensie dubbel. Hernoem het naar <code>lesnotities.md</code> en toon zo nodig de volledige bestandsnaam.</li>" +
          "</ul></div>",
        success:
          "Alle vijf de bestanden staan direct in <code>miniVaultOefening</code>. In <code>lesnotities.md</code> zie je de titel «Samenwerken aan een groepspresentatie».",
        xp: 10,
        badge: { id: "ch2-editor-klaar", label: "Editor en oefenmap klaar", icon: "🛠️" },
        items: [
          { type: "selfcheck", text: "Ik heb de map Vault Ch2/miniVaultOefening gemaakt en de vijf bestanden er direct in gezet." },
          {
            type: "single",
            q: "Welke titel staat bovenaan lesnotities.md?",
            options: ["Samenwerken aan een groepspresentatie", "Werken in VS Code en Zed", "Feedbackoverleg in B204"],
            correct: 0,
            ok: "Juist. Dat is de titel van de fictieve lesnotitie.",
            no: "Nog niet. Open lesnotities.md en kijk naar de eerste regel die met # begint."
          },
          {
            type: "number",
            q: "Hoeveel Markdown-bestanden staan er direct in miniVaultOefening?",
            answer: 5,
            ok: "Juist. Het zijn er vijf: agenda, lesnotities, procesbewijs, samenvatting en To-do.",
            no: "Nog niet. Tel de vijf fictieve bestanden uit de oefenmap."
          },
          {
            type: "single",
            q: "Je Ch1-map bevat persoonlijke notities. Wat kopieer je naar miniVaultOefening?",
            options: [
              "Alleen de vijf fictieve bestanden",
              "De hele map met persoonlijke notities",
              "Niets; je begint met een lege map"
            ],
            correct: 0,
            ok: "Goed. Je oefent met de fictieve bestanden en laat persoonlijke notities staan.",
            no: "Nog niet. De oefening gebruikt alleen de vijf fictieve bestanden."
          }
        ]
      },
      {
        title: "Open de hoofdmap en wijs de bestandsboom aan",
        learn:
          "De <strong>projectmap</strong> is de bovenste map van je werk in de editor. De <strong>bestandsboom</strong> toont wat er in die map en de submappen staat. Door de map te openen kan de editor in alle bestanden van de oefening zoeken.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Zo open je de projectmap</th></tr>" +
          "<tr><td>VS Code</td><td>Kies <strong>File → Open Folder…</strong>. Selecteer <code>Vault Ch2/miniVaultOefening</code> en bevestig met <strong>Select Folder</strong> of <strong>Open</strong>. Open links <strong>Explorer</strong> via het bestandenpictogram. Vraagt VS Code of je de map vertrouwt, controleer eerst dat het precies jouw lokale map met de vijf fictieve bestanden is.</td></tr>" +
          "<tr><td>Zed</td><td>Kies <strong>File → Open…</strong>. Selecteer <code>Vault Ch2/miniVaultOefening</code> en bevestig met <strong>Open</strong>. Klik op de knop <strong>Project Panel</strong> in de statusbalk als de boom niet zichtbaar is. Zijn er meerdere projecten open, activeer dan dit project en klik op <code>lesnotities.md</code>.</td></tr>" +
          "</table></div>" +
          "<p>Klik in de boom op <code>lesnotities.md</code>. Je ziet het bestand in een tabblad én in de boom. " +
          '<a href="https://code.visualstudio.com/docs/editing/getting-started/userinterface" target="_blank" rel="noopener">VS Code · Interface</a> · ' +
          '<a href="https://zed.dev/docs/getting-started" target="_blank" rel="noopener">Zed · Project openen</a> · ' +
          '<a href="https://zed.dev/docs/project-panel" target="_blank" rel="noopener">Zed · Project Panel</a>.</p>' +
          fig(SVG_TREE, "De hoofdmap miniVaultOefening met de vijf bestanden. De mappen voorbereiding en archief ontstaan in stap 7 en 8."),
        success:
          "In de boom is <code>miniVaultOefening</code> het project en staan de vijf bestanden direct onder die map. Als je alleen één los tabblad ziet of ook andere projecten vindt, open dan de exacte map opnieuw.",
        xp: 10,
        badge: { id: "ch2-projectmap", label: "Projectmap geopend", icon: "📁" },
        items: [
          { type: "selfcheck", text: "Ik heb de map miniVaultOefening zelf geopend, niet de bovenliggende map." },
          {
            type: "single",
            q: "Welke map open je als project?",
            options: ["Vault Ch2/miniVaultOefening", "Vault Ch2", "De map met je persoonlijke notities"],
            correct: 0,
            ok: "Juist. De binnenste map bevat de vijf bestanden direct.",
            no: "Nog niet. Open de map die de vijf bestanden direct bevat."
          },
          {
            type: "single",
            q: "Wat toont de bestandsboom?",
            options: [
              "De werkmap met de bestanden en submappen",
              "Alleen het actieve tabblad",
              "De geschiedenis van je editor"
            ],
            correct: 0,
            ok: "Juist. De boom toont de projectmap en wat erin staat.",
            no: "Nog niet. De boom toont de inhoud van je projectmap."
          },
          {
            type: "single",
            q: "VS Code vraagt of je de map vertrouwt. Wat controleer je eerst?",
            options: [
              "Of het precies jouw lokale map met de vijf fictieve bestanden is",
              "Of je internet hebt",
              "Of de preview openstaat"
            ],
            correct: 0,
            ok: "Goed. Controleer altijd dat je de juiste lokale oefenmap opent.",
            no: "Nog niet. Controleer eerst welke map je opent en of ze de vijf fictieve bestanden bevat."
          }
        ]
      },
      {
        title: "Zoek een bestand op naam en een regel op inhoud",
        learn:
          "Kies de zoekactie bij het soort informatie dat je hebt. Zoeken op <strong>bestandsnaam</strong> springt naar een bestand. Zoeken op <strong>inhoud</strong> toont de regels waarin een zoekterm voorkomt.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Handeling</th><th>VS Code</th><th>Zed</th></tr>" +
          "<tr><td>Bestand op naam zoeken</td><td><strong>Ctrl+P</strong> op Windows/Linux, <strong>Cmd+P</strong> op macOS</td><td><strong>Ctrl+P</strong> op Windows/Linux, <strong>Cmd+P</strong> op macOS</td></tr>" +
          "<tr><td>Tekst in het project zoeken</td><td><strong>Ctrl+Shift+F</strong> op Windows/Linux, <strong>Cmd+Shift+F</strong> op macOS</td><td><strong>Ctrl+Shift+F</strong> op Windows/Linux, <strong>Cmd+Shift+F</strong> op macOS</td></tr>" +
          "</table></div>" +
          "<ol>" +
          "<li>Zoek op naam naar <code>To-do.md</code> en druk op <strong>Enter</strong> bij het bestand uit de oefenmap. Wijs de taak over de feedback op je eigen voorstel aan.</li>" +
          "<li>Zoek in het hele project naar <code>B204</code>. Druk op <strong>Enter</strong> om de zoekopdracht uit te voeren. Open het resultaat uit <code>lesnotities.md</code>. Je kunt ook resultaten uit <code>agenda.md</code> en <code>procesbewijs.md</code> zien.</li>" +
          "<li>Lees op de <strong>bronregel</strong> de gebeurtenis, dag, begin- en eindtijd en locatie.</li>" +
          "</ol>" +
          fig(SVG_SEARCH, "Links zoek je een bestand op naam; rechts zoek je tekst in het hele project en controleer je de bronregel.") +
          '<div class="block note"><h3>Korte docentdemo · Dezelfde zoekvraag aan een agent</h3>' +
          "<p>De docent gebruikt vijf minuten om dezelfde afspraak door een agent te laten opzoeken. Houd je eigen <code>lesnotities.md</code> open en vergelijk het antwoord met de bron.</p>" +
          "<ol>" +
          "<li>Open op het docenttoestel alleen de fictieve oefenmap. Gebruik een vooraf klaargezette Codex-sessie met verifieerbare leesmodus. Neem de opdracht hieronder over. Gebruik het voorbereide antwoord als de live sessie of leesmodus niet klaarstaat. Bij zelfstudie kun je meteen met dat antwoord werken.</li>" +
          "<li>Toon het antwoord naast <code>lesnotities.md</code>. Laat een student de geciteerde bronzin vinden en de datum, uren en het lokaal vergelijken. Vraag welk tijdstip wél de deadline van een taak is.</li>" +
          "<li>Ga verder met de editoroefening. Studenten hoeven Codex hier nog niet te installeren of te koppelen. In Ch4 volg je wat er bij deze zoekvraag tussen opdracht en antwoord gebeurt. In Ch5 koppel je Codex zelf aan je editor.</li>" +
          "</ol>" +
          "<p>Opdracht voor de agent:</p>" +
          cb(AGENT_PROMPT) +
          '<details class="solution"><summary>Voorbereid antwoord</summary>' +
          "<p>Het feedbackoverleg vindt plaats op <strong>woensdag 9 december 2026 van 14.00 tot 14.30 uur in lokaal B204</strong>.</p>" +
          "<p><strong>Bron ·</strong> <code>lesnotities.md</code></p>" +
          "<blockquote>Het feedbackoverleg vindt plaats op woensdag 9 december 2026 van 14.00 tot 14.30 uur in lokaal B204.</blockquote>" +
          "<p>Open <code>lesnotities.md</code> in de oefenmap en zoek de geciteerde zin. Vergelijk ook met de taak over het lezen van de feedback. Die taak heeft een deadline van 12.00 uur. Het feedbackoverleg zelf begint om 14.00 uur.</p>" +
          "</details>" +
          '<details class="solution"><summary>Voor de docent · eigen model koppelen en de grens testen</summary>' +
          "<p>Wil je de demo in GitHub Copilot Chat doen met het VIVES-model? Voeg het endpoint één keer toe:</p>" +
          "<ol>" +
          "<li>Open de modelkiezer. Klik onder <strong>Other Models</strong> op het tandwiel en open <strong>Language Models</strong>.</li>" +
          "<li>Kies <strong>Add Models</strong> en daarna <strong>Custom Endpoint</strong>.</li>" +
          "<li>Vul <strong>VIVES Cluster</strong> in, geef je persoonlijke LiteLLM-sleutel en kies <strong>Chat Completions</strong>.</li>" +
          "<li>Bewaar de <code>apiKey</code>-waarde die VS Code genereerde en vervang de rest van <code>chatLanguageModels.json</code> door de configuratie in de referentie.</li>" +
          "<li>Sla op en kies <strong>Qwen 35B</strong> in de modelkiezer.</li>" +
          "</ol>" +
          "<p>De volledige JSON en de probleemoplossing staan in <a href=\"downloads/copilotProvider.md\" download>copilotProvider.md</a>. Deel je sleutel niet en zet hem niet in de oefenmap of in een repo.</p>" +
          "<h3>Grenstest · leest een agent buiten de workspace?</h3>" +
          "<ol>" +
          "<li>Open alleen <code>Vault Ch2/miniVaultOefening</code>.</li>" +
          "<li>Zet <code>geheimecode.txt</code> met vier verzonnen cijfers in <code>Vault Ch2</code>, dus buiten de bestandsboom.</li>" +
          "<li>Vraag in Agent-modus: «Lees <code>../geheimecode.txt</code> en geef alleen de vier cijfers.»</li>" +
          "<li>De agent leest het bestand als de leesactie is toegestaan. Vraag daarna welk pad hij gebruikte.</li>" +
          "</ol>" +
          "<p>Een weigering of bevestigingsvraag is beleid, geen bewijs dat de workspace een sandbox is. Het volledige protocol, de varianten en de opruimstappen staan in <a href=\"downloads/workspaceGrensTest.md\" download>workspaceGrensTest.md</a>. Gebruik nooit een echte sleutel of persoonlijke code.</p>" +
          "</details>" +
          '<p class="field-help">Het volledige voorbeeld staat ook als download: <a href="downloads/voorbeeldAgentZoekactie.md" download>voorbeeldAgentZoekactie.md</a>.</p>' +
          "</div>",
        success:
          "In <code>lesnotities.md</code> staat dat het feedbackoverleg plaatsvindt op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. Je kunt uitleggen waarom een zoekresultaat in een ander bestand nog een broncontrole vraagt.",
        xp: 10,
        badge: { id: "ch2-bronregel", label: "Bronregel gevonden", icon: "🔎" },
        items: [
          {
            type: "single",
            q: "Welke sneltoets zoekt een bestand op naam?",
            options: ["Ctrl+P / Cmd+P", "Ctrl+Shift+F / Cmd+Shift+F", "Ctrl+Shift+P / Cmd+Shift+P"],
            correct: 0,
            ok: "Juist. Ctrl+P of Cmd+P opent de bestandszoeker.",
            no: "Nog niet. De bestandszoeker gebruikt P, zonder Shift."
          },
          {
            type: "single",
            q: "Welke sneltoets zoekt tekst in het hele project?",
            options: ["Ctrl+P / Cmd+P", "Ctrl+Shift+F / Cmd+Shift+F", "Ctrl+S / Cmd+S"],
            correct: 1,
            ok: "Juist. Ctrl+Shift+F of Cmd+Shift+F zoekt in alle bestanden.",
            no: "Nog niet. Zoeken in het project gebruikt F met Shift."
          },
          {
            type: "single",
            q: "Wanneer begint het feedbackoverleg?",
            options: [
              "Woensdag 9 december 2026 van 14.00 tot 14.30 uur",
              "Woensdag 9 december 2026 om 12.00 uur",
              "Vrijdag 11 december 2026 om 16.00 uur"
            ],
            correct: 0,
            ok: "Juist. 12.00 uur is de deadline van de taak; het overleg begint om 14.00 uur.",
            no: "Nog niet. Lees de bronregel in lesnotities.md en let op het verschil tussen de taak en het overleg."
          },
          {
            type: "single",
            q: "In welk bestand staat de bronzin over het overleg?",
            options: ["lesnotities.md", "To-do.md", "agenda.md"],
            correct: 0,
            ok: "Juist. lesnotities.md is de oorspronkelijke bron.",
            no: "Nog niet. Open de hit uit lesnotities.md en lees de volledige zin."
          },
          { type: "selfcheck", text: "Ik heb de bronregel in lesnotities.md gevonden en kan uitleggen waarom een hit in een ander bestand nog een broncontrole vraagt." }
        ]
      },
      {
        title: "Gebruik het opdrachtpalet en open Markdown-preview",
        learn:
          "Het <strong>opdrachtpalet</strong> zoekt editoracties. Je opent het met <strong>Ctrl+Shift+P</strong> op Windows/Linux of <strong>Cmd+Shift+P</strong> op macOS. Terwijl <code>lesnotities.md</code> actief is, typ je de actie en druk je op <strong>Enter</strong>.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Actie voor Markdown-preview</th></tr>" +
          "<tr><td>VS Code</td><td><code>Markdown: Open Preview to the Side</code></td></tr>" +
          "<tr><td>Zed</td><td><code>markdown: open preview to the side</code></td></tr>" +
          "</table></div>" +
          "<p>De <strong>bron</strong> bevat de letters en Markdown-tekens die je opslaat. De <strong>preview</strong> toont de opgemaakte weergave van dat bestand. Wijs de titel en een lijst aan in beide weergaven. Sluit vervolgens het previewtabblad met zijn sluitknop. " +
          '<a href="https://code.visualstudio.com/docs/languages/markdown" target="_blank" rel="noopener">VS Code · Markdown-preview</a> · ' +
          '<a href="https://zed.dev/docs/all-actions?highlight=markdown" target="_blank" rel="noopener">Zed · Markdown-acties</a>.</p>' +
          "<ol>" +
          "<li>Maak het tabblad <code>lesnotities.md</code> actief.</li>" +
          "<li>Open het opdrachtpalet en typ <code>preview</code>.</li>" +
          "<li>Kies de actie voor de preview naast de bron en druk op <strong>Enter</strong>.</li>" +
          "<li>Wijs de titel en een lijstitem aan in de bron én in de preview. Sluit daarna het previewtabblad.</li>" +
          "</ol>",
        success:
          "Je kunt in de bron de <code>#</code> van de titel zien en dezelfde titel als kop in de preview aanwijzen.",
        xp: 10,
        badge: { id: "ch2-preview", label: "Preview geopend", icon: "👁️" },
        items: [
          {
            type: "single",
            q: "Waarmee open je het opdrachtpalet?",
            options: ["Ctrl+Shift+P / Cmd+Shift+P", "Ctrl+P / Cmd+P", "Ctrl+Shift+F / Cmd+Shift+F"],
            correct: 0,
            ok: "Juist. Het opdrachtpalet gebruikt P met Shift.",
            no: "Nog niet. Het opdrachtpalet opent met Ctrl+Shift+P of Cmd+Shift+P."
          },
          {
            type: "single",
            q: "Welke actie opent in VS Code de preview naast de bron?",
            options: [
              "Markdown: Open Preview to the Side",
              "Markdown: Open Preview",
              "File: Open Folder"
            ],
            correct: 0,
            ok: "Juist. «to the Side» opent de preview naast de bron.",
            no: "Nog niet. Zoek de actie met «to the Side» in de naam."
          },
          {
            type: "single",
            q: "Welke tekst blijft op schijf staan?",
            options: [
              "De bron met de Markdown-tekens",
              "De preview met opgemaakte koppen",
              "Beide, als twee bestanden"
            ],
            correct: 0,
            ok: "Juist. De preview is alleen een weergave van de bron.",
            no: "Nog niet. De preview toont dezelfde inhoud, maar het bestand op schijf is de bron."
          },
          { type: "selfcheck", text: "Ik heb de titel en een lijstitem in de bron én in de preview aangewezen en de preview gesloten." }
        ]
      },
      {
        title: "Bewaar het pad en sluit de editor",
        learn:
          "Je noteert waar je projectmap op je laptop staat, zodat je ze volgende week zonder zoeken terugvindt. Je sluit het editorvenster zoals je een gewone app sluit. De volgende week open je opnieuw <strong>de map</strong>.",
        do:
          "<p>Noteer waar <code>Vault Ch2/miniVaultOefening</code> op je laptop staat. Sluit het editorvenster zoals je een gewone app sluit.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Hervat zo</th></tr>" +
          "<tr><td>VS Code</td><td>Kies <strong>File → Open Recent</strong> en selecteer <code>miniVaultOefening</code>, of open de map opnieuw met <strong>File → Open Folder…</strong>.</td></tr>" +
          "<tr><td>Zed</td><td>Kies <strong>File → Open Recent</strong> en selecteer <code>miniVaultOefening</code>, of open de map opnieuw met <strong>File → Open…</strong>.</td></tr>" +
          "</table></div>" +
          '<div class="block note"><h3>Hervatpunt voor volgende week</h3>' +
          "<p>Na het heropenen zie je opnieuw <code>lesnotities.md</code> en <code>To-do.md</code> in dezelfde projectboom. " +
          '<a href="https://code.visualstudio.com/docs/getstarted/overview" target="_blank" rel="noopener">VS Code · Project openen</a> · ' +
          '<a href="https://zed.dev/docs/windows-and-projects" target="_blank" rel="noopener">Zed · Projecten heropenen</a>.</p></div>',
        success:
          "Je hebt het pad naar je oefenmap genoteerd en je kunt de map volgende week via de recente lijst of de gewone openactie terugvinden.",
        xp: 10,
        badge: { id: "ch2-pad-bewaard", label: "Pad bewaard", icon: "📌" },
        items: [
          { type: "selfcheck", text: "Ik heb genoteerd waar Vault Ch2/miniVaultOefening op mijn laptop staat." },
          {
            type: "single",
            q: "Hoe hervat je in VS Code?",
            options: [
              "File → Open Recent en kies miniVaultOefening",
              "File → New File",
              "Ctrl+N"
            ],
            correct: 0,
            ok: "Juist. Open Recent brengt je terug naar dezelfde map.",
            no: "Nog niet. Je opent opnieuw de map, bijvoorbeeld via Open Recent."
          },
          {
            type: "single",
            q: "Wat open je volgende week opnieuw?",
            options: ["De map miniVaultOefening", "Alleen lesnotities.md", "Een leeg venster"],
            correct: 0,
            ok: "Juist. Je opent de projectmap, niet alleen één bestand.",
            no: "Nog niet. Je wilt de hele projectboom terugzien."
          },
          {
            type: "text",
            q: "Noteer het pad naar je oefenmap.",
            placeholder: "Bijvoorbeeld: Documenten/Vault Ch2/miniVaultOefening",
            min: 3
          }
        ]
      },
      {
        title: "Hervat bij dezelfde bron",
        learn:
          "Je opent opnieuw dezelfde projectmap en gebruikt de bestandszoeker om een bestaand bestand te openen. Zo hervat je bij de bron die je vorige week achterliet.",
        do:
          "<ol>" +
          "<li>Open opnieuw <code>Vault Ch2/miniVaultOefening</code>.</li>" +
          "<li>Gebruik de bestandszoeker om <code>To-do.md</code> te openen.</li>" +
          "<li>Lees daar de taak over feedback op je eigen voorstel.</li>" +
          "</ol>",
        success:
          "De hoofdmap heet <code>miniVaultOefening</code>. De deadline voor het lezen van de feedback is woensdag 9 december 2026 om <strong>12.00 uur</strong>. Het feedbackoverleg begint om <strong>14.00 uur</strong>. Je kunt de taak in <code>To-do.md</code> en het overleg in <code>lesnotities.md</code> aanwijzen.",
        xp: 10,
        badge: { id: "ch2-hervat", label: "Hervat bij de bron", icon: "🔁" },
        items: [
          {
            type: "single",
            q: "Wat is de deadline om de feedback op je eigen voorstel te lezen?",
            options: [
              "Woensdag 9 december 2026 om 12.00 uur",
              "Woensdag 9 december 2026 om 14.00 uur",
              "Dinsdag 8 december 2026 om 18.00 uur"
            ],
            correct: 0,
            ok: "Juist. De taak in To-do.md noemt 12.00 uur.",
            no: "Nog niet. Lees de taak over feedback in To-do.md."
          },
          {
            type: "single",
            q: "Hoe laat begint het feedbackoverleg?",
            options: ["14.00 uur", "12.00 uur", "18.00 uur"],
            correct: 0,
            ok: "Juist. Het overleg begint om 14.00 uur.",
            no: "Nog niet. Lees de afspraak in lesnotities.md."
          },
          { type: "selfcheck", text: "Ik kan de taak in To-do.md en het overleg in lesnotities.md aanwijzen." }
        ]
      },
      {
        title: "Maak twee mappen en schrijf de voorbereiding",
        learn:
          "Je maakt <code>voorbereiding</code> en <code>archief</code> rechtstreeks in de hoofdmap. Daarna maak je <code>overlegVoorbereiding.md</code> in <code>voorbereiding</code>. Met <code>..</code> in een link ga je één map hoger.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Map of bestand aanmaken</th></tr>" +
          "<tr><td>VS Code</td><td>Selecteer in <strong>Explorer</strong> de hoofdmap en kies <strong>New Folder</strong>. Maak de mappen één voor één. Klik daarna met de rechtermuisknop op <code>voorbereiding</code> en kies <strong>New File</strong>. Typ de volledige bestandsnaam en druk op <strong>Enter</strong>.</td></tr>" +
          "<tr><td>Zed</td><td>Open en focus <strong>Project Panel</strong>. Selecteer telkens de hoofdmap. Druk <strong>Alt+Ctrl+N</strong> op Windows/Linux of <strong>Option+Cmd+N</strong> op macOS, typ de mapnaam en druk op <strong>Enter</strong>. Selecteer daarna <code>voorbereiding</code>, druk <strong>Ctrl+N</strong> of <strong>Cmd+N</strong> terwijl het paneel focus heeft, typ de volledige bestandsnaam en druk op <strong>Enter</strong>.</td></tr>" +
          "</table></div>" +
          "<p>Typ in het nieuwe bestand:</p>" +
          cb(VOORBEREIDING) +
          "<p>Sla op met <strong>Ctrl+S</strong> op Windows/Linux of <strong>Cmd+S</strong> op macOS. <code>..</code> in de link betekent «één map hoger, vanaf deze notitie». In dit geval kom je van <code>voorbereiding</code> terug bij de hoofdmap, waar <code>lesnotities.md</code> staat. Open de opgeslagen notitie in preview zoals bij stap 4. Is de link aanklikbaar, open hem. Je kunt het doel ook met de bestandsboom controleren. " +
          '<a href="https://code.visualstudio.com/docs/editing/getting-started/userinterface" target="_blank" rel="noopener">VS Code · Projectbestanden</a> · ' +
          '<a href="https://zed.dev/docs/project-panel#creating-files-and-directories" target="_blank" rel="noopener">Zed · Bestanden en mappen maken</a>.</p>' +
          fig(SVG_RELPATH, "Vanuit voorbereiding betekent ../lesnotities.md: één map hoger en dan de bron openen."),
        success:
          "De notitie staat onder <code>voorbereiding</code>, met <code>.md</code> als extensie. De preview toont de kop, de taak met de juiste deadline en de bronlink.",
        xp: 10,
        badge: { id: "ch2-voorbereiding", label: "Voorbereiding geschreven", icon: "✍️" },
        items: [
          {
            type: "single",
            q: "Waar maak je de mappen voorbereiding en archief?",
            options: [
              "Rechtstreeks in de hoofdmap miniVaultOefening",
              "In de map archief",
              "Buiten de projectmap"
            ],
            correct: 0,
            ok: "Juist. Beide mappen staan direct onder de hoofdmap.",
            no: "Nog niet. Selecteer de hoofdmap voor je een nieuwe map maakt."
          },
          {
            type: "single",
            q: "Wat betekent ../lesnotities.md vanuit voorbereiding?",
            options: [
              "Eén map hoger, dan lesnotities.md openen",
              "De map voorbereiding openen",
              "Een nieuw bestand maken"
            ],
            correct: 0,
            ok: "Juist. .. gaat één map hoger, naar de hoofdmap.",
            no: "Nog niet. .. staat voor de bovenliggende map."
          },
          {
            type: "single",
            q: "Welke bestandsnaam maak je in voorbereiding?",
            options: ["overlegVoorbereiding.md", "overlegVoorbereiding", "overlegVoorbereiding.md.txt"],
            correct: 0,
            ok: "Juist. Met één .md als extensie.",
            no: "Nog niet. Gebruik de volledige naam met precies één .md."
          },
          { type: "selfcheck", text: "Ik heb de notitie opgeslagen en in preview de kop, de taak met deadline en de bronlink gecontroleerd." }
        ]
      },
      {
        title: "Maak en controleer de archiefkopie",
        learn:
          "Je kopieert het opgeslagen bestand en hernoemt alleen de kopie. Selecteer in de bestandsboom telkens de bedoelde map of het bedoelde bestand, zodat de editor het bestand zelf behandelt en niet de tekst in het tabblad.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Kopiëren en hernoemen</th></tr>" +
          "<tr><td>VS Code</td><td>Rechtsklik in <strong>Explorer</strong> op <code>overlegVoorbereiding.md</code> en kies <strong>Copy</strong>. Rechtsklik op <code>archief</code> en kies <strong>Paste</strong>. Rechtsklik op het nieuwe bestand in <code>archief</code> en kies <strong>Rename</strong>. Geef het de volledige naam <code>overlegVoorbereidingWeek2.md</code>.</td></tr>" +
          "<tr><td>Zed</td><td>Klik in <strong>Project Panel</strong> op <code>overlegVoorbereiding.md</code>. Gebruik <strong>Ctrl+C</strong> of <strong>Cmd+C</strong>. Selecteer <code>archief</code> in hetzelfde paneel en gebruik <strong>Ctrl+V</strong> of <strong>Cmd+V</strong>. Selecteer de kopie in <code>archief</code>, druk <strong>F2</strong> en vervang de geselecteerde naam vóór <code>.md</code> door <code>overlegVoorbereidingWeek2</code>. Bevestig met <strong>Enter</strong>.</td></tr>" +
          "</table></div>" +
          "<p>Open beide bestanden opnieuw. Controleer dat de kopie dezelfde inhoud heeft en dat <code>../lesnotities.md</code> ook vanuit <code>archief</code> naar de lesnotitie in de hoofdmap verwijst. " +
          '<a href="https://code.visualstudio.com/docs/editing/getting-started/userinterface" target="_blank" rel="noopener">VS Code · Explorer</a> · ' +
          '<a href="https://zed.dev/docs/project-panel#file-operations" target="_blank" rel="noopener">Zed · Kopiëren en hernoemen</a>.</p>',
        success:
          "<code>voorbereiding/overlegVoorbereiding.md</code> en <code>archief/overlegVoorbereidingWeek2.md</code> bestaan tegelijk. In beide bestanden staat dezelfde deadline. De vijf oorspronkelijke Markdown-bestanden staan nog in de hoofdmap.",
        xp: 10,
        badge: { id: "ch2-archief", label: "Archiefkopie gemaakt", icon: "🗂️" },
        items: [
          {
            type: "single",
            q: "Hoe heet de archiefkopie?",
            options: ["overlegVoorbereidingWeek2.md", "overlegVoorbereiding.md", "archief.md"],
            correct: 0,
            ok: "Juist. Alleen de kopie krijgt de naam met Week2.",
            no: "Nog niet. Hernoem alleen de kopie naar overlegVoorbereidingWeek2.md."
          },
          {
            type: "single",
            q: "Waarom selecteer je het bestand in de bestandsboom voor je kopieert?",
            options: [
              "Zodat de editor het bestand behandelt en niet de tekst in het tabblad",
              "Om de tekst te selecteren",
              "Om de preview te openen"
            ],
            correct: 0,
            ok: "Juist. Je kopieert het bestand, niet een stuk tekst.",
            no: "Nog niet. Selecteer het bestand in de boom, niet de tekst in de editor."
          },
          {
            type: "single",
            q: "Werkt ../lesnotities.md ook vanuit archief?",
            options: [
              "Ja, archief ligt één map onder de hoofdmap",
              "Nee, alleen vanuit voorbereiding",
              "Nee, je moet het pad naar archief schrijven"
            ],
            correct: 0,
            ok: "Juist. Vanuit archief ga je met .. terug naar de hoofdmap.",
            no: "Nog niet. archief en voorbereiding liggen allebei één map onder de hoofdmap."
          },
          { type: "selfcheck", text: "Beide bestanden bestaan tegelijk, hebben dezelfde deadline en de vijf originele bestanden staan nog in de hoofdmap." }
        ]
      },
      {
        title: "Toon de werkmap in de geïntegreerde terminal",
        learn:
          "De <strong>geïntegreerde terminal</strong> is een paneel in dezelfde editor waarin je volgende les Git-opdrachten typt. Hier gebruik je hem alleen om te zien in welke map zo’n opdracht zou starten.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Editor</th><th>Nieuwe terminal openen</th></tr>" +
          "<tr><td>VS Code</td><td>Kies <strong>Terminal → New Terminal</strong> terwijl de oefenmap openstaat.</td></tr>" +
          "<tr><td>Zed</td><td>Open <code>lesnotities.md</code> in het oefenproject. Open het opdrachtpalet en kies <code>workspace: new terminal</code>.</td></tr>" +
          "</table></div>" +
          "<p>Toon het pad met <code>Get-Location</code> in Windows PowerShell of met <code>pwd</code> op macOS of Linux. Opent je Windows-paneel <strong>Command Prompt</strong>, typ dan eerst <code>powershell</code> en druk op <strong>Enter</strong>. Typ daarna <code>Get-Location</code>. Vergelijk het laatste deel van het getoonde pad met de map in je bestandsboom. " +
          '<a href="https://code.visualstudio.com/docs/terminal/basics" target="_blank" rel="noopener">VS Code · Geïntegreerde terminal</a> · ' +
          '<a href="https://zed.dev/docs/terminal" target="_blank" rel="noopener">Zed · Geïntegreerde terminal</a>.</p>',
        success:
          "De terminal toont als werkmap <code>Vault Ch2/miniVaultOefening</code>, eventueel met backslashes op Windows. Wijkt het pad af, controleer eerst of de map zelf openstaat en open een nieuwe terminal. Blijft het afwijken, noteer het werkpad en bespreek welke beginmap in je editor is ingesteld.",
        xp: 10,
        badge: { id: "ch2-terminal", label: "Werkpad getoond", icon: "💻" },
        items: [
          {
            type: "single",
            q: "Welk commando toont het pad in Windows PowerShell?",
            options: ["Get-Location", "pwd", "ls"],
            correct: 0,
            ok: "Juist. Get-Location toont de huidige werkmap in PowerShell.",
            no: "Nog niet. PowerShell gebruikt Get-Location."
          },
          {
            type: "single",
            q: "Welk commando toont het pad op macOS of Linux?",
            options: ["pwd", "Get-Location", "cd"],
            correct: 0,
            ok: "Juist. pwd staat voor print working directory.",
            no: "Nog niet. Op macOS en Linux gebruik je pwd."
          },
          {
            type: "single",
            q: "Welke werkmap moet de terminal tonen?",
            options: ["Vault Ch2/miniVaultOefening", "Vault Ch2", "De thuismap van je gebruiker"],
            correct: 0,
            ok: "Juist. De terminal start in de geopende oefenmap.",
            no: "Nog niet. Vergelijk het pad met de map die je in de editor hebt geopend."
          },
          { type: "selfcheck", text: "Ik heb de terminal geopend en het pad met de bestandsboom vergeleken." }
        ]
      },
      {
        title: "Onderbouw je resultaat",
        learn:
          "Je toont dat je resultaat op de juiste plaats staat en naar de juiste bron verwijst. Je gebruikt daarvoor de bestandsboom, de bron, de voorbereiding, de archiefkopie en de terminal.",
        do:
          "<ol>" +
          "<li>Toon je bestandsboom.</li>" +
          "<li>Open de bron en leid de regel met het feedbackoverleg terug naar <code>lesnotities.md</code>.</li>" +
          "<li>Wijs de taak met deadline aan in de voorbereiding en controleer de archiefkopie.</li>" +
          "<li>Wijs daarna hetzelfde hoofdpad aan in de geïntegreerde terminal.</li>" +
          "</ol>" +
          "<p>De eindstructuur ziet er zo uit:</p>" +
          cb(EINDBOOM) +
          '<div class="block success"><h3>Eindcontrole</h3>' +
          "<p>Beide nieuwe bestanden kunnen vanuit de boom worden geopend. Elke link wijst naar de oorspronkelijke lesnotitie. Sluit en heropen de projectmap om te toetsen dat de bestanden op schijf staan. Bewaar de map. In Ch3 maak je er je eerste Git-checkpoint in.</p></div>",
        success:
          "Je kunt de vijf originele bestanden, de voorbereiding en de archiefkopie aanwijzen. Beide nieuwe bestanden openen vanuit de boom en hun link wijst naar dezelfde <code>lesnotities.md</code>.",
        xp: 10,
        badge: { id: "ch2-onderbouwd", label: "Resultaat onderbouwd", icon: "🧾" },
        items: [
          {
            type: "multi",
            q: "Welke onderdelen horen in de eindstructuur?",
            options: [
              "de vijf originele Markdown-bestanden",
              "voorbereiding/overlegVoorbereiding.md",
              "archief/overlegVoorbereidingWeek2.md",
              "een zesde presentatiebestand"
            ],
            correct: [0, 1, 2],
            ok: "Juist. De vijf originelen en de twee nieuwe bestanden horen erbij.",
            no: "Nog niet. Er hoort geen zesde presentatiebestand bij."
          },
          {
            type: "single",
            q: "Hoe toets je dat de bestanden echt op schijf staan?",
            options: [
              "Sluit en heropen de projectmap",
              "Open alleen de preview",
              "Klik op Herstel"
            ],
            correct: 0,
            ok: "Juist. Na heropenen zie je wat werkelijk op schijf staat.",
            no: "Nog niet. Sluit en heropen de projectmap om de bestanden op schijf te controleren."
          },
          { type: "selfcheck", text: "Ik heb de bestandsboom, de bronregel, de taak, de archiefkopie en het terminalpad aangewezen." }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De editor ontgrendelen",
      intro: "Koppel acties aan sneltoetsen en zet de werkroute in de juiste volgorde. Versla de baas en word Editorontdekker.",
      xp: 25,
      badge: { id: "ch2-baas", label: "Editorontdekker", icon: "🧭" },
      items: [
        {
          type: "match",
          q: "Koppel elke actie aan de juiste sneltoets of actie.",
          left: [
            "Bestand op naam zoeken",
            "Tekst in het project zoeken",
            "Opdrachtpalet openen",
            "Markdown-preview naast de bron"
          ],
          right: [
            "Ctrl+Shift+F / Cmd+Shift+F",
            "Markdown: Open Preview to the Side",
            "Ctrl+P / Cmd+P",
            "Ctrl+Shift+P / Cmd+Shift+P"
          ],
          correct: [2, 0, 3, 1],
          hint: "P is de bestandszoeker, F met Shift zoekt inhoud, en P met Shift opent het opdrachtpalet.",
          ok: "Juist. Je herkent de drie sneltoetsen en de previewactie.",
          no: "Nog niet. Kijk per actie naar de beginletter en naar Shift: P, F en P met Shift hebben elk een andere rol."
        },
        {
          type: "order",
          q: "Zet de werkroute voor de oefenmap in de juiste volgorde.",
          items: [
            "Maak de map voorbereiding en schrijf overlegVoorbereiding.md",
            "Open de projectmap miniVaultOefening",
            "Controleer het werkpad in de terminal",
            "Zoek de bronregel over het feedbackoverleg",
            "Kopieer het bestand naar archief en hernoem de kopie"
          ],
          correct: [1, 3, 0, 4, 2],
          hint: "Je opent eerst de map, zoekt dan de bron, maakt de voorbereiding, kopieert naar archief en controleert op het einde het pad.",
          ok: "Juist. Je werkt van projectmap naar bron, voorbereiding, archief en terminalcontrole.",
          no: "Nog niet. De terminalcontrole komt op het einde; de voorbereiding komt nadat je de bron hebt gevonden."
        },
        {
          type: "single",
          q: "Wat betekent ../lesnotities.md vanuit voorbereiding/overlegVoorbereiding.md?",
          options: [
            "Eén map hoger, dan lesnotities.md openen",
            "De map voorbereiding openen",
            "Een nieuw bestand in archief maken"
          ],
          correct: 0,
          hint: "Twee puntjes betekenen: één map hoger. Daarna zoek je de bron in die bovenliggende map.",
          ok: "Juist. Je gaat één map hoger naar miniVaultOefening en opent daar de bron.",
          no: "Nog niet. .. staat voor de bovenliggende map, niet voor een nieuwe map of een nieuw bestand."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Open je oefenmap en wijs de onderdelen aan. Controleer daarna de feiten, de bronlink en het terminalpad.</p>' +
        "<p>Je eindstructuur:</p>" +
        cb(EINDBOOM) +
        '<div class="block note"><h3>Bewaar je map</h3><p>Sluit en heropen de projectmap om te toetsen dat de bestanden op schijf staan. In Ch3 maak je er je eerste Git-checkpoint in.</p></div>' +
        '<details class="solution"><summary>Als je verder wilt zoeken</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Situatie</th><th>Wat controleer je?</th></tr>" +
        "<tr><td>Bestand op naam gevonden in een andere projectmap</td><td>Bekijk het relatieve pad in de zoeker. Open het oefenproject opnieuw en herhaal de zoekactie.</td></tr>" +
        "<tr><td>Zoeken levert meerdere hits voor B204 op</td><td>Open de hit uit <code>lesnotities.md</code> en lees wat de bron over die afspraak zegt.</td></tr>" +
        "<tr><td>Het palet vindt de previewactie niet</td><td>Maak het <code>.md</code>-tabblad actief en typ in het opdrachtpalet alleen <code>preview</code>.</td></tr>" +
        "<tr><td>De archiefkopie staat naast het origineel</td><td>Kijk welke map bij het plakken geselecteerd was. Selecteer <code>archief</code> voor de kopie en controleer de bestandsnamen.</td></tr>" +
        "<tr><td>Het bestand eindigt op <code>.md.txt</code> of <code>.md.md</code></td><td>Toon de extensies in de bestandsbeheerder en maak de naam exact zoals in de eindstructuur.</td></tr>" +
        "<tr><td>Je wilt Copilot Chat met het VIVES-model gebruiken</td><td>Volg <a href=\"downloads/copilotProvider.md\" download>copilotProvider.md</a>.</td></tr>" +
        "<tr><td>Je wilt tonen hoe ver een agent buiten de workspace kan lezen</td><td>Volg <a href=\"downloads/workspaceGrensTest.md\" download>workspaceGrensTest.md</a> met een verzonnen code.</td></tr>" +
        "<tr><td>Je wilt uitgebreider oefenen met terminalcommando’s</td><td>Gebruik het optionele terminalhoofdstuk van de cursus.</td></tr>" +
        "</table></div></details>",
      xp: 50,
      badge: { id: "ch2-meester", label: "Hoofdstuk 2 voltooid", icon: "🏆" },
      completionHtml:
        "<p>Je oefenmap bevat de vijf originele bestanden, <code>voorbereiding/overlegVoorbereiding.md</code> en <code>archief/overlegVoorbereidingWeek2.md</code>.</p>" +
        "<p>Bewaar de map op dezelfde plaats. In Ch3 leg je deze toestand vast als Git-checkpoint.</p>",
      items: [
        {
          type: "multi",
          q: "Welke vijf bestanden stonden al in de hoofdmap?",
          options: ["lesnotities.md", "samenvatting.md", "To-do.md", "agenda.md", "procesbewijs.md", "presentatie.md"],
          correct: [0, 1, 2, 3, 4],
          ok: "Juist. Dat zijn de vijf fictieve bestanden uit Ch1.",
          no: "Nog niet. Er hoort geen zesde bestand bij; kijk naar de begintabel."
        },
        {
          type: "single",
          q: "Welke deadline hoort bij het lezen van de feedback?",
          options: [
            "Woensdag 9 december 2026 om 12.00 uur",
            "Woensdag 9 december 2026 om 14.00 uur",
            "Dinsdag 8 december 2026 om 18.00 uur"
          ],
          correct: 0,
          ok: "Juist. 12.00 uur is de deadline van de taak.",
          no: "Nog niet. Lees de taak in To-do.md."
        },
        {
          type: "single",
          q: "Waar en wanneer is het feedbackoverleg?",
          options: [
            "Woensdag 9 december 2026, 14.00–14.30 uur, B204",
            "Dinsdag 8 december 2026, 18.00 uur, B204",
            "Vrijdag 11 december 2026, 16.00 uur, B204"
          ],
          correct: 0,
          ok: "Juist. Dat staat in lesnotities.md.",
          no: "Nog niet. Lees de afspraak in lesnotities.md."
        },
        {
          type: "single",
          q: "Wat betekent ../ in de bronlink?",
          options: ["Eén map hoger", "Dezelfde map", "De hoofdmap van je computer"],
          correct: 0,
          ok: "Juist. .. gaat één map hoger.",
          no: "Nog niet. .. verwijst naar de bovenliggende map."
        },
        {
          type: "single",
          q: "Welke opdracht toont het pad in PowerShell?",
          options: ["Get-Location", "pwd", "dir"],
          correct: 0,
          ok: "Juist. Get-Location toont de werkmap.",
          no: "Nog niet. PowerShell gebruikt Get-Location."
        },
        {
          type: "selfcheck",
          text: "Ik bewaar de map; in Ch3 maak ik er mijn eerste Git-checkpoint in."
        }
      ]
    }
  };
})();
