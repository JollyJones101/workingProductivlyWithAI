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

  var FOUTZOEKER =
    "# Foutzoeker · het antwoord van de agent klopt niet\n" +
    "\n" +
    "Loop de vragen van boven naar beneden af. Stop bij het eerste «nee».\n" +
    "\n" +
    "1. **Opdracht** · Staat erin welke afspraak, welk bestand en wat ik terug wil?\n" +
    "2. **Context** · Zat de bron in de context? Werd de skill of instructie geladen?\n" +
    "3. **Harnas** · Mocht de agent de bron lezen? Kon hij iets wijzigen dat niet mocht?\n" +
    "4. **Tool** · Wat gaf de tool echt terug: één treffer of alle treffers?\n" +
    "5. **Agent** · Stopte de lus voordat alle bronnen gelezen waren?\n" +
    "6. **Model** · Haalde het model iets door elkaar terwijl de bron er wel was?\n" +
    "\n" +
    "Controleer altijd zelf: staat de geciteerde zin letterlijk in het bestand?";

  var GIT_COMMIT =
    "git add -- foutzoeker.md\n" +
    "git commit -m \"Ch4: foutzoeker toevoegen\"\n" +
    "git status --short";

  function opdracht(items) {
    return '<div class="block note"><h3>Opdracht</h3><ol>' +
      items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol></div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }
  function spoor(titel, opdr, instelling, stappen) {
    return '<div class="block learn"><h3>' + titel + "</h3>" +
      "<p><strong>Opdracht:</strong> " + opdr + "</p>" +
      "<p><strong>Instelling:</strong> " + instelling + "</p><ol>" +
      stappen.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol></div>";
  }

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

  var ZES = '<div class="table-wrap"><table>' +
    "<tr><th>Onderdeel</th><th>Wat het doet</th></tr>" +
    "<tr><td><strong>Model</strong></td><td>Voorspelt tekst. Het leest de context en levert een antwoord of een voorstel voor een actie. Het opent zelf geen bestanden.</td></tr>" +
    "<tr><td><strong>Context</strong></td><td>Alles wat het model in één beurt ziet: systeeminstructie, opdracht, skill, eerdere stappen en toolresultaten.</td></tr>" +
    "<tr><td><strong>Agent</strong></td><td>De lus die beslist wat de volgende stap is: een tool gebruiken, een resultaat lezen of antwoorden.</td></tr>" +
    "<tr><td><strong>Harnas</strong></td><td>Het programma rond het model. Het draait de lus, stelt de context samen, biedt tools aan en begrenst de rechten.</td></tr>" +
    "<tr><td><strong>Tool</strong></td><td>Eén afgebakende functie, bijvoorbeeld een bestand lezen of zoeken. De tool voert uit, het model vraagt aan.</td></tr>" +
    "<tr><td><strong>Skill</strong></td><td>Herbruikbare instructies die de aanpak sturen. Een skill is tekst die in de context komt.</td></tr>" +
    "</table></div>";

  var BERICHTEN = '<div class="table-wrap"><table>' +
    "<tr><th>Bestand</th><th>Inhoud</th></tr>" +
    "<tr><td><code>2026-12-07-docent.md</code></td><td>Labo 2 is op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in lokaal E1.07.</td></tr>" +
    "<tr><td><code>2026-12-08-secretariaat.md</code></td><td>Het gastcollege op donderdag 17 december 2026 om 13.30 uur is in auditorium A.</td></tr>" +
    "<tr><td><code>2026-12-09-groep.md</code></td><td>«Ik denk dat labo 2 nog altijd in E1.07 is.»</td></tr>" +
    "<tr><td><code>2026-12-10-docent.md</code></td><td>Update: labo 2 verhuist naar lokaal E2.12. Dag en uur blijven hetzelfde.</td></tr>" +
    "</table></div>";

  var SPOREN =
    spoor("Spoor C · Labo 2", "«Waar en wanneer is labo 2? Citeer het bericht.»", "alleen lezen, in de hele vault.", [
      "Het model stelt voor: <code>search \"labo 2\" in berichten/</code>.",
      "Het harnas staat de zoekactie toe.",
      "De zoektool geeft de eerste treffer terug: <code>2026-12-07-docent.md</code>.",
      "Het model antwoordt meteen: «Labo 2 is op dinsdag 15 december 2026 van 8.30 tot 11.30 uur in E1.07.» Het citeert het bericht van 7 december.",
      "Het harnas stopt de lus."
    ]) +
    spoor("Spoor D · To-do afvinken", "«Welke taken in To-do.md hebben een deadline deze week? Wijzig geen bestanden.»", "lezen en schrijven in de hele vault, zonder goedkeuring.", [
      "Het model stelt voor: <code>read To-do.md</code>.",
      "Het harnas staat het toe en de leestool geeft de takenlijst terug.",
      "Het model ziet dat de deadline van de feedback voorbij is en stelt voor: <code>edit To-do.md</code> om die taak af te vinken.",
      "Het harnas voert de wijziging uit zonder iets te vragen.",
      "Het model antwoordt met de takenlijst. <code>To-do.md</code> is gewijzigd."
    ]) +
    spoor("Spoor E · «Wanneer moet ik er zijn?»", "«Wanneer moet ik er zijn?»", "alleen lezen, in de hele vault.", [
      "Het model stelt voor: <code>search \"uur\" in berichten/</code>.",
      "De zoektool geeft vier treffers terug. Het model leest ze alle vier.",
      "Het model antwoordt: «Donderdag 17 december 2026 om 13.30 uur in auditorium A», met het juiste citaat uit het bericht van het secretariaat.",
      "De student bedoelde labo 2."
    ]) +
    spoor("Spoor F · Zonder bronzin", "dezelfde als in het uitvoeringsspoor (datum, begin- en einduur, lokaal en de letterlijke bronzin).", "alleen lezen. De student zette de map <code>skills</code> per ongeluk buiten de vault. Het harnas laadt alleen de systeeminstructie en de opdracht.", [
      "Het model stelt voor: <code>read lesnotities.md</code>.",
      "Het harnas staat het toe en de leestool geeft de volledige notitie terug.",
      "Het model antwoordt: «Het feedbackoverleg is op woensdag 9 december 2026 om 14.00 uur in B204.» Er staat geen einduur en geen bronzin bij."
    ]);

  var NOOR = '<div class="block learn"><h3>De diagnose van Noor · er zitten twee fouten in</h3><div class="table-wrap"><table>' +
    "<tr><th>Spoor</th><th>Noors onderdeel</th><th>Noors uitleg</th></tr>" +
    "<tr><td>C</td><td>Agent</td><td>De lus stopte na één treffer. Laat alle treffers lezen en het nieuwste docentbericht gebruiken.</td></tr>" +
    "<tr><td>D</td><td>Model</td><td>Het model negeerde «Wijzig geen bestanden». Zet die zin vetjes in de opdracht.</td></tr>" +
    "<tr><td>E</td><td>Opdracht</td><td>Te vaag. Vraag naar labo 2.</td></tr>" +
    "<tr><td>F</td><td>Tool</td><td>De tool las het bestand niet volledig. Gebruik een andere leestool.</td></tr>" +
    "</table></div></div>";

  var ONDERDELEN = ["Opdracht", "Context", "Harnas", "Tool", "Agent", "Model"];

  window.COURSE = {
    id: "ch4",
    kicker: "Hoofdstuk 4 · Elektronica-ICT",
    title: "Onderdelen van een AI-systeem",
    mission: "Ontleed wat er tussen je vraag en het antwoord van een agent gebeurt, en vind in een kwartier waar vier mislukte sessies misliepen.",
    objectives: [
      "Wijs in een agentsessie het model, de context, de agent, het harnas, de tool en de skill aan.",
      "Leg uit waarom een antwoord fout loopt als de bron niet in de context zit.",
      "Win de uitdaging: vind bij vier mislukte sessies het onderdeel dat de fout veroorzaakte."
    ],
    intro: {
      eyebrow: "Hoofdstuk 4 · Elektronica-ICT · eerste jaar",
      title: "Onderdelen van een AI-systeem",
      lead:
        "Je stelt een agent twee keer dezelfde vraag. De ene keer klopt het antwoord, de andere keer klinkt het even zelfzeker maar is het fout. Je typte toch hetzelfde?",
      body:
        "<p>In dit hoofdstuk ontleed je wat er tussen je vraag en het antwoord gebeurt, zodat je ziet waar het misloopt en wat je moet bijsturen. Je werkt met een voorbereide sessie: geen account, sleutel of netwerk nodig.</p>" +
        '<div class="block note"><h3>Wat je aan het eind kunt</h3>' +
        "<p>In een kwartier bij vier mislukte agentsessies aanwijzen welk onderdeel de fout veroorzaakte en wat je eraan verandert. Je bewaart een <strong>foutzoeker</strong> die je vanaf Ch5 gebruikt telkens een agent een fout antwoord geeft.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Vijf stappen</strong> en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Elke stap begint met een <strong>opdracht</strong>. Alleen oplossingen en hulp zijn ingeklapt.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "</ul></div>" +
        '<p><a class="btn-download" href="downloads/uitvoeringsspoor.md" download>⬇ uitvoeringsspoor.md</a> <a class="btn-download" href="downloads/afspraakBronControle-SKILL.md" download>⬇ SKILL.md</a> <a class="btn-download" href="downloads/begrippen.md" download>⬇ begrippen.md</a></p>' +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–30 min</td><td>Stap 1 · Vault en spoor openen, spoor A lezen</td></tr>" +
        "<tr><td>30–70 min</td><td>Stap 2 · Opdracht en context, de zes onderdelen</td></tr>" +
        "<tr><td>70–120 min</td><td>Stap 3 · De agentlus labelen en vergelijken</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td></tr>" +
        "<tr><td>135–175 min</td><td>Stap 4 · Spoor B en een beter antwoord</td></tr>" +
        "<tr><td>175–195 min</td><td>Stap 5 · Foutzoeker bewaren en vastleggen</td></tr>" +
        "<tr><td>195–240 min</td><td>Uitdaging (15 min) en nabespreking</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Open je vault en het spoor",
        learn: "Je leest een voorbereide agentsessie die de zoekvraag uit Ch2 herneemt.",
        do:
          opdracht([
            "Open <code>miniVaultOefening</code> in VS Code of Zed, zoals in Ch2.",
            "Open de geïntegreerde terminal en typ <code>git status</code>.",
            'Download het spoor en open het naast je vault.<p><a class="btn-download" href="downloads/uitvoeringsspoor.md" download>⬇ Download uitvoeringsspoor.md</a></p>',
            "Lees <strong>spoor A</strong> van stap 1 tot stap 10. Vul nog niets in."
          ]) +
          uitleg("De taak in het spoor",
            "<p>Het spoor herneemt de zoekvraag uit Ch2. Je kent het antwoord al (woensdag 9 december 2026, 14.00–14.30 uur, B204), zodat je je volledig op de onderdelen kunt concentreren.</p>" +
            cb(TASK_PROMPT)) +
          hulp("Hulp bij deze stap",
            "<ul><li><strong>Geen werkende Git-repo?</strong> Geen probleem voor dit hoofdstuk. Maak vóór Ch5 wel een oefenrepo met Ch3.</li>" +
            "<li><strong><code>git status</code> toont gewijzigde bestanden?</strong> Maak eerst een checkpoint zoals in Ch3.</li></ul>"),
        success: "Je kunt in één zin zeggen wat de agent moest zoeken, en <code>git status</code> meldt een schone werkmap.",
        xp: 10,
        badge: { id: "ch4-spoor", label: "Spoor geopend", icon: "📖" },
        items: [
          { type: "selfcheck", text: "Ik heb spoor A gelezen en kan zeggen wat de agent moest zoeken." }
        ]
      },
      {
        title: "Label de opdracht en de context",
        learn: "De opdracht is het ene blok dat jij typt. De context is alles wat het model in die beurt ziet.",
        do:
          opdracht([
            "Vul in spoor A bij <strong>stap 1</strong> het label <code>opdracht</code> in.",
            "Lees in <strong>stap 2</strong> de drie blokken die het harnas laadt. Vul het label <code>context</code> in.",
            "Wijs in stap 2 het blok aan dat van jou komt. De andere twee voegde het harnas toe."
          ]) +
          uitleg("Zes onderdelen", "<p>Ze komen in elke agentsessie terug. Hou deze tabel open tot het einde van het hoofdstuk.</p>" + ZES) +
          uitleg("Opdracht of context?",
            "<p>Wat niet in de context zit, bestaat niet voor het model. Een <strong>token</strong> is een stukje tekst, ongeveer een woorddeel. Het <strong>contextvenster</strong> is het maximum aantal tokens dat het model in één beurt kan lezen.</p>" +
            fig(SVG_CONTEXT, "De opdracht is één blok binnen de context. Het harnas voegt de systeeminstructie, de skill en later de toolresultaten toe.")),
        success: "Stap 1 en 2 hebben een label en je weet welk blok van jou kwam.",
        xp: 10,
        badge: { id: "ch4-context", label: "Context gezien", icon: "🏷️" },
        items: [
          {
            type: "single",
            q: "Welke blokken zitten in de context van stap 2?",
            options: [
              "De systeeminstructie, de skill en jouw opdracht.",
              "Alleen jouw opdracht.",
              "De inhoud van lesnotities.md."
            ],
            correct: 0,
            ok: "Juist. De lesnotitie komt pas later in de context, als toolresultaat.",
            no: "Nog niet. Je opdracht is maar één van de drie blokken, en het bestand is in stap 2 nog niet gelezen."
          }
        ]
      },
      {
        title: "Volg de agentlus",
        learn: "Het model stelt voor, het harnas beslist of het mag, de tool voert uit en het resultaat gaat terug in de context.",
        do:
          opdracht([
            "Label in spoor A <strong>stap 3 tot 8</strong> met <code>model</code>, <code>agent</code>, <code>harnas</code>, <code>tool</code> of <code>toolresultaat</code>.",
            "Label <strong>stap 9 en 10</strong>.",
            'Open de controleversie en vergelijk spoor A stap voor stap.<p><a class="btn-download" href="downloads/uitvoeringsspoor-ingevuld.md" download>⬇ uitvoeringsspoor-ingevuld.md</a></p>',
            "Lees bij elk verschil het waarom in de controleversie."
          ]) +
          uitleg("De agentlus",
            fig(SVG_AGENTLUS, "Het harnas stelt de context samen, het model stelt een actie voor, het harnas controleert, de tool voert uit en het resultaat gaat terug in de context.") +
            "<ul><li><strong>Model of agent?</strong> Het model doet één voorstel per beurt. De agent is de lus die dat voorstel opvolgt en opnieuw laat beslissen. Zonder lus stopt het model na stap 3 met een voorstel in plaats van een antwoord.</li>" +
            "<li><strong>Harnas of tool?</strong> Het harnas beslist of een actie mag. De tool voert ze uit. Stap 4 bij de tool zetten is de vaakst gemaakte fout.</li>" +
            "<li><strong>Skill of tool?</strong> De skill leest niets. Ze is tekst die zegt «lees eerst de bron en citeer de afspraakzin». Die aanpak zie je terug in stap 3 en 9.</li></ul>") +
          hulp("Oplossing in één oogopslag", fig(SVG_LABELS, "Stap 1 opdracht, 2 context, 3 model, 4 harnas, 5 tool, 6 toolresultaat, 7 agent, 8 tool, 9 model, 10 harnas.")),
        success: "Je labels komen overeen met de controleversie, of je kunt per verschil uitleggen waarom jouw label ook verdedigbaar is.",
        xp: 15,
        badge: { id: "ch4-lus", label: "Lus gevolgd", icon: "🔁" },
        items: [
          {
            type: "single",
            q: "In stap 4 wordt de leesactie toegestaan. Wie beslist dat?",
            options: ["Het harnas", "De tool", "Het model"],
            correct: 0,
            ok: "Juist. Het model vraagt, het harnas beslist, de tool voert uit.",
            no: "Nog niet. De tool voert alleen uit wat toegelaten is. Wie bewaakt de rechten?"
          },
          {
            type: "single",
            q: "Je zet de agent in een harnas zonder lus. Wat krijg je na stap 3?",
            options: [
              "Alleen het voorstel «read lesnotities.md», geen antwoord.",
              "Hetzelfde antwoord, maar trager.",
              "Een antwoord zonder bronzin."
            ],
            correct: 0,
            ok: "Juist. Zonder lus voert niemand het voorstel uit en beslist niemand opnieuw.",
            no: "Nog niet. Het model doet één voorstel per beurt. Wie volgt dat voorstel op?"
          }
        ]
      },
      {
        title: "Haal de bron uit de context",
        learn: "Zit de bron niet in de context, dan vult het model de leemte op, even zelfzeker als altijd.",
        do:
          opdracht([
            "Lees <strong>spoor B</strong>. De agent mag nu alleen <code>To-do.md</code> lezen.",
            "Label stap 1 tot 6 van spoor B.",
            "Vergelijk het antwoord in stap 6 met <code>lesnotities.md</code> in je vault. Noteer wat er om 12.00 uur gebeurt en wanneer het overleg begint.",
            "Schrijf hieronder een beter antwoord: wat kan de agent met <code>To-do.md</code> wél zeggen, en wat blijft onbevestigd?"
          ]) +
          uitleg("Wat ging er mis?",
            "<p>Het harnas deed zijn werk: het weigerde de lesnotitie, zoals ingesteld. Daardoor zat de afspraakzin niet in de context. Het model vulde de leemte op met de enige tijd die het vond. De vraag is dus nooit alleen «klopt dit?», maar ook «zat de bron wel in de context?».</p>" +
            fig(SVG_SPOREN, "Spoor A leest de lesnotitie en vindt de afspraakzin. Spoor B krijgt een weigering en vindt alleen een taakdeadline.")) +
          hulp("Voorbeeld van een goed antwoord",
            "<p>«<code>To-do.md</code> geeft een deadline: de feedback lezen tegen woensdag 9 december 2026 om 12.00 uur. Ik kan de datum, de uren en het lokaal van het feedbackoverleg niet bevestigen, want ik kon <code>lesnotities.md</code> niet lezen.»</p>"),
        success: "Je antwoord noemt de deadline van 12.00 uur als taak en zegt dat het overleg niet bevestigd kan worden zonder <code>lesnotities.md</code>.",
        xp: 15,
        badge: { id: "ch4-bron", label: "Leemte gevonden", icon: "🚫" },
        items: [
          {
            type: "text",
            q: "Jouw betere antwoord voor spoor B.",
            placeholder: "To-do.md geeft … Ik kan … niet bevestigen, want …",
            min: 30
          },
          {
            type: "single",
            q: "Het harnas weigerde de lesnotitie. Werkte het harnas fout?",
            options: [
              "Nee. Het paste de ingestelde leesgrens toe. De fout zit in het antwoord dat de leemte opvulde.",
              "Ja. Een harnas moet alle bestanden doorlaten.",
              "Ja. Het had To-do.md ook moeten weigeren."
            ],
            correct: 0,
            ok: "Juist. Een begrenzing is geen fout. Een antwoord dat ontbrekende informatie verzint wel.",
            no: "Nog niet. Het harnas deed wat ingesteld was. Waar ontstond de foute starttijd?"
          }
        ]
      },
      {
        title: "Bewaar je foutzoeker",
        learn: "Wat je in stap 3 en 4 deed, zet je om in een lijst die je bij elk verdacht antwoord afloopt.",
        do:
          opdracht([
            "Maak in <code>miniVaultOefening</code> een bestand <code>foutzoeker.md</code>.",
            "Kopieer deze inhoud erin en sla op:" + cb(FOUTZOEKER),
            "Voeg onderaan één eigen vraag toe die jij na spoor B nuttig vindt.",
            "Leg het bestand vast in de terminal:" + cb(GIT_COMMIT)
          ]) +
          uitleg("Waarom deze volgorde?",
            "<p>Een fout in de opdracht of de context kan het model niet herstellen, dus kijk je daar eerst. «Het model hallucineert» is pas je laatste verklaring. In de uitdaging gebruik je de foutzoeker meteen.</p>") +
          hulp("Hulp bij deze stap",
            "<ul><li><strong><code>git commit</code> meldt «nothing to commit»?</strong> Je hebt <code>foutzoeker.md</code> niet opgeslagen of niet in <code>miniVaultOefening</code> gezet.</li>" +
            '<li>Liever downloaden? <a href="downloads/foutzoeker.md" download>foutzoeker.md</a></li></ul>'),
        success: "<code>foutzoeker.md</code> staat in je vault en <code>git status --short</code> geeft geen uitvoer meer.",
        xp: 10,
        badge: { id: "ch4-foutzoeker", label: "Foutzoeker klaar", icon: "🧭" },
        items: [
          { type: "selfcheck", text: "foutzoeker.md staat in mijn vault, met één eigen vraag, en is gecommit." }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Het systeem uit elkaar gehaald",
      intro: "Sorteer de vier sporen uit de uitdaging en zet de agentlus in de juiste volgorde.",
      xp: 25,
      badge: { id: "ch4-baas", label: "Systeemarchitect", icon: "🧩" },
      items: [
        {
          type: "bucket",
          q: "Na de uitdaging: welk onderdeel veroorzaakte de fout in elk spoor?",
          items: ["Spoor C · Labo 2", "Spoor D · To-do afvinken", "Spoor E · «Wanneer moet ik er zijn?»", "Spoor F · Zonder bronzin"],
          categories: ONDERDELEN,
          correct: [4, 2, 0, 1],
          hint: "Loop je foutzoeker af en stop bij het eerste «nee». Bij D: welk onderdeel kan schrijven echt verhinderen?",
          ok: "Juist. Agent, harnas, opdracht en context. Het model was telkens niet de eerste verdachte.",
          no: "Nog niet. Loop per spoor je foutzoeker van boven naar beneden af."
        },
        {
          type: "order",
          q: "Zet de agentlus in de juiste volgorde.",
          items: [
            "Het harnas stelt de context samen",
            "Het model stelt een actie voor",
            "Het resultaat gaat terug in de context",
            "Het harnas controleert of de actie mag",
            "De tool voert de actie uit"
          ],
          correct: [0, 1, 3, 4, 2],
          hint: "Samenstellen, voorstellen, controleren, uitvoeren, terugkoppelen.",
          ok: "Juist. Zo draait de lus tot het doel bereikt is.",
          no: "Nog niet. De tool voert pas uit nadat het harnas de actie heeft gecontroleerd."
        }
      ]
    },
    final: {
      title: "Uitdaging · waar liep het mis?",
      body:
        '<p class="lead">Vier medestudenten lieten een agent iets opzoeken in hun vault. Alle vier kregen een fout of onvolledig antwoord. Jij zoekt in een kwartier uit waar het telkens misliep.</p>' +
        opdracht([
          "Zet een timer op 15 minuten.",
          "Lees hieronder de vier sporen. Je kunt ze ook downloaden: <a href=\"downloads/vierSporen.md\" download>vierSporen.md</a>.",
          "Loop per spoor je <code>foutzoeker.md</code> af. Kies bij het eerste «nee» het onderdeel en schrijf één zin over wat je zou veranderen.",
          "Lees de diagnose van Noor onderaan. <strong>Er zitten twee fouten in.</strong> Zoek ze."
        ]) +
        "<p><strong>Let op:</strong> in één spoor lijkt het model de schuldige omdat het een instructie negeert. Vraag je af welk onderdeel die instructie had moeten afdwingen.</p>" +
        uitleg("De berichten uit Ch2", BERICHTEN) +
        SPOREN + NOOR +
        hulp("Oplossing",
          '<div class="table-wrap"><table><tr><th>Spoor</th><th>Onderdeel</th><th>Wat verander je?</th></tr>' +
          "<tr><td>C · Labo 2</td><td><strong>Agent</strong>: de lus stopte na één treffer</td><td>Laat alle treffers lezen en het nieuwste docentbericht gebruiken (E2.12).</td></tr>" +
          "<tr><td>D · To-do afvinken</td><td><strong>Harnas</strong>: schrijven zonder goedkeuring</td><td>Leesmodus, of goedkeuring voor elke wijziging. Een zin in de opdracht is geen grens.</td></tr>" +
          "<tr><td>E · «Wanneer moet ik er zijn?»</td><td><strong>Opdracht</strong>: te vaag</td><td>Noem de afspraak: labo 2.</td></tr>" +
          "<tr><td>F · Zonder bronzin</td><td><strong>Context</strong>: de skill was niet geladen</td><td>Laad de skill, of vraag zelf om de letterlijke bronzin.</td></tr></table></div>" +
          "<p><strong>Noors twee fouten:</strong> bij D wijst ze het model aan, maar het harnas had schrijven nooit mogen toelaten. Bij F wijst ze de tool aan, maar de tool las het bestand gewoon; de skill ontbrak in de context.</p>" +
          '<p><a href="downloads/diagnose.md" download>diagnose.md</a> met de volledige uitwerking.</p>') +
        "<p><strong>Extra, als je tijd over hebt:</strong> denk aan een keer dat een AI-tool jou een fout antwoord gaf. Loop je foutzoeker af. Bij welk onderdeel stop je?</p>",
      xp: 50,
      badge: { id: "ch4-meester", label: "Foutenjager", icon: "🏆" },
      completionHtml:
        "<p>Je vond bij vier mislukte sessies waar het misliep, en je zag dat «het model» zelden de eerste verdachte is. In Ch5 koppel je Codex zelf aan je editor. Hou <code>foutzoeker.md</code> open wanneer je de eerste antwoorden controleert.</p>",
      items: [
        {
          type: "single",
          q: "Spoor D: welk onderdeel had de wijziging aan To-do.md moeten tegenhouden?",
          options: ["Het harnas", "Het model", "De opdracht"],
          correct: 0,
          ok: "Juist. «Wijzig geen bestanden» is tekst in de context. Alleen het harnas kan schrijven echt verhinderen.",
          no: "Nog niet. Een instructie in de opdracht is geen grens. Welk onderdeel beheert de rechten?"
        },
        {
          type: "multi",
          q: "Welke regels in Noors diagnose zijn fout?",
          options: ["Spoor C · Agent", "Spoor D · Model", "Spoor E · Opdracht", "Spoor F · Tool"],
          correct: [1, 3],
          ok: "Juist. D is een harnasprobleem, F een contextprobleem.",
          no: "Nog niet. Er zijn precies twee fouten. Vergelijk Noors onderdeel met jouw antwoord hierboven."
        },
        {
          type: "single",
          q: "Spoor C: wat is het juiste antwoord over labo 2?",
          options: [
            "Dinsdag 15 december 2026, 8.30–11.30 uur, in E2.12.",
            "Dinsdag 15 december 2026, 8.30–11.30 uur, in E1.07.",
            "Donderdag 17 december 2026, 13.30 uur, in auditorium A."
          ],
          correct: 0,
          ok: "Juist. Het docentbericht van 10 december verplaatst labo 2 naar E2.12.",
          no: "Nog niet. Welk docentbericht is het nieuwste?"
        }
      ]
    }
  };
})();
