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


  var BESLISSING_TABEL =
    "## Beslissing\n" +
    "\n" +
    "| Bevinding | Beslissing | Reden (bronzin) |\n" +
    "| --- | --- | --- |\n" +
    "| R1 | Toegepast | ... |";

  // Een item is tekst, of [tekst, codeblok]. Een codeblok komt onder de lijst,
  // en de nummering loopt daarna verder (zo erft het blok geen inline-code-opmaak).
  function opdracht(items, offline) {
    var html = '<div class="block note"><h3>Opdracht</h3>';
    var open = false;
    items.forEach(function (it, i) {
      var text = Array.isArray(it) ? it[0] : it;
      if (!open) { html += '<ol start="' + (i + 1) + '">'; open = true; }
      html += "<li>" + text + "</li>";
      if (Array.isArray(it)) { html += "</ol>" + it[1]; open = false; }
    });
    if (open) { html += "</ol>"; }
    if (offline) {
      html += '<p class="field-help"><strong>Oefenroute</strong> (zonder agentaccount): ' + offline + "</p>";
    }
    return html + "</div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }
  function dl(file) {
    return '<a class="btn-download" href="downloads/' + file + '" download>⬇ ' + file + "</a> ";
  }
  function tabel(rows) {
    return '<div class="table-wrap"><table>' + rows.map(function (r, i) {
      var tag = i === 0 ? "th" : "td";
      return "<tr>" + r.map(function (c) { return "<" + tag + ">" + c + "</" + tag + ">"; }).join("") + "</tr>";
    }).join("") + "</table></div>";
  }

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 190" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in twee weken</title>
  <desc id="rmDesc">Week 9 omvat stap 1 tot 5: startbestanden, valkuilen zoeken, uitvoeringsprompt, plan en uitvoering, controle. Week 10 omvat stap 6 en 7: review en beslissing, en daarna de uitdaging.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="185" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 9 · Laten uitvoeren</text>
  <text x="185" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–5</text>
  <text x="185" y="112" text-anchor="middle" font-size="13" fill="#14232b">Prompt schrijven, plan nakijken</text>
  <text x="185" y="132" text-anchor="middle" font-size="13" fill="#14232b">Resultaat controleren en vastleggen</text>
  <rect x="410" y="30" width="330" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="575" y="60" text-anchor="middle" font-size="16" font-weight="700" fill="#0f766e">Week 10 · Laten reviewen</text>
  <text x="575" y="86" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 6–7 en de uitdaging</text>
  <text x="575" y="112" text-anchor="middle" font-size="13" fill="#14232b">Een reviewer leest, jij beslist</text>
  <text x="575" y="132" text-anchor="middle" font-size="13" fill="#14232b">Uitdaging: de reviewer die te zeker is</text>
  <line x1="350" y1="95" x2="408" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <text x="380" y="180" text-anchor="middle" font-size="13" fill="#4a5c66">De uitvoerder schrijft, de reviewer leest, jij beslist.</text>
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
    mission: "Laat één agent uitvoeren en een tweede agent reviewen, en prik in vijftien minuten een reviewverslag door.",
    objectives: [
      "Schrijf een uitvoeringsprompt met toetsbare criteria.",
      "Laat een reviewer onafhankelijk nakijken.",
      "Beslis zelf welke bevindingen kloppen, met de bronzin als bewijs."
    ],
    intro: {
      eyebrow: "Hoofdstuk 6 · Elektronica-ICT · eerste jaar",
      title: "Geavanceerd prompten en review organiseren",
      lead:
        "Je agent levert een nette studiefiche en een bijgewerkt bord. Het ziet er verzorgd uit, maar staat er een taak dubbel? Klopt die deadline? Bestaat die link? Een tweede agent laten nakijken helpt, maar die klinkt even overtuigend en kan zich ook vergissen.",
      body:
        "<p>In dit hoofdstuk laat je één agent <strong>uitvoeren</strong>, een tweede agent <strong>reviewen</strong>, en beslis <strong>jij</strong> wat er meegaat. Je werkt in <code>miniVaultOefening</code>, de oefenvault uit Ch2 die sinds Ch3 onder Git staat.</p>" +
        '<div class="block note"><h3>Wat je aan het eind kunt</h3>' +
        "<p>In vijftien minuten een reviewverslag doorprikken: zien welke bevindingen kloppen, welke niet, en welke fout de reviewer zelf miste. Je houdt twee herbruikbare prompts over, <code>uitvoeringsPrompt.md</code> en <code>reviewPrompt.md</code>, voor Ch7 en Ch8.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Zeven stappen</strong> over twee weken en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Elke stap begint met een <strong>opdracht</strong>. Zonder agentaccount volg je de <strong>oefenroute</strong> met voorbeeldbestanden.</li>" +
        "<li>Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Week 9: laten uitvoeren en zelf controleren. Week 10: laten reviewen, beslissen en de uitdaging.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        tabel([
          ["Verstreken tijd", "Week 9", "Week 10"],
          ["0–30 min", "Stap 1 · Startbestanden en checkpoint", "Stap 6 · Reviewprompt invullen"],
          ["30–60 min", "Stap 2 · Valkuilen zoeken", "Stap 6 · Review laten uitvoeren"],
          ["60–120 min", "Stap 3 · Uitvoeringsprompt schrijven", "Stap 7 · Verifiëren en beslissen"],
          ["120–135 min", "Pauze", "Pauze"],
          ["135–190 min", "Stap 4 · Plan nakijken en uitvoeren", "Uitdaging en nabespreking"],
          ["190–240 min", "Stap 5 · Controleren en vastleggen", "Verdieping · GitHub-leerpad"]
        ]) + "</details>"
    },
    steps: [
      {
        title: "Zet de startbestanden klaar",
        learn: "Een checkpoint geeft je een baseline: straks zie je met één diff precies wat de agent veranderde.",
        do:
          opdracht([
            "Open de hoofdmap van <code>miniVaultOefening</code> in VS Code of Zed en open de geïntegreerde terminal.",
            "Typ <code>git status --short</code> en controleer dat er geen uitvoer is. Zie je wijzigingen, commit die eerst.",
            "Download de drie startbestanden en zet ze in de hoofdmap van de vault, naast <code>lesnotities.md</code>:<p>" +
              dl("lesnotitiesPresentatie.md") + dl("bord.md") + dl("reviewPrompt.md") + "</p>",
            ["Leg ze vast als checkpoint:",
              cb("git add lesnotitiesPresentatie.md bord.md reviewPrompt.md\ngit commit -m \"Ch6: startbestanden toevoegen\"")]
          ]) +
          uitleg("Waarom een checkpoint?",
            "<p>De reviewer krijgt straks dezelfde diff als jij. Zonder baseline weet niemand welke regels de agent toevoegde en welke er al stonden. <code>reviewPrompt.md</code> is nog een template; je vult hem in week 10 in.</p>"),
        success: "<code>git status --short</code> geeft geen uitvoer en <code>git log --oneline -n 1</code> toont «Ch6: startbestanden toevoegen».",
        xp: 10,
        badge: { id: "ch6-checkpoint", label: "Baseline gezet", icon: "📍" },
        items: [
          { type: "selfcheck", text: "Mijn bovenste commit heet «Ch6: startbestanden toevoegen» en git status is proper." }
        ]
      },
      {
        title: "Lees de les en zoek de drie valkuilen",
        learn: "Wie de valkuilen vooraf kent, kan ze in de prompt voorkomen en in het resultaat terugvinden.",
        do:
          opdracht([
            "Open <code>lesnotitiesPresentatie.md</code> en lees de sectie <strong>Wat je moet doen</strong>.",
            "Zoek met <strong>Ctrl+Shift+F</strong> (macOS: <strong>Cmd+Shift+F</strong>) naar <code>Lees de feedback</code>. In welke bestanden staat die taak al?",
            "Klik in de preview van de les op elke link onder <strong>Nuttige verwijzingen</strong>. Welke opent niets?",
            "Lees de sectie <strong>Afspraak</strong>. Welke gegevens zijn nog niet bevestigd?"
          ]) +
          '<p class="field-help">Je wijzigt in deze stap nog niets.</p>',
        success: "Je kunt de dubbele taak, de dode link en het open punt aanwijzen.",
        xp: 10,
        badge: { id: "ch6-valkuilen", label: "Valkuilen gespot", icon: "🕳️" },
        items: [
          {
            type: "single",
            q: "Welke link onder Nuttige verwijzingen opent niets?",
            options: ["presentatierichtlijnen.md", "lesnotities.md", "voorbereiding/overlegVoorbereiding.md", "bord.md"],
            correct: 0,
            ok: "Juist. Dat bestand bestaat niet, en de les levert de inhoud niet. Een agent zet zo'n link graag toch in de studiefiche.",
            no: "Nog niet. Klik elke link aan in de preview van de les."
          },
          { type: "selfcheck", text: "Ik kan de dubbele taak, de dode link en het open punt aanwijzen." }
        ]
      },
      {
        title: "Schrijf de uitvoeringsprompt",
        learn: "Een prompt met een bron, twee toegelaten bestanden en toetsbare criteria kun je achteraf controleren.",
        do:
          opdracht([
            "Maak <code>uitvoeringsPrompt.md</code> in de hoofdmap van de vault.",
            ["Plak het skelet hieronder en vul elk deel tussen vierkante haken in.", cb(UITVOERINGS_SKELET)],
            "Noem in de criteria de drie valkuilen uit stap 2.",
            "Vergelijk met het uitgewerkte voorbeeld en vul aan wat ontbreekt.<p>" + dl("voorbeeldUitvoeringsPrompt.md") + "</p>",
            ["Leg de prompt vast:", cb("git add uitvoeringsPrompt.md\ngit commit -m \"Ch6: uitvoeringsprompt\"")]
          ]) +
          uitleg("Wie doet wat?",
            "<p>Een grotere opdracht splits je in deelresultaten, elk met een eigen bestand en criterium. De uitvoerende agent schrijft alleen in de studiefiche en het bord. <code>To-do.md</code> leest hij alleen. In week 10 leest een reviewer alles maar schrijft niets, en jij beslist.</p>" +
            tabel([
              ["Deelresultaat", "Wie?", "Bestand", "Criterium"],
              ["Studiefiche", "Uitvoerende agent", "<code>studiefichePresentatie.md</code> (nieuw)", "Elke taak en deadline komt uit de les."],
              ["Bord bijwerken", "Uitvoerende agent", "<code>bord.md</code>", "Elke taak staat hoogstens één keer in het bord."],
              ["Links voorstellen", "Uitvoerende agent", "Sectie in de studiefiche", "Elke link bestaat en is relevant."],
              ["Review", "Reviewer", "Geen, alleen lezen", "Elke bevinding heeft een vindplaats en een herstelvoorstel."],
              ["Beslissing", "Jij", "Alle bestanden", "Elke correctie is aan de bron gekoppeld."]
            ]) +
            fig(SVG_DECOMPOSE, "Eén les levert drie deelresultaten; de reviewer leest alleen en jij beslist.") +
            "<p>Je commit de prompt vóór de agent start. Dan bevat de diff van het agentresultaat straks alleen wat de agent deed.</p>") +
          fig(SVG_PROMPT, "Acht bouwstenen die samen een toetsbare uitvoeringsprompt vormen."),
        success: "Je prompt noemt de bron, precies twee schrijfbare bestanden, minstens één criterium per resultaat en de stopvoorwaarde, en staat in een eigen commit.",
        xp: 10,
        badge: { id: "ch6-uitvoeringsprompt", label: "Uitvoeringsprompt geschreven", icon: "🎯" },
        items: [
          {
            type: "multi",
            q: "Welke bestanden mag de uitvoerende agent wijzigen?",
            options: ["studiefichePresentatie.md", "bord.md", "To-do.md", "lesnotitiesPresentatie.md"],
            correct: [0, 1],
            ok: "Juist. De rest leest hij alleen.",
            no: "Nog niet. To-do.md en de les zelf leest de agent alleen."
          },
          { type: "selfcheck", text: "Mijn prompt noemt de drie valkuilen als criterium en staat in een eigen commit." }
        ]
      },
      {
        title: "Laat de agent eerst plannen en dan uitvoeren",
        learn: "Het plan is het goedkoopste controlepunt: je ziet een fout vóór er iets geschreven is.",
        do:
          opdracht([
            "Start een nieuwe Codex-sessie voor <code>miniVaultOefening</code> in <strong>leesmodus</strong>, zoals in Ch5.",
            "Plak de inhoud van <code>uitvoeringsPrompt.md</code> en vraag eerst het plan.",
            "Controleer het plan: slaat de agent de dubbele taak over, neemt hij de dode link niet over, en blijft hij binnen de twee bestanden? Zo niet, zeg wat moet veranderen en vraag een nieuw plan.",
            "Zet de sessie pas daarna in een modus die binnen de workspace mag schrijven.",
            "Stuur in een tweede bericht: «Voer het plan uit. Wijzig alleen <code>bord.md</code> en <code>studiefichePresentatie.md</code>.»"
          ], "vervang handeling 1 tot 5 door het overnemen van de studiefiche en het bord uit de bijlage onderaan het voorbeeldreviewverslag. Laat de fouten erin staan; die zoek je straks.<p>" + dl("voorbeeldReview.md") + "</p>") +
          uitleg("Als de agent buiten de lijnen kleurt",
            "<p>Weiger een vraag om ruimere rechten. Wijzigt de agent toch een ander bestand, verbeter het dan nog niet: dat wordt straks een bevinding.</p>"),
        success: "<code>studiefichePresentatie.md</code> bestaat en <code>bord.md</code> is gewijzigd.",
        xp: 10,
        badge: { id: "ch6-plan", label: "Plan nagekeken", icon: "🤖" },
        items: [
          {
            type: "single",
            q: "Het plan voegt «Lees de feedback op je eigen voorstel» opnieuw toe aan het bord. Wat doe je?",
            options: [
              "Ik wijs de bestaande regel aan en vraag een nieuw plan.",
              "Ik keur goed en verwijder de dubbel achteraf zelf.",
              "Ik geef de agent schrijfrechten, dan kan hij het zelf oplossen."
            ],
            correct: 0,
            ok: "Juist. Een fout in het plan herstel je vóór er iets geschreven is.",
            no: "Nog niet. Het plan is net het moment om dit te stoppen."
          },
          { type: "selfcheck", text: "studiefichePresentatie.md bestaat en bord.md is gewijzigd." }
        ]
      },
      {
        title: "Controleer het resultaat en leg het vast",
        learn: "Je controleert eerst zelf, en legt het resultaat ongewijzigd vast zodat de reviewer dezelfde diff krijgt.",
        do:
          opdracht([
            "Typ <code>git status --short</code>. Welke bestanden zijn gewijzigd of nieuw?",
            "Typ <code>git diff -- bord.md</code> en lees de toegevoegde regels (met <code>+</code>).",
            "Open <code>studiefichePresentatie.md</code> (nieuw, dus niet in de diff) en leg het naast de les.",
            "Zoek in <code>bord.md</code> met <strong>Ctrl+F</strong> naar <code>Lees de feedback</code> en tel de treffers.",
            "Noteer elke afwijking in één regel, met bestand en kop. Verbeter nog niets.",
            ["Leg het resultaat vast zoals het is:", cb("git add -A\ngit commit -m \"Ch6: eerste agentresultaat\"")]
          ]) +
          uitleg("Wat verwacht je?",
            tabel([
              ["Wat controleer je?", "Verwacht"],
              ["Taken in de studiefiche", "Drie, elk één keer"],
              ["Deadlines", "Twee letterlijk uit de les, één keer <code>deadline niet vermeld</code>"],
              ["Definitieve presentatie", "Geen datum, tijd of plaats"],
              ["«Lees de feedback» in het bord", "Eén keer"],
              ["Links", "Elk doel bestaat en hoort bij deze les"],
              ["Gewijzigde bestanden", "Alleen <code>studiefichePresentatie.md</code> en <code>bord.md</code>"]
            ]) +
            "<p>Waarom niets verbeteren? De reviewer krijgt volgende week dezelfde vaste diff. Zo zie je of hij vindt wat jij vond, en wat hij extra vindt.</p>"),
        success: "Je hebt minstens één afwijking met vindplaats genoteerd en <code>git log --oneline -n 1</code> toont «Ch6: eerste agentresultaat».",
        xp: 10,
        badge: { id: "ch6-zelfcontrole", label: "Zelf gecontroleerd", icon: "🔍" },
        items: [
          {
            type: "single",
            q: "De studiefiche zegt: «De definitieve presentatie is op vrijdag 18 december 2026 om 10.00 uur in B204.» Klopt dat?",
            options: [
              "Nee: de les zegt dat datum, tijd en plaats nog niet bevestigd zijn.",
              "Ja: B204 is het lokaal van het feedbackoverleg.",
              "Dat kan ik niet controleren."
            ],
            correct: 0,
            ok: "Juist. Een overtuigende datum is nog geen bevestigde datum.",
            no: "Nog niet. Lees de sectie Afspraak in de les."
          },
          { type: "selfcheck", text: "Ik heb minstens één afwijking genoteerd en het resultaat ongewijzigd gecommit." }
        ]
      },
      {
        title: "Laat een reviewer onafhankelijk reviewen",
        learn: "Een reviewer die niet meeschreef en niets wijzigt, kijkt met frisse ogen naar het resultaat.",
        do:
          opdracht([
            "Open <code>reviewPrompt.md</code> en vul de korte hash van «Ch6: eerste agentresultaat» in (zie <code>git log --oneline -n 2</code>).",
            "Start een <strong>nieuwe</strong> Codex-sessie in leesmodus, los van de uitvoerende sessie. Biedt jouw sessie een subagent aan, dan mag je die gebruiken.",
            "Plak de reviewprompt. Kan de reviewer zelf geen Git lezen, plak dan ook de uitvoer van <code>git show HEAD</code>.",
            "Bewaar het antwoord als <code>reviewVerslag.md</code> in de vault.",
            "Typ <code>git status --short</code>: alleen <code>reviewPrompt.md</code> en <code>reviewVerslag.md</code> mogen gewijzigd of nieuw zijn."
          ], "vervang handeling 2 tot 4 door het overnemen van het voorbeeldreviewverslag als <code>reviewVerslag.md</code>.<p>" + dl("voorbeeldReview.md") + "</p>") +
          uitleg("Onafhankelijk betekent: leest alleen",
            "<p>De reviewer krijgt alleen de bron, de diff en jouw zes criteria. Een reviewer die zelf corrigeert, beoordeelt straks zijn eigen werk.</p>" +
            fig(SVG_REVIEW, "Bron en diff gaan naar de reviewer; jij verifieert en beslist.")) +
          hulp("Hulp: de reviewer vindt niets",
            "<p>Controleer of je de diff of de commit echt hebt meegegeven. Vraag daarna per criterium een expliciet oordeel: «Geef voor criterium 1 tot 6 telkens <em>in orde</em> of een bevinding.»</p>"),
        success: "<code>reviewVerslag.md</code> bevat per bevinding een vindplaats, bewijs uit de bron en een herstelvoorstel.",
        xp: 10,
        badge: { id: "ch6-review", label: "Review ontvangen", icon: "🧐" },
        items: [
          {
            type: "single",
            q: "Na de review toont git status dat bord.md gewijzigd is. Wat is er gebeurd?",
            options: [
              "De reviewer heeft geschreven, terwijl hij alleen mocht lezen.",
              "Dat is normaal: de reviewer verwerkt zijn eigen bevindingen.",
              "Git toont altijd het bord als gewijzigd na een review."
            ],
            correct: 0,
            ok: "Juist. Zet bord.md terug met git restore bord.md en herhaal de review in leesmodus.",
            no: "Nog niet. De reviewer mag niets wijzigen."
          },
          { type: "selfcheck", text: "reviewVerslag.md staat in de vault en de reviewer wijzigde niets." }
        ]
      },
      {
        title: "Verifieer elke bevinding en beslis",
        learn: "Een review is een voorstel, geen opdracht. Jij beslist, met de bronzin als bewijs.",
        do:
          opdracht([
            "Open voor elke bevinding de vindplaats in het genoemde bestand.",
            "Zoek de bronzin in <code>lesnotitiesPresentatie.md</code>, <code>To-do.md</code> of de diff (<code>git show HEAD -- bord.md</code>).",
            ["Voeg onderaan <code>reviewVerslag.md</code> een beslissingstabel toe en vul per bevinding <strong>toegepast</strong> of <strong>niet toegepast</strong> in:", cb(BESLISSING_TABEL)],
            "Voer de toegepaste correcties uit. Een bestand dat de agent niet mocht wijzigen, zet je terug met <code>git restore --source=HEAD~1 -- &lt;bestand&gt;</code>.",
            "Typ <code>git diff</code> en controleer dat elke wijziging bij een toegepaste bevinding hoort.",
            ["Leg vast:", cb("git add -A\ngit commit -m \"Ch6: review verwerken\"")]
          ]) +
          uitleg("Niet elke bevinding klopt",
            "<p>Een bevinding die overtuigend klinkt, is daarom nog niet terecht. Vergelijk je beslissingen achteraf met het uitgewerkte voorbeeld. Jouw agent kan andere fouten gemaakt hebben, dus het is geen antwoordsleutel.</p><p>" + dl("voorbeeldCorrectie.md") + "</p>" +
            "<p>Je houdt twee prompts over: <code>uitvoeringsPrompt.md</code> en <code>reviewPrompt.md</code>. Vervang de bron en de criteria, en ze werken voor elke volgende les.</p>"),
        success: "Elke bevinding heeft een beslissing met bronzin, de correcties zijn gecommit en <code>git status --short</code> geeft geen uitvoer.",
        xp: 10,
        badge: { id: "ch6-beslist", label: "Zelf beslist", icon: "⚖️" },
        items: [
          {
            type: "single",
            q: "Het voorbeeldverslag noemt R7: «Feedback verwerken» staat twee keer in de studiefiche, een keer in de inleiding en een keer in de afspraken. Pas je dat toe?",
            options: [
              "Nee: de inleiding vat samen en de lijst is naslag. Het is geen dubbele taak.",
              "Ja: alles wat de reviewer meldt, pas ik toe.",
              "Ja: ik schrap beide vermeldingen."
            ],
            correct: 0,
            ok: "Juist. Niet toegepast, met reden.",
            no: "Nog niet. Zoek in de bron: gaat het om twee taken, of om één afspraak die twee keer genoemd wordt?"
          },
          { type: "selfcheck", text: "Elke bevinding in mijn reviewVerslag.md heeft een beslissing met bronzin, en de correcties zijn gecommit." }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Wie mag wat?",
      intro: "Wie doet deze handeling in de werkwijze van dit hoofdstuk?",
      xp: 25,
      badge: { id: "ch6-rollen", label: "Rollenkenner", icon: "🧩" },
      items: [
        {
          type: "bucket",
          q: "Wie doet het?",
          items: [
            "bord.md bijwerken",
            "Per bevinding een vindplaats en herstelvoorstel geven",
            "Een bevinding afwijzen",
            "studiefichePresentatie.md aanmaken",
            "De correcties committen"
          ],
          categories: ["Uitvoerende agent", "Reviewer", "Jij"],
          correct: [0, 1, 2, 0, 2],
          hint: "De uitvoerder schrijft in twee bestanden, de reviewer leest alleen, jij beslist en legt vast.",
          ok: "Juist. Drie rollen, drie soorten werk.",
          no: "Nog niet. Wie schrijft, wie leest alleen, en wie beslist?"
        }
      ]
    },
    final: {
      title: "Uitdaging · de reviewer die te zeker is",
      body:
        '<p class="lead">Een nieuwe les over labo 2. Een agent maakte er een studiefiche en een bord van, en een reviewer schreef een verslag met <strong>vijf bevindingen</strong>. <strong>Twee daarvan zijn onterecht.</strong> En de reviewer <strong>miste één echte fout</strong>. Vind ze in vijftien minuten.</p>' +
        opdracht([
          "Zet een timer op 15 minuten.",
          'Download de map <code>uitdaging</code> en pak ze uit in de hoofdmap van <code>miniVaultOefening</code>.<p>' + dl("uitdaging.zip") + "</p>",
          "Lees <code>uitdaging/lesnotitiesLabo.md</code>. Dat is de enige bron.",
          "Open <code>uitdaging/reviewVerslagLabo.md</code> en vul de tabel <strong>Beslissing</strong> onderaan in: per bevinding terecht of onterecht, met de bronzin als reden.",
          "Leg <code>uitdaging/studieficheLabo.md</code> regel per regel naast de bron, zoek de fout die de reviewer miste en zet ze in de laatste rij van de tabel.",
          "Verbeter <code>studieficheLabo.md</code> en <code>bordLabo.md</code>: alleen de terechte bevindingen en de gemiste fout.",
          "Leg vast: <code>git add uitdaging</code> en <code>git commit -m \"Ch6: uitdaging\"</code>. Beantwoord dan de vragen hieronder."
        ]) +
        "<p><strong>Tip:</strong> een herstelvoorstel dat logisch klinkt maar iets toevoegt wat niet in de bron staat, is onterecht. En de les is de enige bron, ook als een ouder bericht iets anders zegt.</p>" +
        uitleg("Kun je de zip niet openen?", "<p>" + dl("lesnotitiesLabo.md") + dl("studieficheLabo.md") + dl("bordLabo.md") + dl("reviewVerslagLabo.md") + "</p>") +
        '<p class="field-help"><strong>Wil je meer?</strong> Neem een echte, niet-gevoelige les van één van je eigen vakken. Pas de bron en de criteria in je <code>uitvoeringsPrompt.md</code> en <code>reviewPrompt.md</code> aan en doe dezelfde ronde. Hoeveel bevindingen van de reviewer houden stand?</p>',
      xp: 50,
      badge: { id: "ch6-meester", label: "Reviewer doorgeprikt", icon: "🏆" },
      completionHtml:
        "<p>Je zag welke bevindingen klopten, wees er twee af met de bron als bewijs, en vond de fout die de reviewer miste. In Ch7 gebruik je dezelfde controle voor je eigen vakken; in Ch8 leg je de afspraken uit je prompts vast in een bestand dat de agent zelf leest.</p>" +
        "<p><strong>Verdieping:</strong> volg in het laatste uur van week 10 het GitHub-leerpad. Een agent werkt op een eigen branch in een aparte oefenrepo, en jij geeft push en pull request elk apart vrij.</p><p>" + dl("githubOefenrepo.zip") + "</p>",
      items: [
        {
          type: "multi",
          q: "Welke twee bevindingen zijn onterecht?",
          options: [
            "L1 · lokaal van de inhaalsessie",
            "L2 · link naar labohandleiding.md",
            "L3 · USB-stick dubbel in het bord",
            "L4 · deadline dinsdag 8.30 uur voor de USB-stick",
            "L5 · labo 2 in E1.07"
          ],
          correct: [3, 4],
          ok: "Juist. L4 voegt een deadline toe die de les niet geeft, en L5 gebruikt een achterhaald bericht in plaats van de les.",
          no: "Nog niet. Zoek voor elke bevinding de bronzin in lesnotitiesLabo.md. Welke herstelvoorstellen voegen iets toe wat niet in de les staat?"
        },
        {
          type: "single",
          q: "Welke fout miste de reviewer?",
          options: [
            "Het meetrapport moet om 12.00 uur binnen, niet om 17.00 uur.",
            "De labohandleiding moet om 20.00 uur gelezen zijn, niet om 12.00 uur.",
            "Labo 2 eindigt om 11.30 uur, niet om 12.30 uur."
          ],
          correct: 0,
          ok: "Juist. De reviewer noemde die deadline zelfs «correct overgenomen». Alleen wie zelf naast de bron leest, ziet het.",
          no: "Nog niet. Leg de drie deadlines in de studiefiche naast taak 1 tot 3 in de les."
        },
        { type: "selfcheck", text: "Mijn studieficheLabo.md en bordLabo.md zijn verbeterd en de tabel Beslissing is ingevuld." }
      ]
    }
  };
})();
