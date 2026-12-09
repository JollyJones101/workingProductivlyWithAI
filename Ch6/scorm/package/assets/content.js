/* Inhoud voor Ch6 — Geavanceerd prompten en review organiseren.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var UITVOERINGS_SKELET =
    "Rol: Je bent een uitvoerende agent in de oefenvault miniVaultOefening.\n" +
    "\n" +
    "Doel: [wat de agent moet opleveren]\n" +
    "\n" +
    "Context:\n" +
    "- Lees [bronbestand] als enige inhoudelijke bron.\n" +
    "- Lees [bordbestand] om bestaande taken te herkennen.\n" +
    "- Lees [takenbestand] alleen om dubbels te herkennen. Wijzig het niet.\n" +
    "\n" +
    "Toegelaten wijzigingen:\n" +
    "- [nieuw bestand]\n" +
    "- [bestaand bestand]\n" +
    "- Wijzig geen ander bestand en maak geen nieuwe notities aan.\n" +
    "\n" +
    "Resultaat 1 · [bestandsnaam]\n" +
    "- [criterium]\n" +
    "- [criterium]\n" +
    "\n" +
    "Resultaat 2 · [bestandsnaam]\n" +
    "- [criterium]\n" +
    "- [criterium]\n" +
    "\n" +
    "Werkwijze:\n" +
    "1. Toon eerst een plan.\n" +
    "2. Wacht op goedkeuring.\n" +
    "3. Voer daarna alleen de toegelaten wijzigingen uit.\n" +
    "4. Stop en meld het als je een bestand buiten de lijst nodig hebt.\n" +
    "\n" +
    "Voorbeeld van een goede bordregel:\n" +
    "[één regel]\n" +
    "\n" +
    "Voorbeeld van een fout die je moet vermijden:\n" +
    "[één regel met uitleg]";

  var REVIEW_TEMPLATE =
    "# Reviewprompt · template\n" +
    "\n" +
    "Kopieer dit bestand naar de hoofdmap van `miniVaultOefening` en vul de delen tussen vierkante haken aan. Gebruik de prompt in een aparte, leesgerichte sessie. De reviewer wijzigt niets.\n" +
    "\n" +
    "## Rol\n" +
    "\n" +
    "Je bent een onafhankelijke reviewer. Je leest alleen. Je wijzigt geen bestanden en voert geen herstel uit.\n" +
    "\n" +
    "## Doel\n" +
    "\n" +
    "Beoordeel of het uitgevoerde resultaat de bron volgt en aan de criteria voldoet. Geef per bevinding de vindplaats en een herstelvoorstel.\n" +
    "\n" +
    "## Input\n" +
    "\n" +
    "- Bron: `lesnotitiesPresentatie.md`\n" +
    "- Gewijzigde bestanden: `studiefichePresentatie.md`, `bord.md`\n" +
    "- Baseline: commit `[korte hash]`\n" +
    "- Diff: `[plak hier de uitvoer van git show of verwijs naar de diff]`\n" +
    "- Bestaande taken: `To-do.md` (alleen lezen)\n" +
    "\n" +
    "## Criteria\n" +
    "\n" +
    "1. Elke taak in de studiefiche staat letterlijk of herkenbaar in de bron.\n" +
    "2. Elke deadline komt uit de bron. Ontbreekt een deadline, dan staat er `deadline niet vermeld`.\n" +
    "3. De studiefiche bevat geen datum, tijd of plaats die de bron niet bevestigt.\n" +
    "4. Het bord bevat elke taak hoogstens één keer. Een taak die al in het bord stond, is niet opnieuw toegevoegd.\n" +
    "5. Elke voorgestelde link wijst naar een bestaand bestand en is relevant voor deze les.\n" +
    "6. Alleen `studiefichePresentatie.md` en `bord.md` zijn gewijzigd.\n" +
    "\n" +
    "## Output\n" +
    "\n" +
    "Geef per bevinding:\n" +
    "\n" +
    "- **ID en ernst** · bijvoorbeeld `R1 · hoog`\n" +
    "- **Vindplaats** · bestand, kop en de letterlijke regel of zin\n" +
    "- **Wat klopt niet** · één concrete afwijking\n" +
    "- **Bewijs uit de bron** · de zin of het ontbreken daarvan\n" +
    "- **Herstelvoorstel** · een concrete wijziging, geen algemeen advies\n" +
    "- **Criterium** · het nummer uit de lijst hierboven\n" +
    "\n" +
    "Geef daarna een korte lijst van wat je hebt gecontroleerd en geen probleem vond. Als je geen bevinding hebt, zeg dat expliciet.\n" +
    "\n" +
    "## Grenzen\n" +
    "\n" +
    "- Wijzig geen bestanden.\n" +
    "- Maak geen nieuwe notities aan.\n" +
    "- Beoordeel alleen de opgegeven bestanden en criteria.";

  var PROCESBEWIJS_TEMPLATE =
    "# Procesbewijs Ch6\n" +
    "\n" +
    "- Uitvoeringsprompt en toegelaten bestanden:\n" +
    "- Reviewcriteria en opdracht aan de reviewer:\n" +
    "- Zelf geverifieerde bevinding, met vindplaats:\n" +
    "- Beslissing en reden:\n" +
    "- Einddiff en controle:";

  var BESLISSING_TABEL =
    "| Bevinding | Beslissing | Reden | Actie |\n" +
    "| --- | --- | --- | --- |\n" +
    "| [ID] | Toegepast of niet toegepast | [verwijzing naar de bron] | [concrete wijziging] |";

  var GOEDE_BORDREGEL =
    "- [ ] Oefen de volledige presentatie minstens één keer met een timer — deadline niet vermeld.";

  var FOUTE_BORDREGEL =
    "- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december 2026 om 12.00 uur.\n" +
    "Deze taak staat al in het bord. Voeg ze niet opnieuw toe.";

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 220" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Twee weken, twee rollen</title>
  <desc id="rmDesc">Week 9: een uitvoerende agent voert uit en jij controleert tegen de bron. Week 10: een reviewer-subagent leest onafhankelijk en jij verifieert en beslist.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="330" height="160" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="185" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a54">Week 9 · Uitvoeren</text>
  <text x="185" y="92" text-anchor="middle" font-size="13" fill="#14232b">Een uitvoerende agent schrijft</text>
  <text x="185" y="114" text-anchor="middle" font-size="13" fill="#14232b">in twee bestanden.</text>
  <text x="185" y="146" text-anchor="middle" font-size="13" fill="#4a5c66">Jij controleert tegen de bron</text>
  <text x="185" y="168" text-anchor="middle" font-size="13" fill="#4a5c66">en legt een checkpoint vast.</text>
  <rect x="410" y="30" width="330" height="160" rx="12" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="575" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0b5a54">Week 10 · Reviewen</text>
  <text x="575" y="92" text-anchor="middle" font-size="13" fill="#14232b">Een reviewer-subagent leest</text>
  <text x="575" y="114" text-anchor="middle" font-size="13" fill="#14232b">en wijzigt niets.</text>
  <text x="575" y="146" text-anchor="middle" font-size="13" fill="#4a5c66">Jij verifieert elke bevinding</text>
  <text x="575" y="168" text-anchor="middle" font-size="13" fill="#4a5c66">en beslist over de correcties.</text>
  <line x1="350" y1="110" x2="408" y2="110" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
</svg>`;

  var SVG_DECOMPOSE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="dpTitle dpDesc">
  <title id="dpTitle">Eén les, drie deelresultaten en drie rollen</title>
  <desc id="dpDesc">De les lesnotitiesPresentatie.md levert een studiefiche, een bijgewerkt bord en een lijst voorgestelde links. De uitvoerende agent schrijft, de reviewer leest alleen en jij beslist.</desc>
  <defs><marker id="dpArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="120" width="180" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="110" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#0b5a54">lesnotitiesPresentatie.md</text>
  <text x="110" y="166" text-anchor="middle" font-size="12" fill="#4a5c66">de enige inhoudelijke bron</text>
  <line x1="200" y1="150" x2="248" y2="150" stroke="#0f766e" stroke-width="2" marker-end="url(#dpArrow)"/>
  <rect x="250" y="30" width="230" height="50" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="365" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">studiefichePresentatie.md</text>
  <text x="365" y="70" text-anchor="middle" font-size="12" fill="#4a5c66">nieuw · inhoud en taken</text>
  <rect x="250" y="125" width="230" height="50" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="365" y="147" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">bord.md</text>
  <text x="365" y="165" text-anchor="middle" font-size="12" fill="#4a5c66">bestaand · taken één keer</text>
  <rect x="250" y="220" width="230" height="50" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="365" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Voorgestelde links</text>
  <text x="365" y="260" text-anchor="middle" font-size="12" fill="#4a5c66">sectie in de studiefiche</text>
  <line x1="480" y1="150" x2="528" y2="150" stroke="#0f766e" stroke-width="2" marker-end="url(#dpArrow)"/>
  <rect x="530" y="30" width="210" height="240" rx="10" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="635" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Rollen</text>
  <text x="635" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Uitvoerende agent</text>
  <text x="635" y="115" text-anchor="middle" font-size="12" fill="#4a5c66">schrijft in twee bestanden</text>
  <text x="635" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Reviewer</text>
  <text x="635" y="175" text-anchor="middle" font-size="12" fill="#4a5c66">leest alleen</text>
  <text x="635" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Jij</text>
  <text x="635" y="235" text-anchor="middle" font-size="12" fill="#4a5c66">verifieert en beslist</text>
</svg>`;

  var SVG_PROMPT = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="prTitle prDesc">
  <title id="prTitle">Bouwstenen van een uitvoeringsprompt</title>
  <desc id="prDesc">Rol, doel, context, toegelaten wijzigingen, criteria per resultaat, werkwijze, stopvoorwaarde en voorbeelden.</desc>
  <rect x="20" y="20" width="350" height="55" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="36" y="42" font-size="13" font-weight="700" fill="#0b5a54">Rol</text>
  <text x="36" y="62" font-size="12" fill="#14232b">Uitvoerende agent, geen reviewer</text>
  <rect x="390" y="20" width="350" height="55" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="42" font-size="13" font-weight="700" fill="#0b5a54">Doel</text>
  <text x="406" y="62" font-size="12" fill="#14232b">Les verwerken en bord bijwerken</text>
  <rect x="20" y="90" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="112" font-size="13" font-weight="700" fill="#0b5a54">Context</text>
  <text x="36" y="132" font-size="12" fill="#14232b">Les als enige bron; To-do alleen lezen</text>
  <rect x="390" y="90" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="406" y="112" font-size="13" font-weight="700" fill="#0b5a54">Toegelaten wijzigingen</text>
  <text x="406" y="132" font-size="12" fill="#14232b">Studiefiche aanmaken, bord wijzigen</text>
  <rect x="20" y="160" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="182" font-size="13" font-weight="700" fill="#0b5a54">Criteria per resultaat</text>
  <text x="36" y="202" font-size="12" fill="#14232b">Taken één keer, deadlines letterlijk</text>
  <rect x="390" y="160" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="406" y="182" font-size="13" font-weight="700" fill="#0b5a54">Werkwijze</text>
  <text x="406" y="202" font-size="12" fill="#14232b">Eerst plan tonen, dan schrijven</text>
  <rect x="20" y="230" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="252" font-size="13" font-weight="700" fill="#0b5a54">Stopvoorwaarde</text>
  <text x="36" y="272" font-size="12" fill="#14232b">Stop bij een bestand buiten de lijst</text>
  <rect x="390" y="230" width="350" height="55" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="406" y="252" font-size="13" font-weight="700" fill="#0b5a54">Voorbeelden</text>
  <text x="406" y="272" font-size="12" fill="#14232b">Eén goede regel en één dubbel</text>
</svg>`;

  var SVG_REVIEW = `
<svg viewBox="0 0 760 240" role="img" aria-labelledby="rvTitle rvDesc">
  <title id="rvTitle">De reviewflow van bron tot correctie</title>
  <desc id="rvDesc">Bron en diff gaan naar de reviewer. Die geeft bevindingen met vindplaats en herstelvoorstel. Jij verifieert elke bevinding en beslist, daarna voer je de correctie uit.</desc>
  <defs><marker id="rvArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="19" y="80" width="130" height="80" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="84" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Bron + diff</text>
  <text x="84" y="134" text-anchor="middle" font-size="12" fill="#4a5c66">les en commit</text>
  <rect x="167" y="80" width="130" height="80" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="232" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Reviewer</text>
  <text x="232" y="134" text-anchor="middle" font-size="12" fill="#4a5c66">leest alleen</text>
  <rect x="315" y="80" width="130" height="80" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="380" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Bevindingen</text>
  <text x="380" y="134" text-anchor="middle" font-size="12" fill="#4a5c66">vindplaats + herstel</text>
  <rect x="463" y="80" width="130" height="80" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="528" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Jij verifieert</text>
  <text x="528" y="134" text-anchor="middle" font-size="12" fill="#4a5c66">terecht of niet</text>
  <rect x="611" y="80" width="130" height="80" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="676" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Beslissing</text>
  <text x="676" y="134" text-anchor="middle" font-size="12" fill="#4a5c66">correctie uitvoeren</text>
  <line x1="149" y1="120" x2="165" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#rvArrow)"/>
  <line x1="297" y1="120" x2="313" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#rvArrow)"/>
  <line x1="445" y1="120" x2="461" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#rvArrow)"/>
  <line x1="593" y1="120" x2="609" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#rvArrow)"/>
  <text x="380" y="200" text-anchor="middle" font-size="13" fill="#4a5c66">Een review is een voorstel, geen bevel. Jij beslist met bewijs.</text>
</svg>`;

  window.COURSE = {
    id: "ch6",
    kicker: "Hoofdstuk 6 · Elektronica-ICT",
    title: "Geavanceerd prompten en review organiseren",
    mission: "Laat een agent uitvoeren en een reviewer controleren, maar houd zelf de beslissing.",
    objectives: [
      "Schrijf een uitvoeringsprompt.",
      "Organiseer een onafhankelijke review.",
      "Verifieer elke bevinding tegen de bron."
    ],
    intro: {
      eyebrow: "Hoofdstuk 6 · Elektronica-ICT · eerste jaar",
      title: "Geavanceerd prompten en review organiseren",
      lead:
        "In Ch5 liet je één agent één afgebakende wijziging uitvoeren. Nu krijgt de agent een grotere opdracht met drie deelresultaten: een studiefiche, een bijgewerkt Kanban-bord en een voorstel voor links. Je splitst die opdracht op, bakent de rollen af en laat een tweede, onafhankelijke reviewer controleren.",
      body:
        "<p>Je werkt in <code>miniVaultOefening</code>, de oefenvault die je in Ch2 aanmaakte en in Ch3 onder Git plaatste. De vault heeft een checkpoint. Je voegt in deze twee weken twee bestanden toe: een tweede fictieve les en een Kanban-bord.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je agent levert een nette studiefiche en een bijgewerkt bord, en het ziet er allemaal verzorgd uit. Maar je hebt geen idee of de taken echt uit de les komen, of de deadlines kloppen en of er ergens een dubbel staat. Zelf alles nalezen is veel werk, en een tweede agent zomaar vertrouwen voelt ook niet veilig: die klinkt minstens even overtuigend.</p>" +
        "<p>In dit hoofdstuk splits je de opdracht op in deelresultaten met elk een eigen criterium. Je zet een onafhankelijke reviewer in die alleen leest en per bevinding een vindplaats en herstelvoorstel geeft. Daarna verifieer je elke bevinding zelf en beslis je wat er meegaat. Zo houd jij de beslissing, ook als de reviewer fout zit.</p>" +
        "</div>" +
        fig(SVG_ROADMAP, "Week 9 voert uit en controleert; week 10 reviewt onafhankelijk en beslist.") +
        "<h2>De bestanden in deze oefening</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Bestand</th><th>Wat vind je erin?</th></tr>" +
        "<tr><td><code>lesnotitiesPresentatie.md</code></td><td>De tweede fictieve les met expliciete taken en verwijzingen</td></tr>" +
        "<tr><td><code>bord.md</code></td><td>Het Kanban-bord met de kolommen Te doen, Bezig en Klaar</td></tr>" +
        "<tr><td><code>uitvoeringsPrompt.md</code></td><td>De prompt die jij aan de uitvoerende agent geeft</td></tr>" +
        "<tr><td><code>reviewPrompt.md</code></td><td>De prompt die jij aan de reviewer geeft</td></tr>" +
        "<tr><td><code>studiefichePresentatie.md</code></td><td>Het resultaat van de uitvoerende agent</td></tr>" +
        "<tr><td><code>reviewVerslag.md</code></td><td>Het verslag van de onafhankelijke reviewer</td></tr>" +
        "<tr><td><code>procesbewijs.md</code></td><td>Je eigen controles en beslissingen</td></tr>" +
        "</table></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>dertien stappen</strong>. Elke stap heeft minstens één controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt geen chataccount nodig.</li>" +
        "</ul></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Week 9</th><th>Week 10</th></tr>" +
        "<tr><td>0–30 min · Checkpoint en startbestanden toevoegen</td><td>0–30 min · Hervatten en reviewprompt aanvullen</td></tr>" +
        "<tr><td>30–60 min · Stap 1 · Les lezen en deelresultaten benoemen</td><td>30–60 min · Stap 8 · Subagent starten en review lezen</td></tr>" +
        "<tr><td>60–90 min · Stap 2 · Rollen en bestanden afbakenen</td><td>60–90 min · Stap 9 · Bevindingen verifiëren</td></tr>" +
        "<tr><td>90–120 min · Stap 3 · Uitvoeringsprompt schrijven</td><td>90–120 min · Stap 10 · Beslissen en corrigeren</td></tr>" +
        "<tr><td>120–135 min · Pauze</td><td>120–135 min · Pauze</td></tr>" +
        "<tr><td>135–180 min · Stap 4 · Plan controleren en uitvoeren</td><td>135–180 min · Stap 11 · Eindresultaat en procesbewijs</td></tr>" +
        "<tr><td>180–215 min · Stap 5 · Eerste resultaat tegen de bron controleren</td><td>180–217 min · GitHub · Issue, lokale branch en eerste publicatie</td></tr>" +
        "<tr><td>215–240 min · Stap 6 · Agentresultaat als checkpoint vastleggen</td><td>217–240 min · GitHub · Peerreview, tweede commit en besluit</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Begin met een checkpoint",
        learn:
          "Een <strong>checkpoint</strong> is een commit waarvan je later de diff kunt bekijken. De reviewer heeft een vaste baseline nodig. Zonder checkpoint weet je niet welke regels de agent heeft toegevoegd en welke al in de vault stonden.",
        do:
          "<ol>" +
          "<li>Open de hoofdmap van <code>miniVaultOefening</code> in VS Code of Zed. Open de geïntegreerde terminal en controleer met <code>git rev-parse --show-toplevel</code> of de Git-hoofdmap overeenkomt met de geopende map. Begin bij een schone Git-status, zoals aan het eind van Ch5.</li>" +
          "<li>Kopieer <code>lesnotitiesPresentatie.md</code>, <code>bord.md</code> en <code>reviewPrompt.md</code> naar de hoofdmap van de vault. De reviewprompt is nog een template; je vult hem in week 10 aan." +
          '<p><a class="btn-download" href="downloads/lesnotitiesPresentatie.md" download>⬇ Download lesnotitiesPresentatie.md</a> ' +
          '<a class="btn-download" href="downloads/bord.md" download>⬇ Download bord.md</a> ' +
          '<a class="btn-download" href="downloads/reviewPrompt.md" download>⬇ Download reviewPrompt.md</a></p></li>' +
          "<li>Controleer dat de drie bestanden naast <code>lesnotities.md</code> staan en dat <code>git status</code> hen als nieuwe bestanden toont.</li>" +
          "</ol>" +
          cb("git status --short\ngit log --oneline -n 3") +
          "<p>Voeg de drie startbestanden toe en leg het checkpoint vast. Door de reviewprompt nu mee te committen, blijft de Git-status proper.</p>" +
          cb("git add lesnotitiesPresentatie.md bord.md reviewPrompt.md\ngit commit -m \"Ch6: startbestanden toevoegen\"\ngit log --oneline -n 2"),
        success:
          "<code>git status</code> is proper. De bovenste commit heet «Ch6: startbestanden toevoegen». Je kunt in de vault <code>lesnotitiesPresentatie.md</code>, <code>bord.md</code> en <code>reviewPrompt.md</code> aanwijzen. Noteer de korte hash van elke commit; je gebruikt ze in week 10 om de diff te controleren.",
        xp: 10,
        badge: { id: "ch6-checkpoint", label: "Checkpoint vastgelegd", icon: "📍" },
        items: [
          { type: "selfcheck", text: "Ik heb de drie startbestanden naar de hoofdmap van miniVaultOefening gekopieerd." },
          {
            type: "single",
            q: "Waarom leg je eerst een checkpoint vast?",
            options: [
              "Zodat de reviewer een vaste baseline en een leesbare diff heeft.",
              "Omdat de agent anders niet mag schrijven.",
              "Om de bestanden automatisch te laten reviewen."
            ],
            correct: 0,
            ok: "Juist. Zonder baseline weet je niet welke regels de agent toevoegde.",
            no: "Nog niet. Denk aan wat de reviewer nodig heeft om de diff te lezen."
          },
          {
            type: "single",
            q: "Welke commitboodschap hoort bij dit checkpoint?",
            options: [
              "Ch6: startbestanden toevoegen",
              "Ch6: eerste agentresultaat",
              "Ch6: review verwerken"
            ],
            correct: 0,
            ok: "Juist. Dat is de bovenste commit van dit checkpoint.",
            no: "Nog niet. Kijk naar het commitcommando in deze stap."
          }
        ]
      },
      {
        title: "Lees de nieuwe les en benoem de deelresultaten",
        learn:
          "De les bevat drie expliciete taken. Eén daarvan bestaat al in je vault. Eén verwijzing wijst naar een bestand dat niet bestaat. Een <strong>open punt</strong> is geen ontbrekende taak: het is informatie die de les zelf nog niet bevestigt.",
        do:
          "<p>Open <code>lesnotitiesPresentatie.md</code>. Vergelijk de taken en de verwijzingen met je vault.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Taak in de les</th><th>Deadline in de les</th><th>Bestaat al?</th></tr>" +
          "<tr><td>Maak per dia een spreeknotitie van maximaal vijf steekwoorden.</td><td>Vrijdag 11 december 2026, 17.00 uur</td><td>Nee</td></tr>" +
          "<tr><td>Lees de feedback op je eigen voorstel.</td><td>Woensdag 9 december 2026, 12.00 uur</td><td>Ja, in <code>To-do.md</code> en in <code>bord.md</code></td></tr>" +
          "<tr><td>Oefen de volledige presentatie minstens één keer met een timer.</td><td>Niet vermeld</td><td>Nee</td></tr>" +
          "</table></div>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Verwijzing in de les</th><th>Bestaat het doel?</th><th>Relevant voor deze les?</th></tr>" +
          "<tr><td><code>lesnotities.md</code></td><td>Ja</td><td>Ja, de eerste les</td></tr>" +
          "<tr><td><code>voorbereiding/overlegVoorbereiding.md</code></td><td>Ja</td><td>Ja, de actuele voorbereiding</td></tr>" +
          "<tr><td><code>presentatierichtlijnen.md</code></td><td>Nee</td><td>Onbekend, de inhoud ontbreekt</td></tr>" +
          "<tr><td><code>bord.md</code></td><td>Ja</td><td>Ja, het bord dat je bijwerkt</td></tr>" +
          "</table></div>" +
          "<p>De les zegt ook dat datum, tijd en plaats van de definitieve presentatie nog niet bevestigd zijn. Dat is een open punt, geen ontbrekende taak.</p>" +
          '<p><a class="btn-download" href="downloads/lesnotitiesPresentatie.md" download>⬇ Download lesnotitiesPresentatie.md</a></p>',
        success:
          "Je kunt de dubbele taak aanwijzen, de dode link benoemen en zeggen welke presentatiegegevens niet bevestigd zijn. Je hebt nog niets gewijzigd.",
        xp: 10,
        badge: { id: "ch6-les-gelezen", label: "Les en valkuilen benoemd", icon: "📖" },
        items: [
          {
            type: "number",
            q: "Hoeveel expliciete taken bevat de les?",
            answer: 3,
            ok: "Juist. De les bevat drie genummerde taken.",
            no: "Nog niet. Tel de taken onder «Wat je moet doen»."
          },
          {
            type: "single",
            q: "Welke taak bestaat al in je vault?",
            options: [
              "Lees de feedback op je eigen voorstel.",
              "Maak per dia een spreeknotitie van maximaal vijf steekwoorden.",
              "Oefen de volledige presentatie minstens één keer met een timer."
            ],
            correct: 0,
            ok: "Juist. Die taak staat al in To-do.md en in bord.md.",
            no: "Nog niet. Vergelijk de taken met To-do.md en bord.md."
          },
          {
            type: "single",
            q: "Welke verwijzing wijst naar een bestand dat niet bestaat?",
            options: [
              "presentatierichtlijnen.md",
              "lesnotities.md",
              "voorbereiding/overlegVoorbereiding.md"
            ],
            correct: 0,
            ok: "Juist. Dat bestand staat niet in de vault en de les levert de inhoud niet.",
            no: "Nog niet. Test elke verwijzing met de bestandszoeker of met ls."
          },
          {
            type: "single",
            q: "Welke presentatiegegevens zijn niet bevestigd?",
            options: [
              "Datum, tijd en plaats van de definitieve presentatie.",
              "Het lokaal van het feedbackoverleg.",
              "De deadline van de spreeknotitie."
            ],
            correct: 0,
            ok: "Juist. Dat is een open punt, geen taak.",
            no: "Nog niet. Lees de sectie «Afspraak» in de les."
          },
          { type: "selfcheck", text: "Ik heb de dubbele taak, de dode link en het open punt genoteerd zonder iets te wijzigen." }
        ]
      },
      {
        title: "Verdeel de rollen en de bestanden",
        learn:
          "Bij een grotere opdracht splits je het werk in <strong>deelresultaten</strong>. Elk deelresultaat krijgt een uitvoerder, een toegelaten bestand en een criterium. Zo weet je achteraf wie wat mocht doen.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Deelresultaat</th><th>Uitvoerder</th><th>Toegelaten bestand</th><th>Criterium</th></tr>" +
          "<tr><td>Studiefiche met de lesinhoud en taken</td><td>Uitvoerende agent</td><td><code>studiefichePresentatie.md</code> (nieuw)</td><td>Elke taak en deadline komt uit de les.</td></tr>" +
          "<tr><td>Bord bijwerken</td><td>Uitvoerende agent</td><td><code>bord.md</code> (bestaand)</td><td>Elke taak staat hoogstens één keer in het bord.</td></tr>" +
          "<tr><td>Links voorstellen</td><td>Uitvoerende agent</td><td>Sectie in de studiefiche</td><td>Elke link bestaat en is relevant.</td></tr>" +
          "<tr><td>Onafhankelijke review</td><td>Reviewer-subagent</td><td>Geen, alleen lezen</td><td>Elke bevinding heeft een vindplaats en een herstelvoorstel.</td></tr>" +
          "<tr><td>Beslissing en eindcontrole</td><td>Jij</td><td>Alle bestanden</td><td>Je kunt elke correctie aan de bron koppelen.</td></tr>" +
          "</table></div>" +
          "<p>De agent mag <strong>niet</strong> aan <code>To-do.md</code>, <code>agenda.md</code>, <code>lesnotities.md</code> of <code>lesnotitiesPresentatie.md</code> komen. <code>To-do.md</code> leest hij alleen om dubbels te herkennen.</p>" +
          fig(SVG_DECOMPOSE, "Eén les levert drie deelresultaten; de reviewer leest alleen en jij beslist."),
        success:
          "Je kunt twee schrijfbare bestanden aanwijzen en per deelresultaat één toetsbaar criterium noemen. Je kunt uitleggen waarom de reviewer niets schrijft.",
        xp: 10,
        badge: { id: "ch6-rollen", label: "Rollen afgebakend", icon: "🧩" },
        items: [
          {
            type: "multi",
            q: "Welke bestanden mag de uitvoerende agent wijzigen?",
            options: [
              "studiefichePresentatie.md",
              "bord.md",
              "To-do.md",
              "lesnotitiesPresentatie.md",
              "agenda.md"
            ],
            correct: [0, 1],
            ok: "Juist. Alleen de studiefiche en het bord zijn schrijfbaar.",
            no: "Nog niet. To-do.md, lesnotitiesPresentatie.md en agenda.md zijn alleen lezen."
          },
          {
            type: "single",
            q: "Waarom schrijft de reviewer niets?",
            options: [
              "Zo blijft de review onafhankelijk en kan hij het werk niet verdedigen.",
              "Omdat hij geen toegang heeft tot de bron.",
              "Omdat de agent de correcties al heeft uitgevoerd."
            ],
            correct: 0,
            ok: "Juist. Een reviewer die zelf corrigeert, verliest zijn onafhankelijkheid.",
            no: "Nog niet. Denk aan het verschil tussen uitvoeren en beoordelen."
          },
          { type: "selfcheck", text: "Ik kan per deelresultaat een uitvoerder, een bestand en een criterium noemen." }
        ]
      },
      {
        title: "Schrijf de uitvoeringsprompt",
        learn:
          "Een goede uitvoeringsprompt bevat meer dan een doel. Ze legt ook vast welke context telt, welke bestanden gewijzigd mogen worden en waaraan elk deelresultaat moet voldoen.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Bouwsteen</th><th>Wat leg je vast?</th></tr>" +
          "<tr><td>Rol</td><td>Een uitvoerende agent in deze vault, geen onderzoeker en geen reviewer.</td></tr>" +
          "<tr><td>Doel</td><td>De les verwerken in een studiefiche en het bord bijwerken.</td></tr>" +
          "<tr><td>Context</td><td><code>lesnotitiesPresentatie.md</code> als enige inhoudelijke bron, <code>bord.md</code> voor bestaande taken, <code>To-do.md</code> alleen lezen.</td></tr>" +
          "<tr><td>Toegelaten wijzigingen</td><td><code>studiefichePresentatie.md</code> aanmaken en <code>bord.md</code> wijzigen.</td></tr>" +
          "<tr><td>Criteria per resultaat</td><td>Taken één keer, deadlines letterlijk, geen onbevestigde gegevens, alleen bestaande en relevante links.</td></tr>" +
          "<tr><td>Werkwijze</td><td>Eerst een plan tonen, dan pas schrijven.</td></tr>" +
          "<tr><td>Stopvoorwaarde</td><td>Stop en meld het als een bestand buiten de lijst nodig is.</td></tr>" +
          "<tr><td>Voorbeelden</td><td>Eén goede bordregel en één dubbel dat hij moet vermijden.</td></tr>" +
          "</table></div>" +
          fig(SVG_PROMPT, "Acht bouwstenen die samen een toetsbare uitvoeringsprompt vormen.") +
          "<p>Maak <code>uitvoeringsPrompt.md</code> in de vault en vul de bouwstenen in. Gebruik dit skelet en vervang de delen tussen vierkante haken.</p>" +
          cb(UITVOERINGS_SKELET) +
          "<p>Een volledig uitgewerkt voorbeeld staat in de download. Vergelijk het met je eigen prompt en niet omgekeerd: jouw prompt moet bij jouw vault passen.</p>" +
          '<p><a class="btn-download" href="downloads/voorbeeldUitvoeringsPrompt.md" download>⬇ Download voorbeeldUitvoeringsPrompt.md</a></p>' +
          "<p>Leg de prompt vast vóór je de agent start. Zo bevat de latere diff van het agentresultaat alleen de bestanden die de agent mocht wijzigen.</p>" +
          cb("git add uitvoeringsPrompt.md\ngit commit -m \"Ch6: uitvoeringsprompt\""),
        success:
          "Een medestudent kan in jouw prompt de rol, de bron, de twee toegelaten bestanden, minstens één criterium per resultaat en de stopvoorwaarde aanwijzen. De prompt staat in een eigen commit. Staat er alleen een doel, dan is de prompt nog niet klaar.",
        xp: 10,
        badge: { id: "ch6-uitvoeringsprompt", label: "Uitvoeringsprompt geschreven", icon: "🎯" },
        items: [
          {
            type: "single",
            q: "Welke bouwsteen zegt wat de agent moet doen als hij een bestand buiten de lijst nodig heeft?",
            options: ["De stopvoorwaarde", "De rol", "Het voorbeeld"],
            correct: 0,
            ok: "Juist. De stopvoorwaarde verplicht hem te stoppen en te melden.",
            no: "Nog niet. Zoek de bouwsteen over stoppen en melden."
          },
          {
            type: "multi",
            q: "Wat moet zeker in je uitvoeringsprompt staan?",
            options: [
              "De rol en het doel",
              "De context met één inhoudelijke bron",
              "De twee toegelaten bestanden",
              "Minstens één criterium per resultaat",
              "De volledige inhoud van je hele vault"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Meer context is niet automatisch beter; de volledige vault hoort er niet bij.",
            no: "Nog niet. De volledige vault is te veel context; de andere vier horen er wel in."
          },
          { type: "selfcheck", text: "Ik heb uitvoeringsPrompt.md ingevuld en in een eigen commit vastgelegd." }
        ]
      },
      {
        title: "Laat de agent eerst plannen en dan uitvoeren",
        learn:
          "Het plan is het goedkoopste controlepunt. Je ziet dubbels en dode links vóór er iets geschreven is. Geef de uitvoering pas vrij in een apart bericht.",
        do:
          "<p>Start een nieuwe lokale Codex-sessie voor <code>miniVaultOefening</code>, in de Codex-zijbalk van VS Code of als External Agent in Zed. Gebruik de modus voor alleen lezen uit Ch5. Is die modus in je editor niet verifieerbaar, gebruik de CLI-route in de geïntegreerde terminal. Geef de prompt uit <code>uitvoeringsPrompt.md</code> en vraag eerst het plan.</p>" +
          "<p>Controleer het plan vóór je goedkeurt:</p>" +
          "<ul>" +
          "<li>Noemt hij de dubbele taak en slaat hij ze over?</li>" +
          "<li>Noemt hij de dode link en stelt hij voor om ze niet over te nemen?</li>" +
          "<li>Blijft hij binnen de twee toegelaten bestanden?</li>" +
          "<li>Gebruikt hij <code>lesnotitiesPresentatie.md</code> als inhoudelijke bron?</li>" +
          "</ul>" +
          "<p>Kies pas na je controle een modus die binnen de workspace mag schrijven. Stuur in een tweede bericht dat de agent het beoordeelde plan mag uitvoeren en alleen <code>bord.md</code> en <code>studiefichePresentatie.md</code> mag wijzigen. Weiger verzoeken om ruimere rechten. Bekijk na de uitvoering in de geïntegreerde terminal wat er veranderd is.</p>" +
          cb("git status --short\ngit diff --stat\ngit diff -- bord.md") +
          "<p><code>studiefichePresentatie.md</code> is nieuw en staat nog niet in Git. <code>git diff</code> toont dat bestand dus niet. Open het rechtstreeks in je editor. <code>git diff -- bord.md</code> toont de regels die in het bord zijn toegevoegd of verwijderd.</p>" +
          '<div class="block warn"><h3>Werk je zonder agentaccount?</h3><p>Zet dan zelf de studiefiche en het bord uit de bijlage van het voorbeeldreviewverslag in je oefenkopie. Sla de voorbeeldwijziging aan <code>To-do.md</code> over. Laat de fouten in de twee oefenbestanden staan voor de review en noteer dat je de uitvoer hebt nagebootst.</p>' +
          '<p><a class="btn-download" href="downloads/voorbeeldReview.md" download>⬇ Download voorbeeldReview.md</a></p></div>',
        success:
          "Alleen <code>studiefichePresentatie.md</code> en <code>bord.md</code> zijn gewijzigd. Is er een bestand buiten de lijst gewijzigd, noteer dat als bevinding voor de review; corrigeer het nog niet. Het plan noemde minstens één risico uit de les. Je kunt de nieuwe studiefiche openen en de gewijzigde bordregels aanwijzen.",
        xp: 10,
        badge: { id: "ch6-plan-uitgevoerd", label: "Plan gecontroleerd en uitgevoerd", icon: "🤖" },
        items: [
          {
            type: "multi",
            q: "Wat controleer je in het plan vóór je goedkeurt?",
            options: [
              "Of hij de dubbele taak overslaat",
              "Of hij de dode link niet overneemt",
              "Of hij binnen de twee toegelaten bestanden blijft",
              "Of hij de les als inhoudelijke bron gebruikt",
              "Of hij alle bestanden in de vault bijwerkt"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Hij mag net niet alle bestanden bijwerken.",
            no: "Nog niet. De agent mag alleen de twee toegelaten bestanden wijzigen."
          },
          {
            type: "single",
            q: "Wanneer geef je de uitvoering vrij?",
            options: [
              "In een tweede bericht, nadat je het plan hebt gecontroleerd.",
              "Samen met de eerste prompt, om tijd te sparen.",
              "Pas nadat de reviewer het plan heeft goedgekeurd."
            ],
            correct: 0,
            ok: "Juist. Eerst het plan, dan pas in een apart bericht de uitvoering.",
            no: "Nog niet. Het plan is een apart controlepunt."
          },
          { type: "selfcheck", text: "Ik heb gecontroleerd dat alleen studiefichePresentatie.md en bord.md gewijzigd zijn." }
        ]
      },
      {
        title: "Controleer het eerste resultaat zelf tegen de bron",
        learn:
          "Een eerste resultaat ziet er vaak overtuigend uit. Controleer het toch regel per regel. Gebruik dezelfde criteria die je in de prompt hebt gezet.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Wat controleer je?</th><th>Waar?</th><th>Verwachte uitkomst</th></tr>" +
          "<tr><td>Aantal taken</td><td>Studiefiche</td><td>Drie expliciete taken, elk één keer</td></tr>" +
          "<tr><td>Deadlines</td><td>Studiefiche</td><td>Twee datums letterlijk, één keer <code>deadline niet vermeld</code></td></tr>" +
          "<tr><td>Onbevestigde gegevens</td><td>Studiefiche</td><td>Geen datum, tijd of plaats voor de definitieve presentatie</td></tr>" +
          "<tr><td>Dubbels</td><td>Bord</td><td>«Lees de feedback» staat één keer</td></tr>" +
          "<tr><td>Verzonnen taken</td><td>Bord</td><td>Elke bordtaak komt uit een les of uit <code>To-do.md</code></td></tr>" +
          "<tr><td>Links</td><td>Studiefiche</td><td>Elk doel bestaat en is relevant</td></tr>" +
          "</table></div>" +
          "<p>Open <code>bord.md</code> in je editor en zoek binnen het bestand naar «Lees de feedback» met <strong>Ctrl+F</strong> of <strong>Cmd+F</strong>. Bekijk hoeveel overeenkomsten in het bord staan. Zoek daarna <code>presentatierichtlijnen.md</code> met de bestandszoeker van je editor. Geen resultaat is hier de verwachte uitkomst.</p>" +
          "<p>macOS en Linux:</p>" +
          cb("grep -n 'Lees de feedback' bord.md\nls presentatierichtlijnen.md") +
          "<p>Windows PowerShell:</p>" +
          cb("Select-String -LiteralPath '.\\bord.md' -Pattern 'Lees de feedback' -SimpleMatch\nTest-Path -LiteralPath '.\\presentatierichtlijnen.md'"),
        success:
          "Je hebt minstens één afwijking zelf gevonden en genoteerd met de vindplaats. Je weet ook wat je zelf niet zeker weet. Dat laatste is precies wat de review straks moet aanvullen.",
        xp: 10,
        badge: { id: "ch6-zelfcontrole", label: "Eerste resultaat gecontroleerd", icon: "🔍" },
        items: [
          {
            type: "number",
            q: "Hoeveel expliciete taken horen er in de studiefiche te staan?",
            answer: 3,
            ok: "Juist. Drie taken, elk één keer.",
            no: "Nog niet. Tel de taken uit de les."
          },
          {
            type: "single",
            q: "Hoe vaak mag «Lees de feedback» in het bord staan?",
            options: ["Één keer", "Twee keer", "Zo vaak als de les ze herhaalt"],
            correct: 0,
            ok: "Juist. Een herhaling in de les maakt van de taak geen nieuwe taak.",
            no: "Nog niet. Elke taak staat hoogstens één keer in het bord."
          },
          {
            type: "single",
            q: "Wat is de verwachte uitkomst voor de oefentaak met timer?",
            options: [
              "Deadline niet vermeld",
              "Vrijdag 11 december 2026 om 17.00 uur",
              "Woensdag 9 december 2026 om 12.00 uur"
            ],
            correct: 0,
            ok: "Juist. De les geeft bij die taak geen deadline.",
            no: "Nog niet. Lees de derde taak in de les."
          },
          {
            type: "single",
            q: "Wat verwacht je als je zoekt naar presentatierichtlijnen.md?",
            options: [
              "Geen resultaat: het bestand bestaat niet.",
              "Een bestand met de richtlijnen.",
              "Een lege notitie die de agent aanmaakte."
            ],
            correct: 0,
            ok: "Juist. Geen resultaat is hier de verwachte uitkomst.",
            no: "Nog niet. De les levert de inhoud van dat bestand niet."
          },
          { type: "selfcheck", text: "Ik heb minstens één afwijking met vindplaats genoteerd en weet wat ik zelf niet zeker weet." }
        ]
      },
      {
        title: "Leg het agentresultaat vast als checkpoint",
        learn:
          "Leg het resultaat vast zoals het is. Corrigeer nu nog niets. Zo krijgt de reviewer een vaste diff en kun je later aantonen wat de review heeft opgeleverd.",
        do:
          cb("git add -A\ngit commit -m \"Ch6: eerste agentresultaat\"\ngit log --oneline -n 2") +
          "<p>Corrigeer nog niets. De review beoordeelt het resultaat zoals het is. De correcties komen in een tweede commit.</p>",
        success:
          "<code>git status</code> is proper. De bovenste commit heet «Ch6: eerste agentresultaat». Je kunt met <code>git show --stat HEAD</code> tonen welke bestanden in dat resultaat zitten.",
        xp: 10,
        badge: { id: "ch6-agentresultaat", label: "Agentresultaat vastgelegd", icon: "💾" },
        items: [
          {
            type: "single",
            q: "Wat doe je met de fouten vóór de review?",
            options: [
              "Ik laat ze staan en leg het resultaat vast zoals het is.",
              "Ik corrigeer ze meteen, zodat de reviewer minder werk heeft.",
              "Ik verwijder de foutieve bestanden."
            ],
            correct: 0,
            ok: "Juist. De reviewer beoordeelt het resultaat zoals het is.",
            no: "Nog niet. Corrigeer pas na de review en na je eigen verificatie."
          },
          {
            type: "single",
            q: "Welke commitboodschap hoort bij dit checkpoint?",
            options: [
              "Ch6: eerste agentresultaat",
              "Ch6: startbestanden toevoegen",
              "Ch6: review verwerken"
            ],
            correct: 0,
            ok: "Juist. Dat is de vaste baseline voor de reviewer.",
            no: "Nog niet. Kijk naar het commitcommando in deze stap."
          },
          { type: "selfcheck", text: "Ik heb het agentresultaat ongewijzigd gecommit en de korte hash genoteerd." }
        ]
      },
      {
        title: "Schrijf de reviewprompt",
        learn:
          "Een <strong>onafhankelijke review</strong> betekent dat de reviewer niet meeschreef aan het resultaat. Hij krijgt alleen de bron, de gewijzigde bestanden, de diff en jouw criteria. Zijn oordeel is een voorstel; jij beslist.",
        do:
          "<p>Open <code>reviewPrompt.md</code> en vul de plaatsen tussen vierkante haken aan. De criteria staan er al in. Controleer of elk criterium toetsbaar is: je moet het aan een bestand of een regel kunnen koppelen.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Criterium</th><th>Toetsbaar omdat je kunt aanwijzen…</th></tr>" +
          "<tr><td>1 · Taken komen uit de bron</td><td>de taakzin in de les en dezelfde taak in de studiefiche</td></tr>" +
          "<tr><td>2 · Deadlines komen uit de bron</td><td>de datum in de les en de overgenomen datum</td></tr>" +
          "<tr><td>3 · Geen onbevestigde gegevens</td><td>de zin die de presentatie onbevestigd noemt</td></tr>" +
          "<tr><td>4 · Geen dubbels in het bord</td><td>twee gelijke regels of het ontbreken daarvan</td></tr>" +
          "<tr><td>5 · Links bestaan en zijn relevant</td><td>het doelbestand en de context waarin de link staat</td></tr>" +
          "<tr><td>6 · Alleen toegelaten bestanden</td><td>de lijst uit <code>git show --stat</code></td></tr>" +
          "</table></div>" +
          "<p>Voeg in de prompt de korte hash van je agentresultaat en de uitvoer van de diff toe. Kan de reviewer zelf Git lezen, verwijs dan naar de commit. Kan hij dat niet, plak de diff in de prompt.</p>" +
          cb(REVIEW_TEMPLATE) +
          '<p><a class="btn-download" href="downloads/reviewPrompt.md" download>⬇ Download reviewPrompt.md</a></p>',
        success:
          "Je prompt zegt dat de reviewer alleen leest, welke bestanden hij beoordeelt, welke zes criteria gelden en welk formaat elke bevinding heeft. Elke bevinding moet een vindplaats en een herstelvoorstel krijgen.",
        xp: 10,
        badge: { id: "ch6-reviewprompt", label: "Reviewprompt geschreven", icon: "📝" },
        items: [
          {
            type: "number",
            q: "Hoeveel criteria bevat de reviewprompt?",
            answer: 6,
            ok: "Juist. Zes toetsbare criteria.",
            no: "Nog niet. Tel de criteria in de template."
          },
          {
            type: "single",
            q: "Wat moet elke bevinding minstens bevatten?",
            options: [
              "Een vindplaats en een herstelvoorstel.",
              "Alleen een algemeen advies.",
              "Een nieuwe versie van het bestand."
            ],
            correct: 0,
            ok: "Juist. Zonder vindplaats kun je niet verifiëren; zonder herstelvoorstel kun je niet uitvoeren.",
            no: "Nog niet. Kijk naar het gevraagde uitvoerformaat."
          },
          {
            type: "single",
            q: "Wat geef je de reviewer mee als hij zelf geen Git kan lezen?",
            options: [
              "De geplakte diff en de korte hash van het agentresultaat.",
              "Alleen de naam van de vault.",
              "De volledige geschiedenis van alle commits."
            ],
            correct: 0,
            ok: "Juist. Zonder diff beoordeelt hij maar een deel van het resultaat.",
            no: "Nog niet. De reviewer heeft de bron, de bestanden en de diff nodig."
          },
          { type: "selfcheck", text: "Ik heb reviewPrompt.md aangevuld met de hash, de diff en de zes criteria." }
        ]
      },
      {
        title: "Laat een subagent onafhankelijk reviewen",
        learn:
          "Gebruik een <strong>subagent</strong> voor de review als jouw Codex-sessie die mogelijkheid aanbiedt. De reviewer krijgt alleen de reviewprompt, de bron en de diff. Het gesprek van de uitvoerende agent gebruik je alleen voor de uitvoering.",
        do:
          "<p>Kun je geen subagent apart begrenzen of ondersteunt jouw editorroute dat niet, open dan een nieuwe lokale Codex-sessie in leesmodus in de editor of via de CLI-route uit Ch5. De reviewer krijgt de bron en de diff als afzonderlijke opdracht. Zonder toegang kun je dezelfde criteria handmatig doorlopen en in je procesbewijs vermelden welke route je volgde.</p>" +
          "<p>Vraag per bevinding:</p>" +
          "<ul>" +
          "<li>de <strong>vindplaats</strong>: bestand, kop en de letterlijke regel;</li>" +
          "<li>het <strong>bewijs</strong> uit de bron;</li>" +
          "<li>een <strong>herstelvoorstel</strong> dat concreet genoeg is om uit te voeren;</li>" +
          "<li>het <strong>criterium</strong> waarop de bevinding berust.</li>" +
          "</ul>" +
          "<p>Bewaar het antwoord als <code>reviewVerslag.md</code>. De reviewer schrijft zelf niets; jij bewaart zijn verslag.</p>" +
          fig(SVG_REVIEW, "De reviewer leest alleen; jij verifieert en beslist daarna."),
        success:
          "<code>reviewVerslag.md</code> bevat per bevinding een vindplaats en een herstelvoorstel. <code>git status --short</code> toont geen wijziging die de reviewer zelf aanbracht. Je kunt het aantal bevindingen en de ernst per bevinding noemen.",
        xp: 10,
        badge: { id: "ch6-review-gedaan", label: "Onafhankelijke review gedaan", icon: "🧐" },
        items: [
          {
            type: "multi",
            q: "Welke velden vraag je per bevinding?",
            options: [
              "De vindplaats",
              "Het bewijs uit de bron",
              "Een herstelvoorstel",
              "Het criterium",
              "Een volledig herschreven bestand"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. De reviewer levert geen herschreven bestand; jij voert de correctie uit.",
            no: "Nog niet. De reviewer beschrijft, maar schrijft geen bestand."
          },
          {
            type: "single",
            q: "Wie bewaart het reviewverslag?",
            options: [
              "Jij bewaart het antwoord als reviewVerslag.md.",
              "De reviewer schrijft het zelf in de vault.",
              "De uitvoerende agent voegt het toe aan de studiefiche."
            ],
            correct: 0,
            ok: "Juist. De reviewer schrijft zelf niets.",
            no: "Nog niet. De reviewer wijzigt geen bestanden."
          },
          { type: "selfcheck", text: "Ik heb reviewVerslag.md bewaard en gecontroleerd dat de reviewer zelf niets wijzigde." }
        ]
      },
      {
        title: "Verifieer elke bevinding zelf",
        learn:
          "Een review kan fouten bevatten. Je neemt geen bevinding over omdat ze overtuigend klinkt. Je controleert ze aan de bron, het bord en de diff.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Stap</th><th>Wat je doet</th></tr>" +
          "<tr><td>1</td><td>Open de vindplaats in het genoemde bestand.</td></tr>" +
          "<tr><td>2</td><td>Zoek de tegenhanger in <code>lesnotitiesPresentatie.md</code> of <code>To-do.md</code>.</td></tr>" +
          "<tr><td>3</td><td>Bekijk de diff van het agentresultaat.</td></tr>" +
          "<tr><td>4</td><td>Noteer: terecht, gedeeltelijk terecht of onterecht.</td></tr>" +
          "</table></div>" +
          cb("git show --stat HEAD\ngit show HEAD -- bord.md") +
          "<p><code>git show --stat HEAD</code> toont welke bestanden in het agentresultaat zitten. <code>git show HEAD -- bord.md</code> toont de wijziging in het bord. Vergelijk die met de vindplaats in het reviewverslag.</p>" +
          "<p>Vergelijk de vorm van je verslag daarna met het voorbeeldreviewverslag. Gebruik dat bestand als voorbeeld van de opbouw, niet als antwoordsleutel: jouw agentresultaat kan andere bevindingen hebben.</p>" +
          '<p><a class="btn-download" href="downloads/voorbeeldReview.md" download>⬇ Download voorbeeldReview.md</a></p>',
        success:
          "Je hebt elke bevinding een eigen oordeel gegeven met bewijs. Je kunt per bevinding zeggen of je ze zelf al had gezien of niet.",
        xp: 10,
        badge: { id: "ch6-bevindingen-geverifieerd", label: "Bevindingen geverifieerd", icon: "✅" },
        items: [
          {
            type: "single",
            q: "Wat doe je met een bevinding die overtuigend klinkt?",
            options: [
              "Ik controleer ze eerst aan de bron, het bord en de diff.",
              "Ik neem ze meteen over.",
              "Ik negeer ze, want de reviewer kan fout zitten."
            ],
            correct: 0,
            ok: "Juist. Een overtuigende review is nog geen bewijs.",
            no: "Nog niet. Je verifieert elke bevinding zelf."
          },
          {
            type: "multi",
            q: "Welke stappen horen bij het verifiëren van een bevinding?",
            options: [
              "De vindplaats openen",
              "De tegenhanger in de bron zoeken",
              "De diff van het agentresultaat bekijken",
              "Een oordeel noteren: terecht, gedeeltelijk of onterecht",
              "De bevinding meteen uitvoeren zonder oordeel"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Eerst oordelen, daarna pas beslissen en uitvoeren.",
            no: "Nog niet. Uitvoeren komt pas na je oordeel en beslissing."
          },
          { type: "selfcheck", text: "Ik heb elke bevinding een eigen oordeel met bewijs gegeven." }
        ]
      },
      {
        title: "Beslis en voer de correcties uit",
        learn:
          "Maak een beslissingstabel. Niet elke suggestie is een correctie. Een afgewezen bevinding is geen fout van de reviewer: je onderbouwt ze met de bron.",
        do:
          "<p>Vul een beslissingstabel in. Gebruik dit sjabloon.</p>" +
          cb(BESLISSING_TABEL) +
          "<p>Voer de correcties uit. Dat mag manueel of met een nieuwe, eng afgebakende agentopdracht. Geef die agent alleen de aanvaarde correcties en dezelfde twee bestanden. Wil je een bestand terugzetten naar de toestand vóór het agentresultaat, gebruik dan Git met de vorige commit als bron.</p>" +
          cb("git restore --source=HEAD~1 -- To-do.md\ngit diff HEAD~1 -- To-do.md") +
          "<p>Controleer na elke correctie opnieuw de diff. Een correctie mag geen nieuwe afwijking invoeren.</p>" +
          "<p>Een uitgewerkt voorbeeld van de beslissing en het gecorrigeerde resultaat staat in de download.</p>" +
          '<p><a class="btn-download" href="downloads/voorbeeldCorrectie.md" download>⬇ Download voorbeeldCorrectie.md</a></p>',
        success:
          "Elke aanvaarde bevinding is uitgevoerd. Elke afgewezen bevinding heeft een reden die je aan de bron kunt uitleggen. Vergelijk een hersteld bestand met de commit van vóór de agentwijziging. Tegenover de laatste commit kan Git het herstel nog als wijziging tonen.",
        xp: 10,
        badge: { id: "ch6-correcties", label: "Beslist en gecorrigeerd", icon: "🛠️" },
        items: [
          {
            type: "single",
            q: "Wat doe je met een afgewezen bevinding?",
            options: [
              "Ik noteer «niet toegepast» met een reden die ik aan de bron kan uitleggen.",
              "Ik voer ze toch uit om de reviewer tevreden te stellen.",
              "Ik verwijder ze uit het reviewverslag."
            ],
            correct: 0,
            ok: "Juist. Een afwijzing onderbouw je met de bron.",
            no: "Nog niet. Je past niets aan op basis van een onbewezen claim."
          },
          {
            type: "single",
            q: "Hoe zet je een bestand terug naar de toestand vóór het agentresultaat?",
            options: [
              "Met git restore --source=HEAD~1 -- <bestand>",
              "Door het bestand te verwijderen en opnieuw aan te maken.",
              "Door de hele vault te resetten."
            ],
            correct: 0,
            ok: "Juist. De vorige commit is dan je bron.",
            no: "Nog niet. Gebruik Git met de vorige commit als bron."
          },
          { type: "selfcheck", text: "Ik heb elke aanvaarde bevinding uitgevoerd en elke afwijzing met een reden genoteerd." }
        ]
      },
      {
        title: "Toon het eindresultaat en werk je procesbewijs bij",
        learn:
          "Bekijk de volledige wijziging. <code>git show --stat HEAD</code> toont het agentresultaat. <code>git diff HEAD</code> toont de correcties die je nu nog niet hebt gecommit. Daarna open je de studiefiche en het bord en test je de links.",
        do:
          cb("git show --stat HEAD\ngit diff HEAD") +
          "<p>Vul <code>procesbewijs.md</code> aan:</p>" +
          cb(PROCESBEWIJS_TEMPLATE) +
          "<p>Leg daarna de correctie vast.</p>" +
          cb("git add -A\ngit commit -m \"Ch6: review verwerken\""),
        success:
          "Je kunt de uitvoeringsprompt, de reviewprompt, het reviewverslag en de einddiff tonen. Je kunt één bevinding aanwijzen die je zelf hebt geverifieerd en uitleggen waarom je ze wel of niet hebt verwerkt. De vault bevat <code>bord.md</code> met de kolommen Te doen, Bezig en Klaar.",
        xp: 10,
        badge: { id: "ch6-procesbewijs", label: "Procesbewijs bijgewerkt", icon: "📋" },
        items: [
          {
            type: "single",
            q: "Welke opdracht toont de correcties die je nog niet hebt gecommit?",
            options: ["git diff HEAD", "git show --stat HEAD", "git log --oneline"],
            correct: 0,
            ok: "Juist. git diff HEAD toont je nog niet gecommitte correcties.",
            no: "Nog niet. git show --stat toont het agentresultaat, niet je nieuwe correcties."
          },
          {
            type: "multi",
            q: "Wat kun je aan het einde tonen?",
            options: [
              "De uitvoeringsprompt",
              "De reviewprompt",
              "Het reviewverslag",
              "De einddiff",
              "Alleen de eerste commit"
            ],
            correct: [0, 1, 2, 3],
            ok: "Juist. Die vier samen vormen je bewijs.",
            no: "Nog niet. Je toont de prompt, de review, het verslag en de einddiff."
          },
          { type: "selfcheck", text: "Ik heb procesbewijs.md aangevuld en de correctie gecommit." }
        ]
      },
      {
        title: "Verdieping · Van lokale agent naar pull request",
        learn:
          "Een lokale Git-commit, een push en een pull request zijn drie verschillende handelingen. Je laat de agent op een eigen branch werken, controleert de diff en geeft apart toestemming voor de push en de concept-pull-request.",
        do:
          "<p>Volg in het laatste uur van week 10 het GitHub-leerpad. Je gebruikt Codex CLI of Claude Code in een aparte oefenrepo. Je laat de agent op een eigen branch werken, controleert de diff en geeft apart toestemming voor de push en de concept-pull-request. Daarna review je de wijziging in duo's. Doe de voorbereiding uit dat leerpad vóór de les. Zonder live toegang kun je de workflow lokaal oefenen.</p>" +
          '<p><a class="btn-download" href="downloads/githubOefenrepo.zip" download>⬇ Download githubOefenrepo.zip</a></p>' +
          "<h3>Als een opdracht anders loopt</h3>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Situatie</th><th>Wat controleer je?</th></tr>" +
          "<tr><td>De agent wijzigt een bestand buiten de lijst.</td><td>Bekijk <code>git status --short</code>. Zet het bestand terug met <code>git restore &lt;bestand&gt;</code> zolang je het agentresultaat nog niet hebt gecommit. Is het al gecommit, gebruik dan <code>git restore --source=HEAD~1 -- &lt;bestand&gt;</code>. Herhaal de prompt met de toegelaten bestanden expliciet.</td></tr>" +
          "<tr><td>De agent voegt een dubbele taak toe.</td><td>Wijs de bestaande regel aan en vraag om de nieuwe regel te verwijderen. Controleer daarna het volledige bord.</td></tr>" +
          "<tr><td>De agent verzint een datum of lokaal.</td><td>Zoek de bewering in de bron. Ontbreekt ze, verwijder ze en noteer het open punt.</td></tr>" +
          "<tr><td>De reviewer vindt niets.</td><td>Controleer of je de diff echt hebt meegegeven en of elk criterium toetsbaar is. Vraag anders per criterium een expliciet oordeel.</td></tr>" +
          "<tr><td>De reviewer geeft een onterechte bevinding.</td><td>Verwijs naar de bronregel en noteer «niet toegepast» met reden. Pas niets aan op basis van een onbewezen claim.</td></tr>" +
          "<tr><td>Een voorgestelde link bestaat niet.</td><td>Test het doel met <code>ls</code> of <code>Test-Path</code>. Verwijder de link. Maak alleen een nieuwe notitie als de bron de inhoud levert.</td></tr>" +
          "<tr><td>De subagent is niet beschikbaar.</td><td>Voer de review zelf uit met dezelfde criteria en hetzelfde uitvoerformaat. Noteer in <code>procesbewijs.md</code> dat je zelf hebt gereviewd.</td></tr>" +
          "<tr><td>De diff is te groot of wijst naar de verkeerde commit.</td><td>Controleer <code>git log --oneline</code> en <code>git show --stat</code>. Herbegin vanaf het checkpoint als de baseline niet klopt.</td></tr>" +
          "<tr><td>Je hebt per ongeluk het agentresultaat al gecorrigeerd vóór de review.</td><td>Vergelijk met het checkpoint en leg vast welke regels je zelf al had aangepast. De review beoordeelt dan de rest.</td></tr>" +
          "</table></div>",
        success:
          "Je kunt uitleggen welke stap lokaal bleef, wanneer de branch online kwam en wie het besluit over opname nam. Je hebt de push en de concept-pull-request elk apart vrijgegeven.",
        xp: 10,
        badge: { id: "ch6-pull-request", label: "Pull-requestflow geoefend", icon: "🔀" },
        items: [
          {
            type: "multi",
            q: "Welke externe acties geef je elk apart vrij?",
            options: [
              "De push naar de werkbranch",
              "De concept-pull-request naar main",
              "Het lokaal aanmaken van een branch",
              "Het lokaal bekijken van de diff"
            ],
            correct: [0, 1],
            ok: "Juist. Push en pull request zijn twee aparte externe handelingen.",
            no: "Nog niet. Lokaal werk en online publicatie zijn verschillend."
          },
          {
            type: "single",
            q: "Wat doe je als de reviewer een onterechte bevinding geeft?",
            options: [
              "Ik verwijs naar de bronregel en noteer «niet toegepast» met reden.",
              "Ik pas de bron aan zodat de bevinding klopt.",
              "Ik verwijder de bevinding uit het verslag."
            ],
            correct: 0,
            ok: "Juist. Je past niets aan op basis van een onbewezen claim.",
            no: "Nog niet. Je onderbouwt de afwijzing met de bron."
          },
          { type: "selfcheck", text: "Ik heb de GitHub-workflow lokaal geoefend of de voorbereiding uit het leerpad afgerond." }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De reviewmeester",
      intro: "Zet de uitvoering en de review in de juiste volgorde, koppel de rollen en verdedig waarom een aparte reviewer nodig is. Versla de baas en word Reviewmeester.",
      xp: 25,
      badge: { id: "ch6-baas", label: "Reviewmeester", icon: "🔍" },
      items: [
        {
          type: "order",
          q: "Zet de volledige werkstroom in de juiste volgorde.",
          items: [
            "Schrijf de reviewprompt",
            "Lees de nieuwe les en benoem de deelresultaten",
            "Controleer het eerste resultaat zelf tegen de bron",
            "Verdeel de rollen en de bestanden",
            "Laat de agent eerst plannen en dan uitvoeren",
            "Verifieer elke bevinding zelf",
            "Laat een subagent onafhankelijk reviewen",
            "Schrijf de uitvoeringsprompt",
            "Beslis en voer de correcties uit"
          ],
          correct: [1, 3, 7, 4, 2, 0, 6, 5, 8],
          hint: "Eerst de les en de rollen, dan de uitvoeringsprompt, plannen, uitvoeren, zelf controleren, reviewen, verifiëren en ten slotte beslissen.",
          ok: "Juist. Je scheidt uitvoering en review en verifieert elke bevinding zelf.",
          no: "Nog niet. De reviewprompt komt pas nadat het eerste resultaat is gecontroleerd."
        },
        {
          type: "match",
          q: "Koppel elke rol aan de verantwoordelijkheid.",
          left: ["Uitvoerende agent", "Reviewer", "Jij", "Bron"],
          right: [
            "Maakt het eerste resultaat volgens de opdracht",
            "Bepaalt wat als bevestigde informatie telt",
            "Controleert onafhankelijk en meldt bevindingen",
            "Verifieert elke bevinding en beslist wat meegaat"
          ],
          correct: [0, 2, 3, 1],
          hint: "De agent voert uit, de reviewer controleert onafhankelijk, jij beslist en de bron bepaalt de feiten.",
          ok: "Juist. Uitvoeren, reviewen, beslissen en bron zijn vier verschillende rollen.",
          no: "Nog niet. De reviewer doet niet de uitvoering en jij neemt niet blind elke bevinding over."
        },
        {
          type: "single",
          q: "Waarom laat je een aparte reviewer naar het resultaat kijken?",
          options: [
            "Een onafhankelijke blik vangt fouten die de uitvoerende agent of jijzelf mist.",
            "De reviewer voert de opdracht sneller opnieuw uit.",
            "De reviewer vervangt de broncontrole."
          ],
          correct: 0,
          hint: "De winst zit in een andere blik, niet in snelheid of in het vervangen van de bron.",
          ok: "Juist. Een aparte reviewer verhoogt de kans dat je een fout of ontbrekend bewijs opmerkt.",
          no: "Nog niet. De reviewer is een extra controlelaag; de bron blijft de ultieme referentie."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Open je vault en toon je bewijs. Controleer daarna de beslissingen en de einddiff.</p>' +
        "<p>Je kunt de uitvoeringsprompt, de reviewprompt, het reviewverslag en de einddiff tonen. Je kunt één bevinding aanwijzen die je zelf hebt geverifieerd en uitleggen waarom je ze wel of niet hebt verwerkt. De vault bevat <code>bord.md</code> met de kolommen Te doen, Bezig en Klaar.</p>" +
        fig(SVG_REVIEW, "Van bron en diff naar een onderbouwde beslissing en correctie."),
      xp: 50,
      badge: { id: "ch6-meester", label: "Reviewmeester", icon: "🏆" },
      completionHtml:
        "<p>Je hebt de volledige cyclus doorlopen: uitvoeren, zelf controleren, onafhankelijk laten reviewen, verifiëren en beslissen.</p>" +
        "<p>In Ch7 pas je dezelfde controle toe op je eigen vakken. In Ch8 gebruik je het bord als vaste afspraak in je persoonlijke AGENTS-repo.</p>",
      items: [
        {
          type: "multi",
          q: "Welke documenten kun je aan het einde tonen?",
          options: [
            "De uitvoeringsprompt",
            "De reviewprompt",
            "Het reviewverslag",
            "De einddiff",
            "Alleen de eerste commit"
          ],
          correct: [0, 1, 2, 3],
          ok: "Juist. Die vier samen vormen je bewijs.",
          no: "Nog niet. Je toont de prompt, de review, het verslag en de einddiff."
        },
        {
          type: "single",
          q: "Wat is de rol van de reviewer?",
          options: [
            "Hij leest alleen en geeft per bevinding een vindplaats en herstelvoorstel.",
            "Hij voert de correcties zelf uit.",
            "Hij beslist welke bevindingen meegaan."
          ],
          correct: 0,
          ok: "Juist. De reviewer adviseert; jij verifieert en beslist.",
          no: "Nog niet. De reviewer wijzigt niets en beslist niet."
        },
        {
          type: "single",
          q: "Welke kolommen bevat het bord?",
          options: [
            "Te doen, Bezig en Klaar",
            "Open, Gesloten en Archief",
            "Vandaag, Morgen en Later"
          ],
          correct: 0,
          ok: "Juist. Dat zijn de drie kolommen van het Kanban-bord.",
          no: "Nog niet. Kijk naar de koppen in bord.md."
        },
        {
          type: "single",
          q: "Wat doe je met een bevinding die je zelf al had gezien?",
          options: [
            "Ik noteer dat en neem ze mee in mijn beslissing met bewijs.",
            "Ik verwijder ze uit het verslag.",
            "Ik doe alsof de reviewer ze als eerste vond."
          ],
          correct: 0,
          ok: "Juist. Je kunt per bevinding zeggen of je ze zelf al had gezien.",
          no: "Nog niet. Je noteert je eigen observatie eerlijk in het procesbewijs."
        },
        { type: "selfcheck", text: "Ik heb de uitvoeringsprompt, de reviewprompt, het reviewverslag en de einddiff gecontroleerd." }
      ]
    }
  };
})();
