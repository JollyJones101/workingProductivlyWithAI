/* Inhoud voor Ch7 — AI als privéleraar: je eigen kennis versterken.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 * Opbouw volgens docs/ontwerpregels.md: opdracht, klaar als, uitleg.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  /* ------------------------------------------------------------------ */
  /* Prompts                                                            */
  /* ------------------------------------------------------------------ */

  var P_LOS_OP = "Los op: bereken de totale stroom en de stroom door R3.";

  var P_PEILEN =
    "Je bent mijn privéleraar elektronica voor een eerstejaars. Ik leer voor een\n" +
    "examen. Geef me nog geen uitleg en geen oplossing.\n" +
    "\n" +
    "Opgave: een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Ik sluit\n" +
    "een lamp aan op de uitgang en de spanning zakt naar 4,2 V. Waarom?\n" +
    "\n" +
    "Stel me eerst drie korte vragen om te peilen wat ik al weet. Wacht daarna op\n" +
    "mijn antwoorden.";

  var P_DENKFOUT =
    "Waar zit mijn denkfout of mijn ontbrekende stap? Stel één tegenvraag die me\n" +
    "het zelf laat inzien. Geef nog steeds geen volledige uitleg.";

  var P_TUSSENSTAPPEN =
    "Je bent mijn privéleraar netwerken. Geef me geen tabel en geen oplossing.\n" +
    "Opgave: 192.168.10.0/24 opdelen in vier subnetten van maximaal 50 hosts.\n" +
    "Mijn tussenstappen: [plak je berekening].\n" +
    "Controleer alleen mijn tussenstappen. Zit ik fout, geef dan één hint en\n" +
    "laat mij opnieuw rekenen.";

  var P_WAAROM =
    "Waarom splitst een router het broadcast-domein wel en een switch niet?\n" +
    "En wat als ik de twee switches met VLAN's scheid in plaats van met een router?";

  var P_TERUG =
    "Ik leg het nu uit in eigen woorden: [jouw uitleg].\n" +
    "Beoordeel mijn uitleg: wat is juist, wat ontbreekt, welke zin is te vaag\n" +
    "voor een examinator? Stel daarna één examenvraag, zonder het antwoord.";

  var STUDIEPROMPT =
    "# Studieprompt · privéleraar\n" +
    "\n" +
    "Je bent mijn privéleraar [vak] voor een eerstejaars bachelor Elektronica-ICT.\n" +
    "Ik leer voor een examen. Mijn doel is dat ik het zelf kan uitleggen en\n" +
    "toepassen, niet dat ik een antwoord kopieer.\n" +
    "\n" +
    "Regels:\n" +
    "- Geef nog geen volledige oplossing of uitwerking.\n" +
    "- Stel me eerst drie vragen om te peilen wat ik al weet.\n" +
    "- Wijs mijn denkfout aan met één hint of tegenvraag.\n" +
    "- Laat mij rekenen of redeneren en controleer alleen mijn tussenstappen.\n" +
    "- [Jouw eigen regel]\n" +
    "- Sluit af met één examenvraag of variant, zonder het antwoord.\n" +
    "\n" +
    "Mijn opgave: [plak hier de opgave]\n" +
    "Mijn eigen eerste idee: [wat ik al denk]";

  /* ------------------------------------------------------------------ */
  /* Opgaven en schema's                                                */
  /* ------------------------------------------------------------------ */

  var SCHEMA_OPG3 =
    "          R1 = 220 Ω\n" +
    "   ┌──────/\\/\\/──────┬────────────┐\n" +
    "   │                 │            │\n" +
    "   │               R2 = 470 Ω   R3 = 1 kΩ\n" +
    "   │                 │            │\n" +
    "   │                 └─────┬──────┘\n" +
    "   │                       │\n" +
    "  (+)                      │\n" +
    " 12 V                      │\n" +
    "  (−)                      │\n" +
    "   └───────────────────────┘";

  var SCHEMA_OPG2 =
    "   pc1 ─┐\n" +
    "   pc2 ─┼── switch 1 ────── switch 2 ─┬── pc3\n" +
    "   pc4 ─┘                              └── pc5";

  function opgave(html) {
    return '<blockquote>' + html + "</blockquote>";
  }

  /* ------------------------------------------------------------------ */
  /* Voorbereide antwoorden (oefenroute)                                */
  /* ------------------------------------------------------------------ */

  var ANTWOORD_A =
    "<p>R2 en R3 staan parallel: R2 ∥ R3 = (470 · 1000) / (470 + 1000) ≈ 319,7 Ω.<br>" +
    "Die staan in serie met R1: R_tot = 220 + 319,7 = 539,7 Ω.<br>" +
    "Totale stroom: I_tot = 12 V / 539,7 Ω ≈ 22,2 mA.<br>" +
    "Spanning over de parallelgroep: U = 22,2 mA · 319,7 Ω ≈ 7,1 V.<br>" +
    "Stroom door R3: I_R3 = 7,1 V / 1000 Ω ≈ 7,1 mA. Door R2 loopt 7,1 / 470 ≈ 15,1 mA, samen ≈ 22,2 mA.</p>";

  var ANTWOORD_B =
    "<p><strong>Leraar:</strong> Goed, we beginnen bij wat je al weet. Drie vragen:</p>" +
    "<ol><li>Hoe bereken je de uitgangsspanning van een onbelaste deler met R1 en R2?</li>" +
    "<li>De lamp komt op de uitgang. Staat ze in serie of parallel met R2?</li>" +
    "<li>Wat gebeurt er met de totale weerstand als je een tweede weerstand parallel zet: groter of kleiner?</li></ol>" +
    "<p><em>Schrijf eerst je eigen drie antwoorden op papier.</em></p>" +
    "<p><strong>Een student antwoordde:</strong> «1. U_uit = U · R2 / (R1 + R2). 2. In serie, want de stroom gaat eerst door de lamp. 3. Groter, want je voegt een weerstand toe.»</p>" +
    "<p><strong>Leraar:</strong> Je eerste antwoord klopt. Bij 2 en 3 zit de denkfout, en ze hangen samen. Tegenvraag: de lamp hangt met haar twee draden aan <strong>dezelfde twee punten</strong> als R2. Wat betekent dat voor de spanning over de lamp en over R2? En als er nu twee wegen zijn voor de stroom, wordt het makkelijker of moeilijker voor de stroom om door dat deel te gaan?</p>";

  var ANTWOORD_C =
    "<p><strong>Een student stuurde:</strong></p>" +
    cb("6 hostbits, want 2^6 = 64. Masker /26 = 255.255.255.192.\n" +
       "Subnet 1: netwerk 192.168.10.0, hosts .0 tot .63, broadcast .64\n" +
       "Subnet 2: netwerk 192.168.10.64, hosts .65 tot .127, broadcast .128") +
    "<p><em>Zoek eerst zelf wat er misloopt.</em></p>" +
    "<p><strong>Leraar:</strong> Je keuze van 6 hostbits en het masker /26 kloppen. In je subnetten zit iets fout, en het is twee keer dezelfde fout. Hint: een blok van 64 adressen dat bij .0 begint, eindigt bij welk adres? En welke twee adressen van dat blok mag je nooit aan een pc geven? Reken subnet 1 opnieuw en stuur het me.</p>";

  var ANTWOORD_D =
    "<p><strong>Leraar:</strong> Een switch werkt op laag 2. Een broadcast heeft als bestemming «iedereen» (FF:FF:FF:FF:FF:FF), dus een switch stuurt hem naar <strong>alle</strong> poorten behalve de inkomende, ook naar de uplink naar een andere switch. Daarom komt hij bij pc5.</p>" +
    "<p>Een router werkt op laag 3 en stuurt een broadcast standaard <strong>niet</strong> door naar een ander netwerk. Elke routerinterface is de grens van een broadcast-domein.</p>" +
    "<p>Met VLAN's verdeel je de poorten van een switch in logische groepen. Een broadcast blijft in zijn VLAN. Wil je toch verkeer tussen de VLAN's, dan heb je weer een router of een laag-3-switch nodig.</p>" +
    "<p><strong>Een student schreef als uitleg:</strong> «Een switch stuurt alles door, een router niet. Daarom krijgt pc5 de broadcast.»</p>" +
    "<p><strong>Leraar:</strong> Je kern klopt, maar «alles» is te vaag voor een examinator. Een switch stuurt gewone frames alleen naar de poort van het juiste MAC-adres. Alleen broadcasts en onbekende bestemmingen gaan naar alle poorten. Zeg ook dat switch 2 hetzelfde doet als switch 1.</p>" +
    "<p><strong>Examenvraag:</strong> een router heeft twee interfaces. Op interface 1 hangt switch A. Op interface 2 hangt switch B, en aan switch B hangt switch C. Hoeveel broadcast-domeinen zijn er, en waarom?</p>";

  var ANTWOORD_E =
    "<ol>" +
    "<li>R2 en R3 staan parallel, dus R2 ∥ R3 = (470 · 1000) / (470 + 1000) ≈ 320 Ω.</li>" +
    "<li>R1 staat in serie met die groep: R_tot ≈ 540 Ω en I_tot = 12 / 540 ≈ 22,2 mA.</li>" +
    "<li>Over de parallelgroep staat de volle 12 V, want parallelle takken krijgen altijd de bronspanning.</li>" +
    "<li>Bij een stroomdeler krijgt de grootste weerstand de grootste stroom.</li>" +
    "<li>De stromen door R2 en R3 samen zijn gelijk aan I_tot.</li>" +
    "</ol>";

  var ANTWOORD_F =
    "<p><strong>Plan van de student:</strong> transformator 230/9 V, bruggelijkrichter, afvlakcondensator 2200 µF, 7805. Uitgang 5 V, 500 mA.</p>" +
    "<p><strong>Leraar:</strong> Goed vertrekpunt: je hebt alle blokken. Ik controleer je tussenstappen.</p><ul>" +
    "<li>9 V RMS geeft een piekspanning van 9 · √2 ≈ 12,7 V. Na de bruggelijkrichter verlies je één diodespanning van 0,7 V, dus je hebt ongeveer 12,0 V.</li>" +
    "<li>De rimpel bereken je met ΔV ≈ I / (2 · f · C). Met 500 mA, 50 Hz en 2200 µF is dat ongeveer 2,3 V. Dat is aanvaardbaar.</li>" +
    "<li>Een 7805 heeft maar ongeveer 0,5 V marge nodig tussen in- en uitgang. Zelfs 6 V aan de ingang volstaat dus.</li>" +
    "<li>Kijk ook naar de warmte: de regelaar verbrandt (V_in − 5 V) · I. Bij ongeveer 5 V verschil en 0,5 A is dat zo'n 2,5 W. Daarvoor heb je een koelprofiel nodig.</li></ul>" +
    "<p><strong>Examenvraag:</strong> de stroom verdubbelt naar 1 A en je houdt dezelfde condensator. Wat gebeurt er met de rimpel, en werkt je voeding dan nog?</p>";

  var ANTWOORD_G =
    "<p><strong>Plan van de student:</strong> core switch met drie access switches en een serverswitch. Een VLAN per lokaal. Lokaal 1 192.168.20.0/27, lokaal 2 .32/27, lokaal 3 .64/27, servers .96/28.</p>" +
    "<p><strong>Leraar:</strong> Goed vertrekpunt. Ik controleer je tussenstappen.</p><ul>" +
    "<li>Een /27 geeft 32 bruikbare hostadressen, dus 20 pc's passen ruim.</li>" +
    "<li>Je subnetten overlappen niet: .0–.31, .32–.63, .64–.95 en .96–.111.</li>" +
    "<li>Een /28 geeft 14 bruikbare adressen. Dat volstaat voor een paar servers.</li>" +
    "<li>Je mist nog een subnet voor de wifi. Hoeveel toestellen verwacht je daar?</li>" +
    "<li>Met deze vier subnetten is je /24 wel vol. Een vierde lokaal past er niet meer bij.</li></ul>" +
    "<p><strong>Examenvraag:</strong> de school krijgt een lokaal met 40 pc's. Welk masker heb je nodig, en waarom volstaat een /27 niet?</p>";

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */

  function opdracht(items, route, offline) {
    var html = '<div class="block note"><h3>Opdracht</h3><ol>' +
      items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>";
    if (offline) {
      html += route === "offline"
        ? "<p><strong>Jij volgt de oefenroute:</strong> " + offline + "</p>"
        : '<p class="field-help">Zonder chat (oefenroute): ' + offline + "</p>";
    }
    return html + "</div>";
  }
  function uitleg(title, html) {
    return '<div class="block learn"><h3>' + title + "</h3>" + html + "</div>";
  }
  function hulp(title, html) {
    return '<details class="solution"><summary>' + title + "</summary>" + html + "</details>";
  }
  /* Voorbereid antwoord: open op de oefenroute, ingeklapt als reserve op de chatroute. */
  function antwoord(route, title, html) {
    return route === "offline"
      ? uitleg(title, html)
      : hulp(title + " (als je chat niet lukt)", html);
  }
  function dl(file, label) {
    return '<a href="downloads/' + file + '" download>' + (label || file) + "</a>";
  }

  /* ------------------------------------------------------------------ */
  /* Schema's                                                           */
  /* ------------------------------------------------------------------ */

  var SVG_MACHINE = `
<svg viewBox="0 0 760 280" role="img" aria-labelledby="amTitle amDesc">
  <title id="amTitle">Antwoordenmachine tegenover privéleraar</title>
  <desc id="amDesc">Links vraagt de student en antwoordt de AI; het antwoord is het eindpunt. Rechts vraagt de AI, denkt de student en reageert de AI; begrip is het eindpunt.</desc>
  <defs><marker id="amArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="20" width="340" height="240" rx="12" fill="#fdf1e0" stroke="#8a4b00"/>
  <text x="190" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4b00">Antwoordenmachine</text>
  <rect x="50" y="75" width="280" height="36" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="98" text-anchor="middle" font-size="13" fill="#14232b">Jij vraagt, hij antwoordt</text>
  <line x1="190" y1="111" x2="190" y2="129" stroke="#8a4b00" stroke-width="2" marker-end="url(#amArrow)"/>
  <rect x="50" y="130" width="280" height="36" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="153" text-anchor="middle" font-size="13" fill="#14232b">Het antwoord is het eindpunt</text>
  <line x1="190" y1="166" x2="190" y2="184" stroke="#8a4b00" stroke-width="2" marker-end="url(#amArrow)"/>
  <rect x="50" y="185" width="280" height="36" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="208" text-anchor="middle" font-size="13" fill="#14232b">Je kunt het niet zonder de AI</text>
  <rect x="400" y="20" width="340" height="240" rx="12" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="570" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Privéleraar</text>
  <rect x="430" y="75" width="280" height="36" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="570" y="98" text-anchor="middle" font-size="13" fill="#14232b">Hij vraagt, jij denkt, hij reageert</text>
  <line x1="570" y1="111" x2="570" y2="129" stroke="#0f766e" stroke-width="2" marker-end="url(#amArrow)"/>
  <rect x="430" y="130" width="280" height="36" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="570" y="153" text-anchor="middle" font-size="13" fill="#14232b">Jouw begrip is het eindpunt</text>
  <line x1="570" y1="166" x2="570" y2="184" stroke="#0f766e" stroke-width="2" marker-end="url(#amArrow)"/>
  <rect x="430" y="185" width="280" height="36" rx="8" fill="#ffffff" stroke="#0f766e"/>
  <text x="570" y="208" text-anchor="middle" font-size="13" fill="#14232b">Je kunt het uitleggen zonder de AI</text>
</svg>`;

  var SVG_DIVIDER = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="dvTitle dvDesc">
  <title id="dvTitle">Spanningsdeler met en zonder belasting</title>
  <desc id="dvDesc">Links een onbelaste deler met R1 en R2 en 5 V over R2. Rechts dezelfde deler met een lamp parallel aan R2; de vervangingsweerstand daalt en de spanning over R2 zakt naar 4,2 V.</desc>
  <defs><marker id="dvArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <text x="190" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Onbelast · 5 V over R2</text>
  <line x1="60" y1="70" x2="320" y2="70" stroke="#14232b" stroke-width="2"/>
  <rect x="150" y="58" width="80" height="24" rx="4" fill="#ffffff" stroke="#14232b" stroke-width="2"/>
  <text x="190" y="75" text-anchor="middle" font-size="12" fill="#14232b">R1</text>
  <line x1="320" y1="70" x2="320" y2="130" stroke="#14232b" stroke-width="2"/>
  <line x1="60" y1="70" x2="60" y2="130" stroke="#14232b" stroke-width="2"/>
  <rect x="280" y="130" width="80" height="24" rx="4" fill="#ffffff" stroke="#14232b" stroke-width="2"/>
  <text x="320" y="147" text-anchor="middle" font-size="12" fill="#14232b">R2</text>
  <line x1="320" y1="154" x2="320" y2="210" stroke="#14232b" stroke-width="2"/>
  <line x1="60" y1="210" x2="320" y2="210" stroke="#14232b" stroke-width="2"/>
  <line x1="60" y1="130" x2="280" y2="130" stroke="#14232b" stroke-width="2"/>
  <text x="190" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">U_uit = 5 V</text>
  <text x="380" y="150" text-anchor="middle" font-size="22" fill="#0f766e">→</text>
  <text x="570" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#8a4b00">Met lamp · 4,2 V over R2</text>
  <line x1="440" y1="70" x2="700" y2="70" stroke="#14232b" stroke-width="2"/>
  <rect x="530" y="58" width="80" height="24" rx="4" fill="#ffffff" stroke="#14232b" stroke-width="2"/>
  <text x="570" y="75" text-anchor="middle" font-size="12" fill="#14232b">R1</text>
  <line x1="700" y1="70" x2="700" y2="130" stroke="#14232b" stroke-width="2"/>
  <line x1="440" y1="70" x2="440" y2="130" stroke="#14232b" stroke-width="2"/>
  <rect x="660" y="130" width="80" height="24" rx="4" fill="#ffffff" stroke="#14232b" stroke-width="2"/>
  <text x="700" y="147" text-anchor="middle" font-size="12" fill="#14232b">R2</text>
  <rect x="560" y="130" width="80" height="24" rx="4" fill="#fdf1e0" stroke="#8a4b00" stroke-width="2"/>
  <text x="600" y="147" text-anchor="middle" font-size="12" fill="#8a4b00">lamp</text>
  <line x1="700" y1="154" x2="700" y2="210" stroke="#14232b" stroke-width="2"/>
  <line x1="440" y1="210" x2="700" y2="210" stroke="#14232b" stroke-width="2"/>
  <line x1="440" y1="130" x2="560" y2="130" stroke="#14232b" stroke-width="2"/>
  <line x1="640" y1="130" x2="660" y2="130" stroke="#14232b" stroke-width="2"/>
  <text x="570" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#8a4b00">U_uit = 4,2 V</text>
  <text x="570" y="270" text-anchor="middle" font-size="12" fill="#4a5c66">De lamp staat parallel aan R2: de vervangingsweerstand daalt.</text>
</svg>`;

  var SVG_BROADCAST = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="bcTitle bcDesc">
  <title id="bcTitle">Broadcast van pc1 over twee switches</title>
  <desc id="bcDesc">pc1 stuurt een ARP-broadcast. Switch 1 floodt die naar pc2, pc4 en over de uplink naar switch 2. Switch 2 floodt verder naar pc3 en pc5. Een router zou de broadcast niet doorsturen.</desc>
  <defs><marker id="bcArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="120" width="90" height="40" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="65" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">pc1</text>
  <rect x="20" y="60" width="90" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="65" y="85" text-anchor="middle" font-size="13" fill="#14232b">pc2</text>
  <rect x="20" y="180" width="90" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="65" y="205" text-anchor="middle" font-size="13" fill="#14232b">pc4</text>
  <rect x="180" y="100" width="130" height="80" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="245" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">switch 1</text>
  <text x="245" y="154" text-anchor="middle" font-size="11" fill="#4a5c66">floodt broadcast</text>
  <rect x="400" y="100" width="130" height="80" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="465" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">switch 2</text>
  <text x="465" y="154" text-anchor="middle" font-size="11" fill="#4a5c66">floodt verder</text>
  <rect x="620" y="60" width="90" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="665" y="85" text-anchor="middle" font-size="13" fill="#14232b">pc3</text>
  <rect x="620" y="180" width="90" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="665" y="205" text-anchor="middle" font-size="13" fill="#14232b">pc5</text>
  <line x1="110" y1="140" x2="178" y2="140" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <line x1="110" y1="80" x2="178" y2="120" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <line x1="110" y1="200" x2="178" y2="160" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <line x1="310" y1="140" x2="398" y2="140" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <text x="354" y="130" text-anchor="middle" font-size="11" fill="#0b5a54">uplink</text>
  <line x1="530" y1="120" x2="618" y2="80" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <line x1="530" y1="160" x2="618" y2="200" stroke="#0f766e" stroke-width="2" marker-end="url(#bcArrow)"/>
  <text x="380" y="270" text-anchor="middle" font-size="12" fill="#4a5c66">Eén broadcast-domein: pc5 ontvangt de broadcast van pc1.</text>
</svg>`;

  /* ------------------------------------------------------------------ */
  /* Cursus                                                             */
  /* ------------------------------------------------------------------ */


  /* ------------------------------------------------------------------ */
  /* Cursus                                                             */
  /* ------------------------------------------------------------------ */

  window.COURSE = {
    id: "ch7",
    kicker: "Hoofdstuk 7 · Elektronica-ICT",
    title: "AI als privéleraar",
    mission: "Laat de AI vragen stellen in plaats van antwoorden geven, reken zelf, en betrap de leraar op een fout. Test je eigen studieprompt op een grote ontwerptaak in twintig minuten.",
    objectives: [
      "Laat de AI eerst peilen wat je weet, en reken zelf.",
      "Betrap een geloofwaardige fout met je cursus in de hand.",
      "Onderbouw een grote taak met je eigen studieprompt."
    ],
    intro: {
      eyebrow: "Hoofdstuk 7 · Elektronica-ICT · eerste jaar",
      title: "AI als privéleraar: je eigen kennis versterken",
      lead:
        "Je zit vast op een oefening elektronica. Je typt «los dit op», krijgt een nette uitwerking, schrijft ze over en denkt dat je het snapt. De avond voor het examen probeer je een gelijkaardige oefening en je zit meteen weer vast.",
      body:
        "<p>In deze les laat je de AI werken als een <strong>privéleraar</strong> in plaats van als een <strong>antwoordenmachine</strong>: hij stelt vragen, jij denkt en rekent, hij controleert. Je oefent op opgaven uit elektronica en netwerken van het niveau van je lessen.</p>" +
        '<div class="block note"><h3>Wat je aan het eind hebt</h3>' +
        "<p>Een eigen studieprompt die je bij elk vak opnieuw kunt gebruiken, en een grote ontwerptaak die je in twintig minuten zelf hebt onderbouwd.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li><strong>Zeven stappen</strong> en een <strong>uitdaging</strong> als eindcontrole.</li>" +
        "<li>Elke stap begint met een <strong>opdracht</strong>. Alleen oplossingen en hulp zijn ingeklapt.</li>" +
        "<li>Je hebt <strong>geen chataccount nodig</strong>: in stap 2 kies je je route.</li>" +
        "<li>Leg papier en een rekenmachine klaar. Je gaat zelf rekenen.</li>" +
        "</ul></div>" +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je gekozen route, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–30 min</td><td>1–2 · Studiemap en de oplossing vragen</td></tr>" +
        "<tr><td>30–80 min</td><td>3 · De leraar vraagt eerst</td></tr>" +
        "<tr><td>80–120 min</td><td>4 · Zelf rekenen, laten controleren</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td></tr>" +
        "<tr><td>135–180 min</td><td>5 · Doorvragen en terug uitleggen</td></tr>" +
        "<tr><td>180–200 min</td><td>6–7 · De leraar betrappen en de prompt bewaren</td></tr>" +
        "<tr><td>200–240 min</td><td>Uitdaging en nabespreking</td></tr>" +
        "</table></div></details>"
    },
    routes: [
      {
        v: "chat",
        t: "Met een toegelaten chatdienst",
        d: "Je voert de prompts uit in een nieuw gesprek. Je plakt alleen de fictieve opgaven."
      },
      {
        v: "offline",
        t: "Zonder chatdienst (oefenroute)",
        d: "Je leest de voorbereide antwoorden A tot G en schrijft je eigen antwoord eerst op papier. Je verstuurt niets."
      }
    ],
    steps: [
      {
        title: "Zet je studiemap klaar",
        learn: "Je zet de opgaven en de voorbereide antwoorden klaar in je vault.",
        do:
          opdracht([
            "Maak in je vault <code>miniVaultOefening</code> een map <code>studie</code>.",
            "Download de twee bestanden en zet ze in <code>studie</code>:" +
              '<p><a class="btn-download" href="downloads/opgaven.md" download>⬇ opgaven.md</a> <a class="btn-download" href="downloads/oefenuitvoer.md" download>⬇ oefenuitvoer.md</a></p>',
            "Leg een blad papier en een rekenmachine klaar."
          ]) +
          cb("miniVaultOefening/\n└── studie/\n    ├── opgaven.md\n    └── oefenuitvoer.md") +
          hulp("Hulp bij deze stap",
            "<ul><li>Geen <code>miniVaultOefening</code> meer? Maak <code>studie</code> gewoon in je documentenmap. Deze les heeft geen Git nodig.</li>" +
            "<li>Heet je bestand <code>opgaven.md.txt</code>? Hernoem het naar <code>opgaven.md</code>.</li></ul>"),
        success: "<code>studie</code> bevat de twee bestanden en je papier ligt klaar.",
        xp: 10,
        badge: { id: "ch7-studiemap", label: "Studiemap klaar", icon: "📁" },
        items: [
          { type: "selfcheck", text: "opgaven.md en oefenuitvoer.md staan in mijn map studie." }
        ]
      },
      {
        title: "Vraag eerst om de oplossing",
        learn: "Je vraagt de oplossing zoals de meeste studenten, en test daarna wat er is blijven hangen.",
        requiresRoute: true,
        do: function (route) {
          var body;
          var vraag = opgave("<strong>Opgave 3.</strong> R1 = 220 Ω staat in serie met R2 = 470 Ω en R3 = 1 kΩ, die parallel staan. De bron levert 12 V. Bereken de totale stroom en de stroom door R3.") + cb(SCHEMA_OPG3);
          if (!route) {
            body = '<p class="field-help">Kies eerst hierboven of je met een chatdienst of met de oefenroute werkt.</p>';
          } else {
            body = vraag + opdracht(route === "offline"
              ? [
                  "Lees antwoord A hieronder één keer. Dat is wat een chat antwoordt op «" + P_LOS_OP + "».",
                  "Klap het antwoord dicht en zet een timer op 3 minuten.",
                  "Los op papier de variant op met <strong>R3 = 2,2 kΩ</strong>, zonder terug te kijken."
                ]
              : [
                  "Open een nieuw gesprek en stuur de opgave met deze vraag:" + cb(P_LOS_OP),
                  "Lees de uitwerking één keer en sluit het venster.",
                  "Zet een timer op 3 minuten.",
                  "Los op papier de variant op met <strong>R3 = 2,2 kΩ</strong>, zonder terug te kijken."
                ]) +
              (route === "offline" ? hulp("Antwoord A · de oplossing (open om te lezen)", ANTWOORD_A) : "");
          }
          return '<div id="routeSlot"></div>' + body +
            hulp("Oplossing van de variant",
              "<p>R2 ∥ R3 = (470 · 2200) / (470 + 2200) ≈ 387 Ω. R_tot ≈ 607 Ω. I_tot = 12 / 607 ≈ 19,8 mA. Spanning over de groep ≈ 7,65 V. Stroom door R3 ≈ 7,65 / 2200 ≈ <strong>3,5 mA</strong>.</p>") +
            uitleg("Wat gebeurde er?",
              "<p>Lukte de variant niet vlot, dan heb je het resultaat gelezen, niet de redenering. Zo werkt lezen. Een <strong>antwoordenmachine</strong> geeft je het eindpunt. Een <strong>privéleraar</strong> laat jou de weg afleggen.</p>" +
              fig(SVG_MACHINE, "Links is het antwoord het eindpunt. Rechts is jouw begrip het eindpunt.") +
              "<p><strong>Waarom zelf leren als de AI het al kan?</strong> Omdat het examen, het labo en later je job jou meten. Je moet een AI-antwoord kunnen <strong>beoordelen</strong>, want hij klinkt even zelfzeker als hij fout zit. En je moet een <strong>variant</strong> herkennen die niet in je chat staat.</p>" +
              "<p>Plak nooit persoonlijke gegevens of examenvragen die je niet mag delen.</p>");
        },
        success: "Je hebt na 3 minuten een uitkomst, of je weet bij welke stap je vastliep.",
        xp: 10,
        badge: { id: "ch7-oplossing", label: "Variant geprobeerd", icon: "⏱️" },
        items: [
          { type: "selfcheck", text: "Ik probeerde de variant 3 minuten zonder terug te kijken." },
          {
            type: "single",
            q: "Je wil morgen een gelijkaardige oefening zelf kunnen. Welke vraag aan de AI helpt het meest?",
            options: [
              "«Welke stap moet ik eerst zetten? Geef nog geen uitwerking.»",
              "«Los dit op en maak geen fouten.»",
              "«Is 7,1 mA juist? Ja of nee.»"
            ],
            correct: 0,
            ok: "Juist. Dan zet jij de stap, en dat oefent precies wat het examen vraagt.",
            no: "Nog niet. Bij die vraag denkt de AI, niet jij. Kies de vraag waarbij jij de volgende stap zet."
          }
        ]
      },
      {
        title: "Laat de leraar eerst vragen stellen",
        learn: "De leraar mag niets uitleggen voor hij weet wat jij denkt.",
        do: function (route) {
          return opgave("<strong>Opgave 1.</strong> Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp aan op de uitgang. De spanning over R2 zakt naar 4,2 V. Verklaar waarom.") +
            opdracht(route === "offline"
              ? [
                  "Lees in antwoord B hieronder de drie vragen van de leraar.",
                  "Beantwoord ze zelf op papier, voor je verder leest.",
                  "Lees het antwoord van de student en de tegenvraag van de leraar.",
                  "Beantwoord de tegenvraag en schrijf de verklaring in drie zinnen."
                ]
              : [
                  "Open een nieuw gesprek en stuur deze prompt:" + cb(P_PEILEN),
                  "Beantwoord de drie vragen zelf, ook als je twijfelt.",
                  "Stuur daarna:" + cb(P_DENKFOUT),
                  "Beantwoord de tegenvraag en schrijf de verklaring in drie zinnen."
                ]) +
            antwoord(route, "Antwoord B · de leraar vraagt eerst", ANTWOORD_B) +
            hulp("Voorbeeldverklaring",
              "<p>De lamp staat parallel aan R2, dus de weerstand van dat deel wordt kleiner dan R2 alleen. Een kleinere weerstand krijgt in een serieschakeling een kleiner deel van de totale spanning. Daarom zakt de uitgang van 5 V naar 4,2 V.</p>" +
              fig(SVG_DIVIDER, "Met de lamp parallel aan R2 daalt de vervangingsweerstand, en dus de spanning.")) +
            uitleg("Het leergesprek",
              "<p>Dit zijn de eerste twee stappen van een <strong>leergesprek</strong>. Je ziet ze in elk vak terug.</p>" +
              '<div class="table-wrap"><table>' +
              "<tr><th>Stap</th><th>Wat je doet</th><th>Je vraagt bijvoorbeeld</th></tr>" +
              "<tr><td>1 · Vertrekpunt</td><td>Laat peilen wat je al weet.</td><td>«Stel me eerst drie vragen.»</td></tr>" +
              "<tr><td>2 · Denkfout</td><td>Laat je fout aanwijzen, niet oplossen.</td><td>«Waar zit mijn denkfout? Eén tegenvraag.»</td></tr>" +
              "<tr><td>3 · Zelf doen</td><td>Jij rekent, hij controleert.</td><td>«Controleer alleen mijn tussenstappen.»</td></tr>" +
              "<tr><td>4 · Doorvragen</td><td>Vraag naar het waarom en de grens.</td><td>«Waarom?» en «Wat als…?»</td></tr>" +
              "<tr><td>5 · Terug uitleggen</td><td>Leg uit en laat je toetsen.</td><td>«Beoordeel mijn uitleg en stel één examenvraag.»</td></tr>" +
              "</table></div>");
        },
        success: "Je hebt de verklaring in drie zinnen, in je eigen woorden.",
        xp: 10,
        badge: { id: "ch7-peilen", label: "Leraar vraagt eerst", icon: "❓" },
        items: [
          {
            type: "text",
            q: "Schrijf je verklaring in drie zinnen.",
            placeholder: "De lamp staat …",
            min: 40
          },
          {
            type: "single",
            q: "Je sluit in plaats van de lamp een voltmeter met een heel grote inwendige weerstand aan. Wat gebeurt er met de 5 V?",
            options: [
              "Die blijft bijna 5 V.",
              "Die zakt ook naar ongeveer 4,2 V.",
              "Die stijgt boven 5 V."
            ],
            correct: 0,
            ok: "Juist. Een heel grote weerstand parallel aan R2 verandert de vervangingsweerstand bijna niet.",
            no: "Nog niet. Bereken R2 ∥ R_meter als R_meter veel groter is dan R2. Hoeveel verschilt dat van R2?"
          }
        ]
      },
      {
        title: "Reken zelf, laat alleen controleren",
        learn: "Op het examen zet jij de stappen. Dus reken jij, en controleert de leraar.",
        do: function (route) {
          return opgave("<strong>Opgave 4.</strong> Je krijgt 192.168.10.0/24. Maak vier subnetten voor vier afdelingen van maximaal 50 hosts. Geef per subnet het netwerkadres, de bruikbare hosts en het broadcastadres.") +
            opdracht(route === "offline"
              ? [
                  "Bepaal op papier hoeveel hostbits je nodig hebt, en welk masker dat geeft.",
                  "Reken de eerste <strong>twee</strong> subnetten volledig uit.",
                  "Lees in antwoord C de berekening van een student. Zoek de fout eerst zelf, vergelijk dan met de hint van de leraar.",
                  "Verbeter je eigen berekening als dat nodig is, en reken subnet 3 en 4 af."
                ]
              : [
                  "Bepaal op papier hoeveel hostbits je nodig hebt, en welk masker dat geeft.",
                  "Reken de eerste <strong>twee</strong> subnetten volledig uit.",
                  "Stuur je tussenstappen in een nieuw gesprek:" + cb(P_TUSSENSTAPPEN),
                  "Verbeter wat de leraar aanwijst en reken subnet 3 en 4 zelf af."
                ]) +
            antwoord(route, "Antwoord C · alleen tussenstappen", ANTWOORD_C) +
            hulp("Oplossing",
              "<p>6 hostbits: 2⁶ = 64 adressen, waarvan 62 bruikbaar. Masker /26 = 255.255.255.192.</p>" +
              '<div class="table-wrap"><table><tr><th>Subnet</th><th>Bruikbare hosts</th><th>Broadcast</th></tr>' +
              "<tr><td>192.168.10.0</td><td>.1 – .62</td><td>.63</td></tr>" +
              "<tr><td>192.168.10.64</td><td>.65 – .126</td><td>.127</td></tr>" +
              "<tr><td>192.168.10.128</td><td>.129 – .190</td><td>.191</td></tr>" +
              "<tr><td>192.168.10.192</td><td>.193 – .254</td><td>.255</td></tr></table></div>") +
            uitleg("Waarom alleen tussenstappen?",
              "<p>Als de AI rekent, oefen jij niets. Als jij rekent en hij controleert, oefen je precies wat het examen vraagt, en zie je meteen waar je fout loopt.</p>");
        },
        success: "Je vier subnetten staan op papier en je weet waarom er per subnet twee adressen wegvallen.",
        xp: 10,
        badge: { id: "ch7-rekenen", label: "Zelf gerekend", icon: "🧮" },
        items: [
          {
            type: "number",
            q: "Hoeveel hostbits heb je nodig voor maximaal 50 hosts per subnet?",
            answer: 6,
            ok: "Juist. 2⁶ = 64 adressen, 62 bruikbaar.",
            no: "Nog niet. Zoek de kleinste macht van 2 die na aftrek van 2 adressen minstens 50 geeft."
          },
          {
            type: "single",
            q: "Wat is het broadcastadres van het subnet 192.168.10.64/26?",
            options: ["192.168.10.127", "192.168.10.128", "192.168.10.64"],
            correct: 0,
            ok: "Juist. Het blok loopt van .64 tot .127; het laatste adres is de broadcast.",
            no: "Nog niet. Een blok van 64 dat bij .64 begint, eindigt bij .64 + 63."
          }
        ]
      },
      {
        title: "Vraag door en leg het zelf uit",
        learn: "«Waarom?» toont de redenering. «Wat als…?» test of je de regel in een nieuwe situatie herkent.",
        do: function (route) {
          return opgave("<strong>Opgave 2.</strong> Switch 1 (pc1, pc2, pc4) hangt aan switch 2 (pc3, pc5). pc1 stuurt een ARP-broadcast. Waarom ontvangt pc5 die? Waarom heb je een router nodig om het broadcast-domein te splitsen?") +
            cb(SCHEMA_OPG2) +
            opdracht(route === "offline"
              ? [
                  "Schrijf eerst zelf op papier waarom pc5 de broadcast ontvangt.",
                  "Lees antwoord D: de leraar antwoordt op «waarom?» en «wat als…?», en beoordeelt de uitleg van een student.",
                  "Schrijf je eigen uitleg in maximaal vijf zinnen, zonder de vage zin uit D.",
                  "Beantwoord de examenvraag uit D op papier."
                ]
              : [
                  "Start een leergesprek over opgave 2 zoals in stap 3: laat de leraar eerst drie vragen stellen en antwoord zelf.",
                  "Stuur daarna:" + cb(P_WAAROM),
                  "Schrijf je uitleg in eigen woorden, in maximaal vijf zinnen.",
                  "Stuur:" + cb(P_TERUG),
                  "Beantwoord de examenvraag op papier, voor je verder chat."
                ]) +
            antwoord(route, "Antwoord D · doorvragen en terug uitleggen", ANTWOORD_D) +
            hulp("Oplossing van de examenvraag uit antwoord D",
              "<p>Twee broadcast-domeinen: één per routerinterface. Switch B en C hangen samen op interface 2 en vormen samen één domein. Switches splitsen een broadcast-domein niet.</p>" +
              fig(SVG_BROADCAST, "Switch 1 en switch 2 sturen de broadcast naar alle poorten behalve de inkomende.")) +
            uitleg("Terug uitleggen is de echte test",
              "<p>Wat je niet kunt uitleggen, heb je nog niet geleerd. Laat de leraar je uitleg beoordelen op wat <strong>te vaag</strong> is voor een examinator: daar zit het verschil tussen herkennen en kennen.</p>");
        },
        success: "Je hebt een uitleg die beoordeeld is, en een antwoord op de examenvraag.",
        xp: 10,
        badge: { id: "ch7-uitleggen", label: "Zelf uitgelegd", icon: "🗣️" },
        items: [
          {
            type: "number",
            q: "Examenvraag uit antwoord D: hoeveel broadcast-domeinen zijn er?",
            answer: 2,
            ok: "Juist. Elke routerinterface is een grens; switches zijn dat niet.",
            no: "Nog niet. Tel de routerinterfaces. Splitst de koppeling tussen switch B en C iets?"
          },
          { type: "selfcheck", text: "Ik heb mijn eigen uitleg in maximaal vijf zinnen geschreven en laten beoordelen (of vergeleken met D)." }
        ]
      },
      {
        title: "Betrap de leraar",
        learn: "Een AI klinkt even zelfzeker als hij fout zit. Bij twijfel geldt je cursus.",
        do:
          "<p>Een medestudent vroeg een chat om uitleg over opgave 3 en schreef dit over. Er zitten <strong>twee</strong> fouten in.</p>" +
          opdracht([
            "Lees antwoord E hieronder.",
            "Controleer elke bewering tegen je cursus of tegen je eigen berekening uit stap 2.",
            "Noteer per fout het nummer van de bewering en wat er volgens je bron moet staan.",
            "Gebruik je chat? Kies één bewering uit je eigen gesprek van stap 3, 4 of 5 en zoek ze op in je cursus."
          ]) +
          uitleg("Antwoord E · de uitleg van een medestudent", ANTWOORD_E) +
          hulp("Oplossing",
            "<ul><li><strong>Bewering 3</strong> is fout. R1 staat in serie en neemt ook spanning. Over de parallelgroep staat ongeveer 7,1 V.</li>" +
            "<li><strong>Bewering 4</strong> is fout. Bij parallelle takken krijgt de <strong>kleinste</strong> weerstand de grootste stroom: door R3 = 1 kΩ ≈ 7,1 mA, door R2 = 470 Ω ≈ 15,1 mA.</li></ul>") +
          uitleg("Wat geldt bij twijfel?",
            "<p>Je cursus of handboek. Spreekt de AI je bron tegen, dan geldt je bron, en vraag je de AI waar het verschil vandaan komt. Zonder eigen kennis merk je zo'n fout niet. Daarom leer je het zelf.</p>"),
        success: "Je vond beide fouten in E en weet welke bron het juiste antwoord geeft.",
        xp: 10,
        badge: { id: "ch7-betrapt", label: "Leraar betrapt", icon: "🔎" },
        items: [
          {
            type: "multi",
            q: "Welke twee beweringen in antwoord E zijn fout?",
            options: [
              "1 · R2 ∥ R3 ≈ 320 Ω.",
              "2 · R_tot ≈ 540 Ω en I_tot ≈ 22,2 mA.",
              "3 · Over de parallelgroep staat de volle 12 V.",
              "4 · De grootste weerstand krijgt de grootste stroom.",
              "5 · De stromen door R2 en R3 samen zijn gelijk aan I_tot."
            ],
            correct: [2, 3],
            ok: "Juist. Bewering 3 vergeet dat R1 ook spanning neemt, en bewering 4 draait de stroomdeler om.",
            no: "Nog niet. Leg elke bewering naast je eigen berekening uit stap 2 of naast antwoord A. Reken de spanning over R1 uit."
          }
        ]
      },
      {
        title: "Bewaar je studieprompt",
        learn: "Je legt het leergesprek vast in een prompt die je bij elk vak opnieuw gebruikt.",
        do:
          opdracht([
            "Maak in <code>studie</code> een bestand <code>studiePrompt.md</code>.",
            "Kopieer dit skelet erin:" + cb(STUDIEPROMPT),
            "Vervang <code>[Jouw eigen regel]</code> door iets wat je vandaag miste, bijvoorbeeld «Zeg bij elke regel of formule welk begrip ik in mijn cursus moet opzoeken.»",
            "Sla op."
          ]) +
          uitleg("Waar gaat deze prompt naartoe?",
            "<p>In de uitdaging test je hem op een grote taak. In Ch8 zet je hem in je persoonlijke repo, zodat je hem niet elke keer hoeft op te zoeken. Vergelijk eventueel met de " + dl("studiePrompt.md", "referentieversie") + ".</p>"),
        success: "<code>studiePrompt.md</code> staat in <code>studie</code>, met een eigen regel.",
        xp: 10,
        badge: { id: "ch7-prompt", label: "Studieprompt bewaard", icon: "💾" },
        items: [
          { type: "selfcheck", text: "studie/studiePrompt.md bestaat en bevat een eigen regel." }
        ]
      }
    ],
    bonus: {
      title: "Bonus · Antwoordenmachine of privéleraar?",
      intro: "Sorteer de vragen die studenten aan een AI stuurden.",
      xp: 25,
      badge: { id: "ch7-baas", label: "Privéleraar-expert", icon: "🎓" },
      items: [
        {
          type: "bucket",
          q: "Maakt deze vraag van de AI een antwoordenmachine of een privéleraar?",
          items: [
            "«Bereken de subnetten voor 192.168.10.0/24.»",
            "«Ik denk 6 hostbits. Klopt dat? Geef alleen een hint als ik fout zit.»",
            "«Maak dit ontwerp.»",
            "«Wat als R3 veel groter wordt? Laat mij eerst raden.»",
            "«Is mijn antwoord juist? Ja of nee.»"
          ],
          categories: ["Antwoordenmachine", "Privéleraar"],
          correct: [0, 1, 0, 1, 0],
          hint: "Wie doet het denkwerk na deze vraag: jij of de AI?",
          ok: "Juist. Bij een privéleraar doe jij het denkwerk en controleert de AI.",
          no: "Nog niet. Vraag je af wie na deze vraag denkt: jij, of de AI."
        }
      ]
    },
    final: {
      title: "Uitdaging · een grote taak in twintig minuten",
      body:
        '<p class="lead">Nu blijkt of je prompt werkt, op een taak die te groot is om te gokken. Kies er één.</p>' +
        opgave("<strong>A · Voeding.</strong> Ontwerp een 5 V-voeding voor maximaal 500 mA uit 230 V AC: transformator, bruggelijkrichter, afvlakcondensator en 7805. Onderbouw elke keuze met een berekening.<br><br>" +
          "<strong>B · Schoolnetwerk.</strong> Drie lokalen met elk 20 pc's, een serverlokaal en wifi. Je krijgt 192.168.20.0/24 en één router. Maak een topologie en een IP-plan, en onderbouw je keuzes.") +
        opdracht([
          "Zet een timer op 20 minuten.",
          "Schrijf op papier je eigen plan: de blokken of subnetten, met een eerste berekening.",
          "Open een nieuw gesprek, plak je prompt uit <code>studiePrompt.md</code> en vul de opgave en je plan in.",
          "Laat de leraar elke tussenstap controleren. Pas aan wat hij aanwijst.",
          "Controleer minstens één bewering van de leraar tegen je cursus.",
          "Beantwoord de examenvraag waarmee hij afsluit, en bewaar je plan als <code>studie/uitdaging.md</code>."
        ]) +
        '<p class="field-help">Zonder chat (oefenroute): lees antwoord F of G hieronder in plaats van handelingen 3 en 4. De leraar geeft feedback op een plan, maar maakt <strong>twee</strong> fouten. Heb je een echte opgave uit een ander vak die je mag delen? Gebruik die gerust, met een toegelaten dienst.</p>' +
        uitleg("Antwoord F · uitdaging A, voeding", ANTWOORD_F) +
        uitleg("Antwoord G · uitdaging B, schoolnetwerk", ANTWOORD_G) +
        hulp("Hulp bij problemen",
          '<div class="table-wrap"><table><tr><th>Situatie</th><th>Wat doe je?</th></tr>' +
          "<tr><td>De AI geeft toch meteen de hele oplossing</td><td>Stuur: «Stop. Stel me nu alleen één vraag.» Zet die regel bovenaan je prompt.</td></tr>" +
          "<tr><td>De AI zegt dat alles juist is</td><td>Vraag: «Welke tussenstap is het zwakst, en waarom?»</td></tr>" +
          "<tr><td>De AI spreekt je cursus tegen</td><td>Je cursus geldt. Vraag de AI waar het verschil vandaan komt.</td></tr>" +
          "<tr><td>Je raakt niet voorbij de eerste vraag</td><td>Vraag één hint en schrijf je gok op. Een fout antwoord is bruikbaar, geen antwoord niet.</td></tr>" +
          "</table></div>") +
        '<p class="field-help">Uitwerkingen om achteraf te vergelijken: ' + dl("voeding.md") + " · " + dl("schoolnetwerk.md") + "</p>",
      xp: 50,
      badge: { id: "ch7-meester", label: "Grote taak onderbouwd", icon: "🏆" },
      completionHtml:
        "<p>Je onderbouwde een grote taak zelf, met de AI als leraar en niet als antwoordenmachine, en je ving fouten die zelfzeker klonken. Dat is de vaardigheid: sneller leren, en toch zelf kunnen.</p>" +
        "<p>Bewaar <code>studiePrompt.md</code>. In Ch8 zet je hem in je persoonlijke repo.</p>",
      items: [
        {
          type: "multi",
          q: "A · Voeding: welke twee beweringen in antwoord F zijn fout? (Koos je B? De voeding kost je nog twee minuten.)",
          options: [
            "Na de bruggelijkrichter verlies je één diodespanning, dus ongeveer 12,0 V.",
            "Een 7805 heeft maar ongeveer 0,5 V marge nodig.",
            "9 V RMS geeft ongeveer 12,7 V piek.",
            "Bij ongeveer 5 V verschil en 0,5 A heb je een koelprofiel nodig."
          ],
          correct: [0, 1],
          ok: "Juist. In een brug geleiden twee diodes (≈ 11,3 V), en een 7805 heeft ≈ 2 V marge nodig.",
          no: "Nog niet. Tel de diodes die in een brug tegelijk geleiden. En zoek de dropout van de 7805 op in je cursus of het datablad."
        },
        {
          type: "multi",
          q: "B · Schoolnetwerk: welke twee beweringen in antwoord G zijn fout? (Koos je A? Het netwerk kost je nog twee minuten.)",
          options: [
            "Een /27 geeft 32 bruikbare hostadressen.",
            "Met deze vier subnetten is de /24 vol; een vierde lokaal past niet.",
            "Een /28 geeft 14 bruikbare adressen.",
            "De subnetten .0/27, .32/27, .64/27 en .96/28 overlappen niet."
          ],
          correct: [0, 1],
          ok: "Juist. Een /27 heeft 30 bruikbare adressen, en vanaf .112 is alles nog vrij: een vierde lokaal past op .192/27.",
          no: "Nog niet. Trek bij elk subnet het netwerk- en broadcastadres af. En tot welk adres gebruiken de vier subnetten de /24?"
        },
        { type: "selfcheck", text: "studie/uitdaging.md bestaat, elke waarde hangt aan een eis of berekening, en ik beantwoordde de examenvraag zelf." }
      ]
    }
  };
})();
