/* Inhoud voor Ch7 — AI als privéleraar: je eigen kennis versterken.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  /* ------------------------------------------------------------------ */
  /* Route 1 · de slechte vragen                                        */
  /* ------------------------------------------------------------------ */

  var SLECHT_1 =
    "Leg uit waarom de spanning van een spanningsdeler daalt bij belasting.";

  var SLECHT_2 =
    "Leg het verschil uit tussen een switch en een router.";

  var SLECHT_3 =
    "Los op: bereken de stroom door R3.";

  var SLECHT_4 =
    "Bereken de subnetten voor 192.168.10.0/24 met vier afdelingen van 50 hosts.";

  var SLECHT_5 =
    "Maak dit ontwerp.";

  var SLECHT_6 =
    "Ontwerp een netwerk voor een school met drie lokalen en een serverlokaal.";

  /* ------------------------------------------------------------------ */
  /* Opgave 1 · theorievraag elektronica                                */
  /* ------------------------------------------------------------------ */

  var E1_P1 =
    "Je bent mijn privéleraar elektronica voor een eerstejaars. Ik leer voor een\n" +
    "examen. Geef me nog geen uitleg en geen oplossing.\n" +
    "\n" +
    "Stel me eerst drie korte vragen om te peilen wat ik al weet over\n" +
    "spanningsdelers en over wat er gebeurt als je een belasting aansluit.\n" +
    "Wacht daarna op mijn antwoorden.";

  var E1_P2 =
    "Dit zijn mijn antwoorden: [plak je eigen antwoorden].\n" +
    "Waar zit mijn denkfout of mijn ontbrekende stap? Stel één gerichte tegenvraag\n" +
    "die me zelf laat inzien wat er met de weerstand gebeurt als de lamp\n" +
    "parallel aan R2 komt. Geef nog steeds geen volledige uitleg.";

  var E1_P3 =
    "Ik denk nu: de lamp staat parallel aan R2, dus de vervangingsweerstand van dat\n" +
    "deel wordt kleiner dan R2. Daardoor krijgt dat deel een kleiner aandeel van de\n" +
    "totale spanning. Klopt deze tussenstap? Geef alleen een hint als ik fout zit.";

  var E1_P4 =
    "Waarom daalt de spanning juist, en niet gewoon de stroom? En wat als de lamp\n" +
    "een veel grotere weerstand had dan R2 — zou de daling dan groot of klein zijn?";

  var E1_P5 =
    "Ik leg het nu in eigen woorden uit: [jouw uitleg].\n" +
    "Beoordeel mijn uitleg: wat is juist, wat ontbreekt, en welke zin zou een\n" +
    "examinator te vaag vinden? Stel daarna één examenvraag over een andere\n" +
    "belasting, zonder het antwoord te geven.";

  /* ------------------------------------------------------------------ */
  /* Opgave 2 · theorievraag ICT/netwerken                              */
  /* ------------------------------------------------------------------ */

  var N1_P1 =
    "Je bent mijn privéleraar netwerken voor een eerstejaars. Ik leer over\n" +
    "broadcast- en collision-domeinen. Geef nog geen uitleg.\n" +
    "\n" +
    "Stel me eerst drie vragen: wat een switch met een broadcast doet, wat een\n" +
    "router met een broadcast doet, en wat er gebeurt als twee switches aan\n" +
    "elkaar hangen. Wacht op mijn antwoorden.";

  var N1_P2 =
    "Mijn antwoorden: [plak je antwoorden].\n" +
    "Waar zit mijn denkfout? Stel één tegenvraag over wat er gebeurt als ik twee\n" +
    "switches zonder router verbind. Geef nog geen volledige uitleg.";

  var N1_P3 =
    "Ik denk nu: een switch stuurt een broadcast naar alle poorten behalve de\n" +
    "inkomende, dus ook naar de uplink naar switch 2. Switch 2 doet hetzelfde naar\n" +
    "pc3 en pc5. Klopt deze tussenstap? Geef alleen een hint als ik fout zit.";

  var N1_P4 =
    "Waarom splitst een router het broadcast-domein wel en een switch niet?\n" +
    "En wat als ik de twee switches met een VLAN verbind in plaats van met een\n" +
    "router?";

  var N1_P5 =
    "Ik leg het uit in eigen woorden: [jouw uitleg].\n" +
    "Beoordeel mijn uitleg en stel daarna één examenvraag over een netwerk met\n" +
    "drie switches en één router, zonder het antwoord te geven.";

  /* ------------------------------------------------------------------ */
  /* Opgave 3 · kleine oefening elektronica                             */
  /* ------------------------------------------------------------------ */

  var E2_P1 =
    "Je bent mijn privéleraar elektronica. Geef me geen oplossing.\n" +
    "Vraag me eerst welke wet of welke stap ik als eerste moet gebruiken om de\n" +
    "stroom door R3 te vinden, en waarom. Wacht op mijn antwoord.";

  var E2_P2 =
    "Ik denk: eerst R2 en R3 parallel vervangen, dan die vervangingsweerstand\n" +
    "optellen bij R1. Klopt de volgorde? Geef alleen een hint als ik fout zit.";

  var E2_P3 =
    "Mijn berekening: R2 || R3 = (470 · 1000) / (470 + 1000) = 319,7 Ω.\n" +
    "R_tot = 220 + 319,7 = 539,7 Ω. I_tot = 12 / 539,7 = 22,2 mA.\n" +
    "Controleer alleen mijn tussenstappen.";

  var E2_P4 =
    "Waarom is de stroom door R3 kleiner dan door R2? En wat als R3 veel groter\n" +
    "wordt — wat gebeurt er dan met de stroom door R2?";

  var E2_P5 =
    "Ik leg mijn volledige oplossing stap voor stap uit: [jouw uitwerking].\n" +
    "Beoordeel mijn redenering en stel één variant met andere weerstanden,\n" +
    "zonder het antwoord te geven.";

  /* ------------------------------------------------------------------ */
  /* Opgave 4 · kleine oefening ICT/netwerken                           */
  /* ------------------------------------------------------------------ */

  var N2_P1 =
    "Je bent mijn privéleraar netwerken. Geef me geen tabel of oplossing.\n" +
    "Vraag me eerst hoeveel hostbits ik nodig heb voor 50 hosts en waarom.\n" +
    "Wacht op mijn antwoord.";

  var N2_P2 =
    "Ik denk 6 hostbits, want 2^6 = 64 en 64 − 2 = 62 bruikbare hosts.\n" +
    "Klopt dat? Geef alleen een hint als ik fout zit.";

  var N2_P3 =
    "Ik reken nu zelf de vier netwerkadressen uit: .0, .64, .128, .192.\n" +
    "Mijn eerste hostrange is .1 tot .62 en mijn broadcast is .63.\n" +
    "Controleer alleen mijn tussenstappen.";

  var N2_P4 =
    "Waarom blijven er twee adressen per subnet onbruikbaar? En wat als ik 60\n" +
    "hosts per afdeling nodig had — verandert mijn masker dan?";

  var N2_P5 =
    "Ik leg mijn IP-plan uit: [jouw tabel en redenering].\n" +
    "Beoordeel mijn plan en geef één examenvraag met een ander masker,\n" +
    "zonder het antwoord te geven.";

  /* ------------------------------------------------------------------ */
  /* Opgave 5 · grote taak elektronica                                  */
  /* ------------------------------------------------------------------ */

  var E3_P1 =
    "Je bent mijn privéleraar elektronica. Ik moet een 5 V-voeding ontwerpen voor\n" +
    "maximaal 500 mA uit 230 V AC. Geef nog geen ontwerp.\n" +
    "\n" +
    "Stel me eerst vragen over de eisen en over de deelstappen die ik nodig heb.\n" +
    "Wacht op mijn antwoorden.";

  var E3_P2 =
    "Mijn plan: transformator 230/9 V, bruggelijkrichter, afvlakcondensator,\n" +
    "7805. Waar zit een risico of een ontbrekende stap? Stel één vraag, geen\n" +
    "volledig ontwerp.";

  var E3_P3 =
    "Mijn berekening: 9 V RMS geeft ongeveer 12,7 V piek. Na twee diodes\n" +
    "ongeveer 11,3 V. De 7805 heeft minstens 7 V nodig. Klopt mijn tussenstap?\n" +
    "Controleer alleen wat ik schrijf.";

  var E3_P4 =
    "Waarom heeft de 7805 minstens 2 V meer nodig aan de ingang? En wat als de\n" +
    "stroom 1 A wordt — welke onderdelen moet ik dan opnieuw bekijken?";

  var E3_P5 =
    "Ik verdedig mijn ontwerp: [jouw blokken, waarden en berekeningen].\n" +
    "Beoordeel mijn onderbouwing en stel één ontwerpvraag, zonder het antwoord\n" +
    "te geven.";

  /* ------------------------------------------------------------------ */
  /* Opgave 6 · grote taak ICT/netwerken                                */
  /* ------------------------------------------------------------------ */

  var N3_P1 =
    "Je bent mijn privéleraar netwerken. Ik ontwerp een schoolnetwerk met drie\n" +
    "lokalen van 20 pc's, een serverlokaal en wifi, op 192.168.20.0/24 met één\n" +
    "router. Geef nog geen ontwerp.\n" +
    "\n" +
    "Stel me eerst vragen over de eisen: hoeveel hosts per lokaal, welke diensten\n" +
    "de servers leveren en of de lokalen elkaar mogen bereiken.";

  var N3_P2 =
    "Mijn plan: een core switch, drie access switches, een switch in het\n" +
    "serverlokaal en een accesspoint. Per lokaal een eigen VLAN.\n" +
    "Waar zit een risico of een ontbrekende stap? Stel één vraag, geen ontwerp.";

  var N3_P3 =
    "Ik maak nu zelf het IP-plan. Lokaal 1: 192.168.20.0/27, lokaal 2:\n" +
    "192.168.20.32/27, lokaal 3: 192.168.20.64/27, servers: 192.168.20.96/28.\n" +
    "Controleer alleen mijn tussenstappen.";

  var N3_P4 =
    "Waarom een VLAN per lokaal in plaats van één groot netwerk? En wat als de\n" +
    "school een vierde lokaal krijgt — past dat nog in mijn plan?";

  var N3_P5 =
    "Ik verdedig mijn ontwerp: [jouw topologie, IP-plan en keuzes].\n" +
    "Beoordeel mijn onderbouwing en stel één ontwerpvraag, zonder het antwoord\n" +
    "te geven.";

  /* ------------------------------------------------------------------ */
  /* Herbruikbare prompt en procesbewijs                                */
  /* ------------------------------------------------------------------ */

  var HERBRUIKBAAR =
    "Je bent mijn privéleraar [vak] voor een eerstejaars. Ik leer voor een examen.\n" +
    "Mijn doel is dat ik het op het einde zelf kan uitleggen en toepassen, niet dat\n" +
    "ik een antwoord kopieer.\n" +
    "\n" +
    "Regels:\n" +
    "- Geef nog geen volledige oplossing of uitwerking.\n" +
    "- Stel me eerst vragen om te peilen wat ik al weet.\n" +
    "- Geef hints en tegenvragen in plaats van het antwoord.\n" +
    "- Wijs mijn denkfout aan en leg uit waarom die stap fout is.\n" +
    "- Laat mij zelf rekenen of redeneren en controleer alleen mijn tussenstappen.\n" +
    "- Sluit af met één examenvraag of variant, zonder het antwoord te geven.\n" +
    "\n" +
    "Mijn opgave: [plak hier de opgave of je vraag].\n" +
    "Mijn eigen eerste idee: [wat je zelf al denkt].";

  var PROCESBEWIJS =
    "# Procesbewijs · AI als privéleraar\n" +
    "\n" +
    "- Vak en type opgave:\n" +
    "- Mijn eigen eerste idee vóór de uitleg:\n" +
    "- De denkfout die de agent mij liet vinden:\n" +
    "- Eén bewering die ik tegen mijn cursus controleerde:\n" +
    "- Mijn uitleg in eigen woorden, en de examenvraag die ik kreeg:";

  /* ------------------------------------------------------------------ */
  /* Inline SVG-schema's                                                */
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

  var SVG_FIVE = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="fvTitle fvDesc">
  <title id="fvTitle">Het leergesprek in vijf stappen</title>
  <desc id="fvDesc">Activeer wat je weet, vraag om hints, los zelf op, zoek de denkfout en leg terug uit. Daarna volgen de doorvragen waarom en wat als.</desc>
  <defs><marker id="fvArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="130" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="85" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">1 · Activeren</text>
  <text x="85" y="80" text-anchor="middle" font-size="11" fill="#14232b">Zeg eerst zelf</text>
  <text x="85" y="96" text-anchor="middle" font-size="11" fill="#14232b">wat je denkt.</text>
  <rect x="170" y="30" width="130" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="235" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">2 · Hints</text>
  <text x="235" y="80" text-anchor="middle" font-size="11" fill="#14232b">Vraag om een</text>
  <text x="235" y="96" text-anchor="middle" font-size="11" fill="#14232b">hint, niet om de</text>
  <text x="235" y="112" text-anchor="middle" font-size="11" fill="#14232b">oplossing.</text>
  <rect x="320" y="30" width="130" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="385" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">3 · Zelf doen</text>
  <text x="385" y="80" text-anchor="middle" font-size="11" fill="#14232b">Jij rekent of</text>
  <text x="385" y="96" text-anchor="middle" font-size="11" fill="#14232b">redeneert; de</text>
  <text x="385" y="112" text-anchor="middle" font-size="11" fill="#14232b">agent wacht.</text>
  <rect x="470" y="30" width="130" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="535" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">4 · Fout zoeken</text>
  <text x="535" y="80" text-anchor="middle" font-size="11" fill="#14232b">Waar zit de</text>
  <text x="535" y="96" text-anchor="middle" font-size="11" fill="#14232b">denkfout, en</text>
  <text x="535" y="112" text-anchor="middle" font-size="11" fill="#14232b">waarom?</text>
  <rect x="620" y="30" width="120" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="680" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">5 · Uitleggen</text>
  <text x="680" y="80" text-anchor="middle" font-size="11" fill="#14232b">Leg terug uit</text>
  <text x="680" y="96" text-anchor="middle" font-size="11" fill="#14232b">en laat je</text>
  <text x="680" y="112" text-anchor="middle" font-size="11" fill="#14232b">toetsen.</text>
  <line x1="150" y1="75" x2="168" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#fvArrow)"/>
  <line x1="300" y1="75" x2="318" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#fvArrow)"/>
  <line x1="450" y1="75" x2="468" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#fvArrow)"/>
  <line x1="600" y1="75" x2="618" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#fvArrow)"/>
  <rect x="120" y="175" width="240" height="60" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="240" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">«Waarom?»</text>
  <text x="240" y="220" text-anchor="middle" font-size="12" fill="#14232b">Laat de redenering zien.</text>
  <rect x="400" y="175" width="240" height="60" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="520" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">«Wat als…?»</text>
  <text x="520" y="220" text-anchor="middle" font-size="12" fill="#14232b">Herken de regel in een nieuwe situatie.</text>
  <text x="380" y="270" text-anchor="middle" font-size="13" fill="#4a5c66">Twee doorvragen die je bijna altijd gebruikt, ongeacht het vak.</text>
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

  window.COURSE = {
    id: "ch7",
    kicker: "Hoofdstuk 7 · Elektronica-ICT",
    title: "AI als privéleraar: je eigen kennis versterken",
    mission: "Gebruik AI als privéleraar zonder je eigen denkwerk uit te besteden.",
    objectives: [
      "Probeer eerst zelf.",
      "Vraag gerichte hints.",
      "Leg de oplossing zelf uit en controleer met een nieuwe oefening."
    ],
    intro: {
      eyebrow: "Hoofdstuk 7 · Elektronica-ICT · eerste jaar",
      title: "AI als privéleraar: je eigen kennis versterken",
      lead:
        "Een AI-agent weet veel meer dan jij en kan je bijna alles uitleggen. Dat maakt hem gevaarlijk handig. In dit hoofdstuk leer je hem als privéleraar gebruiken, zodat de kennis op het einde bij jou zit.",
      body:
        "<p>In Ch1 leerde je een vage opdracht omzetten in een precieze prompt en het antwoord tegen de bron controleren. In Ch6 leerde je een grotere opdracht opsplitsen en laten reviewen. Die vaardigheden gebruik je hier voor iets anders dan een vault bouwen: je eigen vakken leren.</p>" +
        "<p>Je kunt een antwoord kopiëren zonder er iets van te begrijpen. Het examen leg je dan alleen af met wat je zelf hebt opgestoken. Dit hoofdstuk toont het verschil tussen AI als <strong>antwoordenmachine</strong> en AI als <strong>privéleraar</strong>. Bij de tweede blijft de kennis uiteindelijk bij jou.</p>" +
        "<p>Je werkt met fictieve opgaven uit elektronica en ICT, van hetzelfde niveau als in je lessen. Je hebt geen account nodig: elk voorbeeld bevat een slechte en een goede route, en je kunt de gesprekken ook op papier of in de oefenuitvoer volgen.</p>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>#</th><th>Type</th><th>Vak</th><th>Wat je oefent</th></tr>" +
        "<tr><td>1</td><td>Theorievraag</td><td>Elektronica</td><td>Je eigen denkfout vinden bij een concept</td></tr>" +
        "<tr><td>2</td><td>Theorievraag</td><td>ICT/netwerken</td><td>Begrip toetsen met «wat als…?»</td></tr>" +
        "<tr><td>3</td><td>Kleine oefening</td><td>Elektronica</td><td>Tussenstappen zelf zetten</td></tr>" +
        "<tr><td>4</td><td>Kleine oefening</td><td>ICT/netwerken</td><td>Een procedure zelf uitleggen</td></tr>" +
        "<tr><td>5</td><td>Grote taak</td><td>Elektronica</td><td>Eisen, plan en review per stap</td></tr>" +
        "<tr><td>6</td><td>Grote taak</td><td>ICT/netwerken</td><td>Ontwerpkeuzes en trade-offs</td></tr>" +
        "</table></div>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je loopt vast op een oefening. Je typt «los dit op», krijgt een volledige uitwerking, kopieert ze netjes over en denkt dat je het snapt. De avond voor het examen probeer je een gelijkaardige oefening en je zit meteen opnieuw vast: je herkent de stappen niet, want je hebt de redenering nooit zelf gezet. De oplossing stond in je schrift, maar niet in je hoofd.</p>" +
        "<p>In dit hoofdstuk leer je de AI als privéleraar gebruiken: eerst zelf denken, om hints vragen, je denkfout zoeken en het op het einde zelf uitleggen. Je oefent dat met zes herkenbare opgaven uit elektronica en ICT, van een theorievraag tot een grote taak. Zo blijft de kennis bij jou en niet in de chat.</p></div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>elf stappen</strong>. Elke stap heeft minstens één controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen chataccount nodig</strong>: elk voorbeeld bevat een slechte en een goede route.</li>" +
        "</ul></div>" +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score. Gebruik in een chatdienst alleen de fictieve oefentekst en nooit echte studiegegevens of persoonlijke gegevens.</p></div>"
    },
    steps: [
      {
        title: "Waarom «los dit op» niet werkt",
        learn:
          "De meeste studenten sturen één van drie korte opdrachten. Die geven de agent te weinig informatie over jouw vertrekpunt. Een <strong>privéleraar</strong> werkt anders: hij stelt eerst vragen, laat jou proberen, wijst je denkfout aan en vraagt je op het einde om het zelf uit te leggen.",
        do:
          "<p>Vergelijk de drie opdrachten hieronder met wat je terugkrijgt.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Wat je typt</th><th>Wat je terugkrijgt</th><th>Waarom je er weinig van leert</th></tr>" +
          "<tr><td>«Los dit op.»</td><td>Een volledige uitwerking.</td><td>Je leest het resultaat, niet de redenering. Je eigen denkfout blijft verborgen.</td></tr>" +
          "<tr><td>«Maak geen fouten.»</td><td>Een antwoord dat zelfzeker klinkt.</td><td>De agent weet niet waar jij twijfelt. «Geen fouten» is geen opdracht die je achteraf kunt controleren.</td></tr>" +
          "<tr><td>«Is dit juist? Ja of nee.»</td><td>«Ja.» of «Nee.»</td><td>Je leert niet waarom. Bij «nee» weet je nog niet welke stap fout liep.</td></tr>" +
          "</table></div>" +
          "<p>Daar komt een tweede gewoonte bij: de oplossing niet nalezen en niet doorvragen. Je krijgt een antwoord, je knikt, je sluit het venster. De agent heeft dan gewerkt; jij niet.</p>" +
          cb("Los dit op.\n\nMaak geen fouten.\n\nIs dit juist? Ja of nee.") +
          "<p>Een privéleraar werkt anders. Die stelt eerst vragen, laat jou proberen, wijst je denkfout aan en vraagt je op het einde om het zelf uit te leggen. De agent kan dat ook. Je moet hem alleen zo opdracht geven.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Antwoordenmachine</th><th>Privéleraar</th></tr>" +
          "<tr><td>Jij vraagt, hij antwoordt.</td><td>Hij vraagt, jij denkt, hij reageert.</td></tr>" +
          "<tr><td>Het antwoord is het eindpunt.</td><td>Jouw begrip is het eindpunt.</td></tr>" +
          "<tr><td>Je controleert niets.</td><td>Je controleert de uitleg tegen je cursus.</td></tr>" +
          "<tr><td>Je kunt het niet zonder de AI.</td><td>Je kunt het uitleggen zonder de AI.</td></tr>" +
          "</table></div>" +
          fig(SVG_MACHINE, "Links blijft het antwoord het eindpunt; rechts is jouw begrip het eindpunt.") +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt in eigen woorden uitleggen waarom «los dit op» en «maak geen fouten» allebei te weinig informatie geven om iets van te leren.</p></div>',
        success:
          "Je kunt aanwijzen waarom een korte opdracht jouw vertrekpunt en je twijfel verbergt.",
        xp: 10,
        badge: { id: "ch7-antwoordenmachine", label: "Antwoordenmachine herkend", icon: "🚫" },
        items: [
          {
            type: "single",
            q: "Waarom leert «Los dit op.» je weinig?",
            options: [
              "Je leest het resultaat, maar niet de redenering en je eigen denkfout blijft verborgen.",
              "De agent geeft nooit een volledige uitwerking.",
              "De opdracht is te lang en te precies."
            ],
            correct: 0,
            ok: "Juist. Je ziet het antwoord, maar niet waar jouw redenering misloopt.",
            no: "Nog niet. Kijk naar wat je terugkrijgt en wat je zelf niet ziet."
          },
          {
            type: "multi",
            q: "Welke twee gewoonten zorgen ervoor dat je weinig leert, ook als het antwoord juist is?",
            options: [
              "De oplossing niet nalezen.",
              "Niet doorvragen.",
              "De uitleg tegen je cursus controleren.",
              "Eerst zelf proberen."
            ],
            correct: [0, 1],
            ok: "Juist. Nalezen en doorvragen zijn precies wat je dan overslaat.",
            no: "Nog niet. Kijk naar wat je nalaat nadat je een antwoord kreeg."
          },
          {
            type: "selfcheck",
            text: "Ik kan in eigen woorden uitleggen waarom «los dit op» en «maak geen fouten» te weinig informatie geven."
          }
        ]
      },
      {
        title: "Waarom zelf leren als de AI het al kan?",
        learn:
          "Voor veel oefeningen lost een AI-agent het sneller en vaak correcter op dan jij. Dat is geen reden om het niet te leren. De vraag is: <strong>wat moet jij kunnen wanneer de AI niet naast je zit?</strong>",
        do:
          "<ul>" +
          "<li><strong>Je moet de uitvoer kunnen beoordelen.</strong> Een agent klinkt zelfzeker, ook wanneer hij fout zit. Zonder eigen kennis kun je een fout niet onderscheiden van een juist antwoord. Je controleert dan alleen of het antwoord mooi geformuleerd is.</li>" +
          "<li><strong>Je moet kunnen bijsturen en toepassen.</strong> Een examen of lab geeft je een variant die niet in je chatgeschiedenis staat. Je moet de regel herkennen in een nieuwe situatie, niet alleen het voorbeeld van de agent herkennen.</li>" +
          "<li><strong>De verantwoordelijkheid blijft bij jou.</strong> In het lab, op stage en later in je job onderteken jij de beslissing. Je moet kunnen uitleggen waarom een ontwerp of een meting klopt, ook als de AI het voorstel deed.</li>" +
          "</ul>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>De AI kan…</th><th>Jij moet kunnen…</th></tr>" +
          "<tr><td>een uitwerking geven</td><td>beoordelen of ze klopt</td></tr>" +
          "<tr><td>een standaardantwoord geven</td><td>een variant herkennen en aanpassen</td></tr>" +
          "<tr><td>overtuigend klinken</td><td>een fout herkennen</td></tr>" +
          "<tr><td>het werk doen</td><td>de verantwoordelijkheid dragen</td></tr>" +
          "</table></div>" +
          "<p>Daarom is de agent hier een <strong>privéleraar</strong> en geen antwoordenmachine. Hij weet veel meer dan jij, maar de kennis moet op het einde bij jou zitten. Het examen, het lab en je job meten jou, niet de AI. Gebruik de AI dus om sneller te leren, niet om het leren te vervangen.</p>" +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt één situatie noemen waarin een juist AI-antwoord je toch niet helpt, omdat jij het niet kunt beoordelen of toepassen.</p></div>',
        success:
          "Je kunt uitleggen waarom je zelf moet kunnen beoordelen, bijsturen en verantwoordelijkheid dragen.",
        xp: 10,
        badge: { id: "ch7-eigen-oordeel", label: "Eigen oordeel", icon: "🧠" },
        items: [
          {
            type: "single",
            q: "Wat moet jij kunnen wanneer de AI niet naast je zit?",
            options: [
              "De uitvoer beoordelen, bijsturen en de verantwoordelijkheid dragen.",
              "Alleen het antwoord van de agent herinneren.",
              "De chatgeschiedenis opnieuw openen."
            ],
            correct: 0,
            ok: "Juist. Beoordelen, toepassen en verantwoordelijkheid zijn de kern.",
            no: "Nog niet. Denk aan het examen, het lab en je job zonder de AI."
          },
          {
            type: "text",
            q: "Noem één situatie waarin een juist AI-antwoord je toch niet helpt.",
            placeholder: "Bijvoorbeeld: op het examen krijg ik een variant die niet in mijn chatgeschiedenis staat.",
            min: 10
          },
          {
            type: "selfcheck",
            text: "Ik kan één situatie noemen waarin een juist AI-antwoord mij niet helpt omdat ik het niet kan beoordelen of toepassen."
          }
        ]
      },
      {
        title: "Het leergesprek in vijf stappen",
        learn:
          "Elk voorbeeld in dit hoofdstuk volgt dezelfde vijf stappen. Je hoeft ze niet allemaal in één bericht te stoppen; het is een gesprek. Twee doorvragen gebruik je bijna altijd: <strong>«Waarom?»</strong> en <strong>«Wat als…?»</strong>.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Stap</th><th>Wat je doet</th><th>Voorbeeldvraag</th></tr>" +
          "<tr><td>1 · Activeer wat je al weet</td><td>Zeg eerst zelf wat je denkt. Zo ziet de agent je vertrekpunt.</td><td>«Ik denk dat de stroom overal gelijk blijft omdat… Klopt mijn redenering?»</td></tr>" +
          "<tr><td>2 · Vraag om hints, niet om de oplossing</td><td>Laat je stap voor stap bijsturen.</td><td>«Geef me nog geen uitwerking. Welke wet moet ik hier als eerste gebruiken?»</td></tr>" +
          "<tr><td>3 · Los zelf op of formuleer zelf</td><td>Jij doet het denkwerk, de agent wacht.</td><td>«Ik reken nu zelf verder. Zeg alleen of mijn tussenstap klopt.»</td></tr>" +
          "<tr><td>4 · Vraag naar de fout en het waarom</td><td>Niet «is dit juist», maar «waar zit de denkfout».</td><td>«Waar zit de fout in mijn redenering, en waarom is die stap fout?»</td></tr>" +
          "<tr><td>5 · Leg terug uit en laat je toetsen</td><td>Bewijs dat de kennis bij jou zit.</td><td>«Ik leg het nu in eigen woorden uit. Beoordeel mijn uitleg en stel één examenvraag.»</td></tr>" +
          "</table></div>" +
          fig(SVG_FIVE, "De vijf stappen in volgorde, met de twee doorvragen die je bijna altijd gebruikt.") +
          "<p>De twee doorvragen, ongeacht het vak:</p>" +
          "<ul>" +
          "<li><strong>«Waarom?»</strong> — laat de agent de redenering achter een formule of regel tonen.</li>" +
          "<li><strong>«Wat als…?»</strong> — laat je zien of je de regel ook in een nieuwe situatie herkent. Dat is precies wat een examen vraagt.</li>" +
          "</ul>" +
          cb(
            "1 · Activeer wat je al weet\n" +
            "«Ik denk dat … Klopt mijn redenering?»\n\n" +
            "2 · Vraag om hints, niet om de oplossing\n" +
            "«Geef me nog geen uitwerking. Welke wet moet ik hier als eerste gebruiken?»\n\n" +
            "3 · Los zelf op of formuleer zelf\n" +
            "«Ik reken nu zelf verder. Zeg alleen of mijn tussenstap klopt.»\n\n" +
            "4 · Vraag naar de fout en het waarom\n" +
            "«Waar zit de fout in mijn redenering, en waarom is die stap fout?»\n\n" +
            "5 · Leg terug uit en laat je toetsen\n" +
            "«Ik leg het nu in eigen woorden uit. Beoordeel mijn uitleg en stel één examenvraag.»\n\n" +
            "Doorvragen: «Waarom?» en «Wat als…?»"
          ) +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt de vijf stappen in volgorde noemen en bij elke stap één vraag formuleren die je zelf zou stellen.</p></div>',
        success:
          "Je kent de vijf stappen en je weet wanneer je «waarom?» en «wat als…?» inzet.",
        xp: 10,
        badge: { id: "ch7-vijf-stappen", label: "Vijf stappen", icon: "🪜" },
        items: [
          {
            type: "number",
            q: "Hoeveel stappen heeft het leergesprek?",
            answer: 5,
            ok: "Juist. Vijf stappen, van activeren tot terug uitleggen.",
            no: "Nog niet. Tel de rijen in de tabel hierboven."
          },
          {
            type: "multi",
            q: "Welke twee doorvragen gebruik je bijna altijd?",
            options: ["«Waarom?»", "«Wat als…?»", "«Is dit juist?»", "«Los dit op.»"],
            correct: [0, 1],
            ok: "Juist. Waarom en wat als laten je de regel begrijpen en toepassen.",
            no: "Nog niet. Kijk naar de twee doorvragen onder het schema."
          },
          {
            type: "single",
            q: "Wat doe je in stap 1?",
            options: [
              "Zeg eerst zelf wat je denkt, zodat de agent je vertrekpunt ziet.",
              "Vraag meteen de volledige oplossing.",
              "Sluit het gesprek af."
            ],
            correct: 0,
            ok: "Juist. Je vertrekpunt maakt je denkfout zichtbaar.",
            no: "Nog niet. Stap 1 heet «Activeer wat je al weet»."
          },
          {
            type: "selfcheck",
            text: "Ik kan de vijf stappen in volgorde noemen en bij elke stap één vraag formuleren."
          }
        ]
      },
      {
        title: "1 · Theorievraag elektronica",
        learn:
          "Dit is een <strong>theorievraag</strong>: je moet een verschijnsel uitleggen, niet alleen een getal berekenen. De valkuil is dat een net antwoord over «inwendige weerstand» of «Thevenin» overtuigend klinkt, terwijl je zelf nog steeds niet weet waarom de belasting de deler verandert.",
        do:
          "<blockquote>Een spanningsdeler met R1 en R2 levert onbelast 5 V over R2. Je sluit een lamp op de uitgang aan. De spanning over R2 zakt naar 4,2 V. Verklaar waarom de spanning daalt.</blockquote>" +
          fig(SVG_DIVIDER, "Onbelast staat er 5 V over R2; met de lamp parallel aan R2 zakt de spanning naar 4,2 V.") +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_1) +
          "<p>Je krijgt waarschijnlijk een alinea zoals: «De belasting staat parallel aan R2, waardoor de vervangingsweerstand daalt. Daardoor verandert de verhouding van de deler en daalt de uitgangsspanning. Dit kun je modelleren met de inwendige weerstand of de Thevenin-vervangschakeling.»</p>" +
          "<p>Dat antwoord is niet fout. Toch leert het je weinig:</p>" +
          "<ul>" +
          "<li>Je ziet niet <strong>waar jouw eigen denkfout</strong> zat, want je hebt niets over je eigen redenering verteld.</li>" +
          "<li>Je leest «vervangingsweerstand daalt» en denkt dat je het snapt, maar je kunt het waarschijnlijk niet opnieuw uitleggen.</li>" +
          "<li>Je hebt geen idee of je dit op het examen in een <strong>andere</strong> schakeling herkent.</li>" +
          "<li>Je hebt de uitleg niet tegen je cursus gecontroleerd.</li>" +
          "</ul>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(E1_P1) +
          '<p class="field-help"><em>De agent stelt vragen zoals: «Wat is de formule voor de uitgangsspanning van een onbelaste deler?», «Wat betekent het dat de lamp parallel aan R2 staat?» en «Wat gebeurt er met de totale weerstand als je twee weerstanden parallel zet?»</em></p>' +
          "<p>Je antwoordt zelf, ook als je twijfelt. Twijfel is hier nuttig: dat is precies wat de agent moet zien.</p>" +
          "<p><strong>Prompt 2 · laat je denkfout zoeken</strong></p>" +
          cb(E1_P2) +
          '<p class="field-help"><em>De agent wijst bijvoorbeeld aan dat je de lamp als een extra weerstand naast R2 vergat, en vraagt: «Als de lamp een weerstand heeft, wordt de totale weerstand tussen de uitgangsklemmen groter of kleiner dan R2 alleen?»</em></p>' +
          "<p><strong>Prompt 3 · jij redeneert, de agent controleert</strong></p>" +
          cb(E1_P3) +
          '<p class="field-help"><em>De agent bevestigt of corrigeert alleen die ene stap. Jij gaat zelf verder.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(E1_P4) +
          '<p class="field-help"><em>De agent legt de spanningsverhouding uit en laat je zien dat een «lichte» belasting (grote weerstand) de deler bijna niet verstoort. Dit is de «wat als»-vraag waarmee je de regel leert toepassen.</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(E1_P5) +
          '<p class="field-help"><em>De agent beoordeelt je uitleg en geeft je een nieuwe oefening. Jij lost die eerst zelf op.</em></p>' +
          '<div class="block warn"><h3>Verificatie</h3><p>Een agent kan ook in de elektronica zelfzeker fout zitten. Controleer de kern altijd tegen je cursus of handboek: de formule van de deler, de regel voor parallelle weerstanden en de conclusie over de spanningsverhouding. Klopt de uitleg van de agent niet met je bron, dan geldt je bron. Noteer het verschil.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt zonder de AI in drie zinnen uitleggen waarom de spanning daalt, en je kunt één situatie noemen waarin de daling klein blijft. Je hebt minstens één bewering van de agent tegen je cursus gecontroleerd.</p></div>',
        success:
          "Je kunt de daling in eigen woorden uitleggen, een situatie met een kleine daling noemen en je hebt één bewering gecontroleerd.",
        xp: 10,
        badge: { id: "ch7-deler", label: "Deler doorgrond", icon: "⚡" },
        items: [
          {
            type: "single",
            q: "Waarom daalt de spanning over R2 als je de lamp aansluit?",
            options: [
              "De lamp staat parallel aan R2, waardoor de vervangingsweerstand daalt en dat deel een kleiner aandeel van de spanning krijgt.",
              "De lamp verhoogt de totale weerstand, waardoor R2 meer spanning krijgt.",
              "De bron levert plots minder spanning."
            ],
            correct: 0,
            ok: "Juist. De parallelschakeling verlaagt de vervangingsweerstand en verandert de spanningsverhouding.",
            no: "Nog niet. Denk aan wat een extra weerstand parallel doet met de vervangingsweerstand."
          },
          {
            type: "single",
            q: "Wanneer blijft de daling van de uitgangsspanning klein?",
            options: [
              "Als de belasting een veel grotere weerstand heeft dan R2.",
              "Als de belasting een veel kleinere weerstand heeft dan R2.",
              "Als je de lamp in serie met R1 zet."
            ],
            correct: 0,
            ok: "Juist. Een «lichte» belasting met grote weerstand verstoort de deler bijna niet.",
            no: "Nog niet. Een grote belastingsweerstand laat de deler bijna ongemoeid."
          },
          {
            type: "selfcheck",
            text: "Ik heb minstens één bewering van de agent tegen mijn cursus of handboek gecontroleerd."
          }
        ]
      },
      {
        title: "2 · Theorievraag ICT/netwerken",
        learn:
          "Dit is opnieuw een <strong>theorievraag</strong>, maar nu over een netwerk. Veel studenten denken dat een switch broadcasts tegenhoudt. De vraag test precies dat misverstand.",
        do:
          "<blockquote>Een schoolnetwerk heeft twee switches die aan elkaar hangen. Op switch 1 staan pc1, pc2 en pc4. Op switch 2 staan pc3 en pc5. pc1 stuurt een ARP-broadcast. Verklaar waarom pc5 die broadcast ontvangt, en waarom je een router nodig hebt om het broadcast-domein te splitsen.</blockquote>" +
          "<pre>   pc1 ─┐\n   pc2 ─┼── switch 1 ────── switch 2 ─┬── pc3\n   pc4 ─┘                              └── pc5</pre>" +
          fig(SVG_BROADCAST, "Switch 1 floodt de broadcast naar alle poorten behalve de inkomende, ook over de uplink naar switch 2.") +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_2) +
          "<p>Je krijgt een algemeen antwoord over OSI-lagen: «Een switch werkt op laag 2 met MAC-adressen, een router op laag 3 met IP-adressen.» Dat is juist, maar het zegt niets over de broadcast in <strong>jouw</strong> tekening. Je leert niet waarom pc5 het bericht ziet, en je ontdekt je eigen misvatting niet.</p>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(N1_P1) +
          '<p class="field-help"><em>De agent vraagt bijvoorbeeld: «Naar welke poorten stuurt een switch een broadcast?», «Wat doet een router standaard met een broadcast?» en «Wat is het broadcast-domein van switch 1 als switch 2 eraan hangt?»</em></p>' +
          "<p><strong>Prompt 2 · laat je denkfout zoeken</strong></p>" +
          cb(N1_P2) +
          '<p class="field-help"><em>De agent merkt bijvoorbeeld op dat je dacht dat switch 2 de broadcast tegenhoudt, en vraagt: «Als switch 2 geen router is, weet hij dan welke pc\'s achter hem zitten voordat hij een broadcast verstuurt?»</em></p>' +
          "<p><strong>Prompt 3 · jij redeneert, de agent controleert</strong></p>" +
          cb(N1_P3) +
          '<p class="field-help"><em>De agent bevestigt of corrigeert alleen die stap.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(N1_P4) +
          '<p class="field-help"><em>De agent legt uit dat een router op laag 3 een broadcast standaard niet doorstuurt, en dat een VLAN een logische scheiding maakt zonder extra router. Dit is de «wat als»-vraag.</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(N1_P5) +
          '<div class="block warn"><h3>Verificatie</h3><p>Controleer tegen je cursus: een switch werkt op laag 2 en <strong>floodt</strong> een broadcast naar alle poorten behalve de inkomende. Een router werkt op laag 3 en stuurt broadcasts standaard niet door. Een VLAN splitst logisch. Noteer het verschil als de agent iets anders beweert.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt in eigen woorden uitleggen waarom pc5 de broadcast ontvangt, en je kunt twee manieren noemen om het broadcast-domein te splitsen.</p></div>',
        success:
          "Je kunt uitleggen waarom pc5 de broadcast ontvangt en je kent twee manieren om het broadcast-domein te splitsen.",
        xp: 10,
        badge: { id: "ch7-broadcast", label: "Broadcast begrepen", icon: "🌐" },
        items: [
          {
            type: "single",
            q: "Waarom ontvangt pc5 de ARP-broadcast van pc1?",
            options: [
              "De switch floodt de broadcast naar alle poorten behalve de inkomende, ook over de uplink naar switch 2.",
              "Switch 2 houdt de broadcast tegen en stuurt hem alleen naar pc3.",
              "De router stuurt de broadcast door naar switch 2."
            ],
            correct: 0,
            ok: "Juist. Beide switches flooden de broadcast binnen hetzelfde broadcast-domein.",
            no: "Nog niet. Een switch floodt een broadcast naar alle poorten behalve de inkomende."
          },
          {
            type: "multi",
            q: "Welke twee manieren splitsen het broadcast-domein?",
            options: ["Een router", "Een VLAN", "Een extra switch", "Een hub"],
            correct: [0, 1],
            ok: "Juist. Een router op laag 3 of een VLAN splitst het broadcast-domein.",
            no: "Nog niet. Een extra switch of hub blijft in hetzelfde broadcast-domein."
          },
          {
            type: "selfcheck",
            text: "Ik heb de uitleg van de agent tegen mijn cursus gecontroleerd en het verschil genoteerd."
          }
        ]
      },
      {
        title: "3 · Kleine oefening elektronica",
        learn:
          "Dit is een <strong>kleine oefening</strong>: R1 staat in serie met de parallelschakeling van R2 en R3. Je moet zelf de stappen zetten: vervangingsweerstand, totale stroom, spanning over de parallelgroep, stroom per tak.",
        do:
          "<blockquote>Bereken de totale stroom en de stroom door R3 in de schakeling hieronder. De bron levert 12 V.</blockquote>" +
          "<pre>          R1 = 220 Ω\n   ┌──────/\\/\\/──────┬────────────┐\n   │                 │            │\n   │               R2 = 470 Ω   R3 = 1 kΩ\n   │                 │            │\n   │                 └─────┬──────┘\n   │                       │\n  (+)                      │\n 12 V                      │\n  (−)                      │\n   └───────────────────────┘</pre>" +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_3) +
          "<p>Je krijgt meteen de volledige uitwerking: <code>R2 || R3</code>, dan <code>R_tot</code>, dan <code>I_tot</code>, dan de stroomdeler. Je kopieert het resultaat en leert niet waar de fout zit als je zelf rekent. Op het examen moet je die stappen alleen zetten.</p>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(E2_P1) +
          '<p class="field-help"><em>De agent vraagt: «Welke weerstanden staan in serie en welke parallel?» en «Wat moet je eerst vervangen voordat je de totale stroom kent?»</em></p>' +
          "<p><strong>Prompt 2 · jij zet de eerste stap</strong></p>" +
          cb(E2_P2) +
          '<p class="field-help"><em>De agent bevestigt de volgorde of wijst op een fout.</em></p>' +
          "<p><strong>Prompt 3 · jij rekent, de agent controleert</strong></p>" +
          cb(E2_P3) +
          '<p class="field-help"><em>De agent controleert de tussenstappen en laat jou de rest doen: de spanning over de parallelgroep en de stroomdeler.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(E2_P4) +
          '<p class="field-help"><em>De agent laat je de stroomdeler uitleggen: de grootste weerstand krijgt de kleinste stroom. Bij een veel grotere R3 gaat bijna alle stroom door R2.</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(E2_P5) +
          '<div class="block warn"><h3>Verificatie</h3><p>Controleer je rekenwerk tegen de formules uit je cursus: <code>R_parallel = (R2·R3)/(R2+R3)</code>, <code>I = U/R</code> en de stroomdeler. Een rekenfout van de agent zie je alleen als je zelf de tussenstappen kent.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt de vier stappen (vervangingsweerstand, totale stroom, spanning over de groep, stroomdeler) zelf uitleggen en je hebt je eigen tussenstappen gecontroleerd.</p></div>',
        success:
          "Je kunt de vier stappen zelf uitleggen en je hebt je eigen tussenstappen gecontroleerd.",
        xp: 10,
        badge: { id: "ch7-stroomdeler", label: "Stroomdeler", icon: "🔌" },
        items: [
          {
            type: "single",
            q: "Welke volgorde gebruik je om de stroom door R3 te vinden?",
            options: [
              "Eerst R2 en R3 parallel vervangen, dan bij R1 optellen, dan de totale stroom, dan de stroomdeler.",
              "Eerst de totale stroom, dan R1 vervangen, dan R2 en R3 parallel.",
              "Eerst de stroomdeler, dan de vervangingsweerstand, dan de totale stroom."
            ],
            correct: 0,
            ok: "Juist. Van de parallelgroep naar de totale weerstand, dan de stroom en de stroomdeler.",
            no: "Nog niet. Je moet eerst de parallelgroep vervangen voordat je de totale stroom kent."
          },
          {
            type: "number",
            q: "Hoeveel stappen zet je in deze oefening?",
            answer: 4,
            ok: "Juist. Vier stappen: vervangingsweerstand, totale stroom, spanning over de groep en stroomdeler.",
            no: "Nog niet. Tel de vier stappen uit het controlepunt."
          },
          {
            type: "selfcheck",
            text: "Ik heb mijn eigen tussenstappen gecontroleerd en kan de vier stappen uitleggen."
          }
        ]
      },
      {
        title: "4 · Kleine oefening ICT/netwerken",
        learn:
          "Dit is een <strong>kleine oefening</strong> met een vaste procedure. De valkuil is dat je de tabel van de agent overneemt zonder de stappen te begrijpen. Op het examen krijg je een ander masker.",
        do:
          "<blockquote>Je krijgt het netwerk 192.168.10.0/24. Je moet vier subnetten maken voor vier afdelingen met elk maximaal 50 hosts. Bepaal het subnetmasker, de netwerkadressen, de bruikbare hostrange en het broadcastadres van elk subnet.</blockquote>" +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_4) +
          "<p>Je krijgt een kant-en-klare tabel. Je leert niet waarom je 6 bits kiest, waarom er twee adressen per subnet wegvallen, of hoe je dit met een ander masker aanpakt.</p>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(N2_P1) +
          '<p class="field-help"><em>De agent vraagt: «Hoeveel hosts moet een subnet aankunnen?» en «Welke macht van 2 past daarbij, en waarom trek je er twee af?»</em></p>' +
          "<p><strong>Prompt 2 · jij onderbouwt de keuze</strong></p>" +
          cb(N2_P2) +
          '<p class="field-help"><em>De agent bevestigt of corrigeert. Daarna leid je zelf het masker af: /26 = 255.255.255.192.</em></p>' +
          "<p><strong>Prompt 3 · jij rekent, de agent controleert</strong></p>" +
          cb(N2_P3) +
          '<p class="field-help"><em>De agent controleert de stappen en laat jou de resterende subnetten afwerken.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(N2_P4) +
          '<p class="field-help"><em>De agent laat je uitleggen dat het netwerkadres en het broadcastadres niet aan een host gegeven worden, en dat 60 hosts nog steeds in /26 past (62 bruikbaar).</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(N2_P5) +
          '<div class="block warn"><h3>Verificatie</h3><p>Controleer tegen je cursus: /26 geeft 64 adressen per subnet, 62 bruikbaar. De vier subnetten zijn .0, .64, .128 en .192, met broadcast .63, .127, .191 en .255. Reken één subnet volledig na.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt uitleggen waarom je 6 hostbits koos, en je kunt met een ander masker opnieuw beginnen zonder de tabel te kopiëren.</p></div>',
        success:
          "Je kunt je hostbitskeuze onderbouwen en met een ander masker opnieuw beginnen.",
        xp: 10,
        badge: { id: "ch7-subnetten", label: "Subnetten", icon: "🧮" },
        items: [
          {
            type: "number",
            q: "Hoeveel hostbits heb je nodig voor 50 hosts?",
            answer: 6,
            ok: "Juist. 2^6 = 64, en 64 − 2 = 62 bruikbare hosts.",
            no: "Nog niet. Zoek de kleinste macht van 2 die minstens 50 hosts oplevert, plus twee."
          },
          {
            type: "single",
            q: "Welk subnetmasker hoort bij /26?",
            options: ["255.255.255.192", "255.255.255.224", "255.255.255.128"],
            correct: 0,
            ok: "Juist. /26 is 255.255.255.192.",
            no: "Nog niet. Tel 26 bits op: 24 bits plus 2 bits in het laatste octet."
          },
          {
            type: "single",
            q: "Wat is het broadcastadres van het eerste subnet?",
            options: ["192.168.10.63", "192.168.10.64", "192.168.10.62"],
            correct: 0,
            ok: "Juist. Het eerste subnet loopt van .0 tot .63; .63 is het broadcastadres.",
            no: "Nog niet. Het eerste subnet heeft 64 adressen: .0 tot en met .63."
          },
          {
            type: "selfcheck",
            text: "Ik heb één subnet volledig nagerekend en kan uitleggen waarom er twee adressen wegvallen."
          }
        ]
      },
      {
        title: "5 · Grote taak elektronica",
        learn:
          "Dit is een <strong>grote taak</strong>: je moet eisen vertalen naar deelstappen, keuzes onderbouwen en het geheel controleren. De agent mag je niet het hele ontwerp geven. Jij maakt het plan en de berekeningen; hij controleert per stap.",
        do:
          "<blockquote>Ontwerp een eenvoudige 5 V-voeding die maximaal 500 mA levert, gevoed uit 230 V AC. Kies de transformator, de bruggelijkrichter, de afvlakcondensator en de regelaar. Onderbouw elke keuze met een berekening.</blockquote>" +
          "<pre>┌───────────┐   ┌──────────────┐   ┌───────────────┐   ┌──────────────┐   ┌───────────┐\n│ 230 V AC  │──▶│ transformator│──▶│ bruggelijk-   │──▶│ afvlak-      │──▶│ 7805      │──▶ 5 V DC\n│           │   │ 230/9 V~     │   │ richter       │   │ condensator  │   │ regelaar  │\n└───────────┘   └──────────────┘   └───────────────┘   └──────────────┘   └───────────┘</pre>" +
          "<p>De uitgangstrap met de regelaar ziet er zo uit:</p>" +
          "<pre>  V_in ──┬────────┐\n         │      ┌─┴─┐\n        === C1  │IN │\n         │      │   ├──┬──── 5 V\n        GND     │GND│  │\n                └─┬─┘ === C2\n                  │    │\n                 GND   GND</pre>" +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_5) +
          "<p>Je krijgt een volledig schema met waarden. Je kunt het overtekenen, maar je weet niet waarom de transformator 9 V is, waarom de condensator die waarde heeft, of waarom de 7805 minstens 2 V meer nodig heeft aan de ingang. Bij een vraag op het examen of in het lab sta je vast.</p>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(E3_P1) +
          '<p class="field-help"><em>De agent vraagt: «Welke uitgangsspanning en stroom heb je nodig?», «Welke blokken heb je minimaal?» en «Welke marge moet je regelaar hebben?»</em></p>' +
          "<p><strong>Prompt 2 · jij maakt het plan</strong></p>" +
          cb(E3_P2) +
          '<p class="field-help"><em>De agent wijst bijvoorbeeld op de spanningsval over de diodes en de dropout van de 7805, en vraagt of je die hebt meegerekend.</em></p>' +
          "<p><strong>Prompt 3 · jij rekent, de agent controleert</strong></p>" +
          cb(E3_P3) +
          '<p class="field-help"><em>De agent controleert de tussenstappen en laat jou de condensator en de dissipatie berekenen.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(E3_P4) +
          '<p class="field-help"><em>De agent laat je de dropout en de dissipatie uitleggen, en wijst op de warmte en de transformator bij 1 A.</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(E3_P5) +
          '<div class="block warn"><h3>Verificatie</h3><p>Controleer tegen je cursus: de 7805 heeft ongeveer 2 V dropout, dus de ingang moet minstens 7 V zijn. Een 9 V-transformator geeft na gelijkrichting en afvlakking genoeg marge bij 500 mA. Controleer ook de dissipatie: <code>P = (V_in − 5 V) · I</code>. Bij 1 A wordt die warmte een echt ontwerpprobleem.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt elke gekozen waarde aan een berekening of eis koppelen, en je kunt één risico noemen dat je zelf hebt gecontroleerd.</p></div>',
        success:
          "Je kunt elke waarde aan een berekening of eis koppelen en je hebt één risico zelf gecontroleerd.",
        xp: 10,
        badge: { id: "ch7-voeding", label: "Voedingsontwerp", icon: "🔋" },
        items: [
          {
            type: "single",
            q: "Hoeveel dropout heeft de 7805 ongeveer?",
            options: ["Ongeveer 2 V", "Ongeveer 0,2 V", "Ongeveer 12 V"],
            correct: 0,
            ok: "Juist. Daarom moet de ingang minstens 7 V zijn voor een uitgang van 5 V.",
            no: "Nog niet. De 7805 heeft ongeveer 2 V meer nodig aan de ingang."
          },
          {
            type: "number",
            q: "Hoeveel volt moet de ingang van de 7805 minstens zijn?",
            answer: 7,
            ok: "Juist. 5 V uitgang plus ongeveer 2 V dropout geeft minstens 7 V.",
            no: "Nog niet. Tel de uitgangsspanning en de dropout bij elkaar."
          },
          {
            type: "single",
            q: "Wat gebeurt er met de dissipatie als de stroom 1 A wordt?",
            options: [
              "De warmte wordt een echt ontwerpprobleem.",
              "De dissipatie verdwijnt omdat de spanning gelijk blijft.",
              "De 7805 levert dan vanzelf meer spanning."
            ],
            correct: 0,
            ok: "Juist. P = (V_in − 5 V) · I groeit mee met de stroom.",
            no: "Nog niet. Kijk naar de formule voor de dissipatie."
          },
          {
            type: "selfcheck",
            text: "Ik heb elke gekozen waarde aan een berekening of eis gekoppeld en één risico zelf gecontroleerd."
          }
        ]
      },
      {
        title: "6 · Grote taak ICT/netwerken",
        learn:
          "Dit is een <strong>grote taak</strong>: je moet eisen verzamelen, een topologie kiezen, een IP-plan maken en je keuzes verdedigen. De agent stelt vragen en reviewt per onderdeel; jij ontwerpt.",
        do:
          "<blockquote>Ontwerp het netwerk voor een kleine school met drie lokalen (elk 20 pc's), een serverlokaal en wifi. Je krijgt 192.168.20.0/24 en één internetrouter. Teken de topologie, maak een IP-plan en onderbouw je keuzes.</blockquote>" +
          "<pre>                     ┌──────────────┐\n                     │   Internet   │\n                     └──────┬───────┘\n                            │\n                     ┌──────┴───────┐\n                     │    Router    │\n                     └──────┬───────┘\n                            │\n                     ┌──────┴───────┐\n                     │ Core switch  │\n                     └─┬──┬──┬──┬──┘\n        ┌──────────────┘  │  │  └───────────────┐\n  ┌─────┴─────┐  ┌────────┴──┐  ┌──────┴─────┐  ┌──────┴───────┐\n  │ Lokaal 1  │  │ Lokaal 2  │  │ Lokaal 3   │  │ Serverlokaal │\n  │ switch    │  │ switch    │  │ switch     │  │ switch       │\n  └─────┬─────┘  └─────┬─────┘  └─────┬──────┘  └──────┬───────┘\n    20 pc's        20 pc's        20 pc's         servers + AP</pre>" +
          "<h3>Route 1 · de slechte vraag</h3>" +
          cb(SLECHT_6) +
          "<p>Je krijgt een compleet ontwerp met VLAN's en adressen. Je kunt het overnemen, maar je weet niet waarom je die VLAN's koos, waarom je /27 gebruikt, of wat er gebeurt als er een lokaal bij komt. Op het examen of in een lab moet je die keuzes zelf kunnen verdedigen.</p>" +
          "<h3>Route 2 · het leergesprek</h3>" +
          "<p><strong>Prompt 1 · rol en vertrekpunt</strong></p>" +
          cb(N3_P1) +
          '<p class="field-help"><em>De agent vraagt naar het aantal hosts, de servers, de wifi en of de afdelingen gescheiden moeten blijven.</em></p>' +
          "<p><strong>Prompt 2 · jij maakt het plan</strong></p>" +
          cb(N3_P2) +
          '<p class="field-help"><em>De agent wijst bijvoorbeeld op de uplink-capaciteit, de plaats van de router of het beheer-VLAN, en vraagt hoe je dat aanpakt.</em></p>' +
          "<p><strong>Prompt 3 · jij maakt het IP-plan, de agent controleert</strong></p>" +
          cb(N3_P3) +
          '<p class="field-help"><em>De agent controleert of elk subnet genoeg hosts heeft (20 pc\'s passen in /27 met 30 bruikbare adressen) en of de ranges niet overlappen.</em></p>' +
          "<p><strong>Prompt 4 · vraag naar het waarom en de grens</strong></p>" +
          cb(N3_P4) +
          '<p class="field-help"><em>De agent laat je de voordelen uitleggen (broadcast-domeinen, beheer, veiligheid) en laat je zien hoeveel ruimte er nog is in 192.168.20.0/24.</em></p>' +
          "<p><strong>Prompt 5 · leg terug uit en laat je toetsen</strong></p>" +
          cb(N3_P5) +
          '<div class="block warn"><h3>Verificatie</h3><p>Controleer tegen je cursus: een /27 geeft 32 adressen en 30 bruikbare hosts, genoeg voor 20 pc\'s. Een /28 geeft 14 bruikbare adressen voor de servers. Controleer dat de subnetten niet overlappen en dat elk VLAN een eigen broadcast-domein is. Reken één subnet volledig na.</p></div>' +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt elke VLAN- en subnetkeuze aan een eis koppelen, en je kunt uitleggen wat er verandert als de school groeit.</p></div>',
        success:
          "Je kunt elke VLAN- en subnetkeuze aan een eis koppelen en uitleggen wat er bij groei verandert.",
        xp: 10,
        badge: { id: "ch7-netwerkplan", label: "Netwerkplan", icon: "🗺️" },
        items: [
          {
            type: "single",
            q: "Hoeveel bruikbare hosts geeft een /27?",
            options: ["30", "14", "62"],
            correct: 0,
            ok: "Juist. 32 adressen min netwerk- en broadcastadres geeft 30 bruikbare hosts.",
            no: "Nog niet. Een /27 heeft 32 adressen; twee daarvan zijn niet bruikbaar."
          },
          {
            type: "number",
            q: "Hoeveel lokalen heeft de school in de opgave?",
            answer: 3,
            ok: "Juist. Drie lokalen van elk 20 pc's, plus een serverlokaal.",
            no: "Nog niet. Lees de opgave opnieuw."
          },
          {
            type: "single",
            q: "Waarom kies je een VLAN per lokaal?",
            options: [
              "Elk lokaal krijgt een eigen broadcast-domein en je kunt het verkeer beter beheren en beveiligen.",
              "Omdat een VLAN de uplink sneller maakt.",
              "Omdat je dan geen router meer nodig hebt."
            ],
            correct: 0,
            ok: "Juist. VLAN's scheiden broadcast-domeinen en maken beheer en veiligheid eenvoudiger.",
            no: "Nog niet. Denk aan broadcast-domeinen, beheer en veiligheid."
          },
          {
            type: "selfcheck",
            text: "Ik heb één subnet volledig nagerekend en kan uitleggen wat er verandert als de school groeit."
          }
        ]
      },
      {
        title: "Herbruikbare prompt",
        learn:
          "Bewaar deze opdracht als startpunt. Vervang de delen tussen vierkante haken. Zo hoef je de vijf stappen niet elke keer opnieuw uit te leggen.",
        do:
          "<p>Kopieer de prompt en vul je vak, je opgave en je eigen eerste idee in.</p>" +
          cb(HERBRUIKBAAR) +
          "<p>De prompt vraagt meteen om geen volledige oplossing te geven, om eerst vragen te stellen en om je denkfout aan te wijzen. Daarna stel je zelf nog de twee doorvragen: <strong>«Waarom?»</strong> en <strong>«Wat als…?»</strong>.</p>" +
          '<div class="block note"><h3>Controlepunt</h3><p>Je kunt deze prompt invullen zonder de agent als antwoordenmachine te gebruiken, en je weet welke twee doorvragen («waarom?» en «wat als…?») je daarna zeker stelt.</p></div>',
        success:
          "Je hebt de prompt ingevuld met je eigen vak en opgave, en je weet welke doorvragen je daarna stelt.",
        xp: 10,
        badge: { id: "ch7-eigen-prompt", label: "Eigen prompt", icon: "📋" },
        items: [
          {
            type: "multi",
            q: "Welke regels horen in de herbruikbare prompt?",
            options: [
              "Geef nog geen volledige oplossing.",
              "Stel eerst vragen om te peilen wat ik al weet.",
              "Geef meteen het volledige antwoord.",
              "Sluit af met één examenvraag zonder het antwoord te geven."
            ],
            correct: [0, 1, 3],
            ok: "Juist. De prompt houdt de oplossing tegen en sluit af met een toetsvraag.",
            no: "Nog niet. Kijk welke regel de agent meteen laat antwoorden; die hoort er niet bij."
          },
          {
            type: "single",
            q: "Welke twee doorvragen stel je daarna zeker?",
            options: [
              "«Waarom?» en «Wat als…?»",
              "«Is dit juist?» en «Klaar?»",
              "«Los dit op.» en «Maak geen fouten.»"
            ],
            correct: 0,
            ok: "Juist. Waarom en wat als laten je de regel begrijpen en toepassen.",
            no: "Nog niet. Het zijn de twee doorvragen uit het leergesprek."
          },
          {
            type: "selfcheck",
            text: "Ik heb de herbruikbare prompt ingevuld met mijn eigen vak, opgave en eerste idee."
          }
        ]
      },
      {
        title: "Afronden en procesbewijs",
        learn:
          "In je procesbewijs leg je vast welke keuzes en controles je zelf maakte. Zo kun je later uitleggen waarom je resultaat klopt.",
        do:
          "<p>Noteer in je procesbewijs kort:</p>" +
          cb(PROCESBEWIJS) +
          "<p>Een concreet controlebewijs is bijvoorbeeld: «De agent zei dat de lamp de totale weerstand verhoogt. Mijn cursus zegt dat een parallelle weerstand de vervangingsweerstand verlaagt. Ik heb de uitleg van de agent gecorrigeerd.» Noteer wat jij in jouw versie werkelijk deed.</p>" +
          '<div class="block success"><h3>Eindcontrole</h3><p>Je kunt één voorbeeld tonen waarin je eerst zelf dacht, daarna een hint kreeg, je fout vond en het op het einde zelf uitlegde. Je kunt ook één bewering van de agent aan je cursus koppelen. Lukt dat niet, dan heb je vooral een antwoord gekopieerd en nog niet geleerd.</p></div>' +
          "<p>In Ch8 leg je je terugkerende studieprompts vast in een persoonlijke repo, zodat je ze niet elke keer opnieuw hoeft te typen.</p>" +
          '<div class="block note"><h3>Controlepunt</h3><p>Je procesbewijs bevat je eerste idee, de denkfout die je vond, één broncontrole en je eigen uitleg met de examenvraag.</p></div>',
        success:
          "Je procesbewijs is ingevuld en je kunt één volledig leergesprek als bewijs tonen.",
        xp: 10,
        badge: { id: "ch7-procesbewijs", label: "Procesbewijs", icon: "📝" },
        items: [
          {
            type: "selfcheck",
            text: "Ik heb het procesbewijs ingevuld met mijn eerste idee, de denkfout, één broncontrole en mijn eigen uitleg."
          },
          {
            type: "single",
            q: "Wat bewijs je met het procesbewijs?",
            options: [
              "Dat je eerst zelf dacht, een hint kreeg, je fout vond en het op het einde zelf uitlegde.",
              "Dat je het snelste antwoord van de agent hebt gekopieerd.",
              "Dat je de chatgeschiedenis hebt bewaard."
            ],
            correct: 0,
            ok: "Juist. Het procesbewijs toont je eigen denkwerk en controle.",
            no: "Nog niet. Het gaat om je eigen denkstappen en je broncontrole."
          }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De leermeester in je hoofd",
      intro: "Zet het leergesprek in de juiste volgorde, koppel elk vraagttype aan de juiste aanpak en bewijs dat je eerst zelf denkt. Versla de baas en word Leerstrateg.",
      xp: 25,
      badge: { id: "ch7-baas", label: "Leerstrateg", icon: "🧠" },
      items: [
        {
          type: "order",
          q: "Zet het leergesprek in de juiste volgorde.",
          items: [
            "Vraag één gerichte hint",
            "Probeer eerst zelf een antwoord",
            "Controleer met een nieuwe oefening",
            "Leg de oplossing in eigen woorden uit",
            "Zoek je eigen denkfout"
          ],
          correct: [1, 0, 4, 3, 2],
          hint: "Eerst zelf proberen, dan één hint, dan je denkfout zoeken, dan zelf uitleggen en ten slotte controleren.",
          ok: "Juist. Je leert actief: zelf denken, hint, denkfout, uitleggen en controleren.",
          no: "Nog niet. Je begint niet met een hint; je probeert eerst zelf en zoekt daarna gericht je fout."
        },
        {
          type: "match",
          q: "Koppel elk vraagttype aan de juiste aanpak.",
          left: ["Theorievraag", "Kleine oefening", "Grote taak"],
          right: [
            "Vraag om een plan en controleer elke tussenstap",
            "Vraag om een korte uitleg en test met een voorbeeld",
            "Vraag om één tussenstap per keer"
          ],
          correct: [1, 2, 0],
          hint: "Bij theorie vraag je om uitleg, bij een kleine oefening om één stap, bij een grote taak om een plan.",
          ok: "Juist. Je past de vraagvorm aan de grootte van de taak aan.",
          no: "Nog niet. Een grote taak vraagt een plan, een kleine oefening vraagt één tussenstap en theorie vraagt uitleg."
        },
        {
          type: "single",
          q: "Wat is de beste eerste stap als je AI om hulp vraagt bij een oefening?",
          options: [
            "Zelf eerst proberen en je eigen aanpak opschrijven.",
            "Meteen de volledige oplossing vragen.",
            "De oefening zonder nadenken in de chat plakken."
          ],
          correct: 0,
          hint: "Je wil eerst weten wat je zelf al begrijpt, zodat je de hint of fout gericht kunt gebruiken.",
          ok: "Juist. Eerst zelf denken maakt de hulp van AI veel gerichter.",
          no: "Nog niet. Als je meteen de oplossing vraagt, verlies je het leereffect en weet je niet waar je fout zit."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Controleer of je het leergesprek echt zelf doorlopen hebt. Wijs één voorbeeld aan waarin je eerst zelf dacht, een hint kreeg, je fout vond en het op het einde zelf uitlegde.</p>' +
        '<div class="block note"><h3>Checklist</h3><ul>' +
        "<li>Je hebt bij minstens één opgave eerst je eigen idee opgeschreven.</li>" +
        "<li>Je hebt om een hint gevraagd in plaats van om de volledige oplossing.</li>" +
        "<li>Je hebt je denkfout gevonden en begrepen waarom die stap fout was.</li>" +
        "<li>Je hebt minstens één bewering van de agent tegen je cursus gecontroleerd.</li>" +
        "<li>Je kunt de redenering in eigen woorden uitleggen zonder de AI.</li>" +
        "</ul></div>",
      xp: 50,
      badge: { id: "ch7-meester", label: "Privéleraar", icon: "🏆" },
      completionHtml:
        "<p>Je hebt alle stappen en de eindcontrole afgerond. Je kunt nu een AI-agent als privéleraar inzetten: eerst zelf denken, om hints vragen, je denkfout zoeken en het op het einde zelf uitleggen.</p>" +
        "<p>Bewaar je procesbewijs. In Ch8 leg je je terugkerende studieprompts vast in een persoonlijke repo.</p>",
      items: [
        {
          type: "multi",
          q: "Welke elementen horen bij een leergesprek met de AI als privéleraar?",
          options: [
            "Eerst zelf denken.",
            "Om hints vragen.",
            "De denkfout zoeken.",
            "Zelf uitleggen.",
            "Meteen de volledige oplossing kopiëren."
          ],
          correct: [0, 1, 2, 3],
          ok: "Juist. Alleen de volledige oplossing meteen kopiëren hoort er niet bij.",
          no: "Nog niet. Eén optie maakt van de AI weer een antwoordenmachine."
        },
        {
          type: "single",
          q: "Wat doe je als de uitleg van de agent niet met je cursus klopt?",
          options: [
            "Ik volg mijn bron en noteer het verschil.",
            "Ik volg de agent, want die klinkt zelfzeker.",
            "Ik stop met leren."
          ],
          correct: 0,
          ok: "Juist. Je bron telt; noteer het verschil.",
          no: "Nog niet. Een agent kan zelfzeker fout zitten."
        },
        {
          type: "selfcheck",
          text: "Ik kan één voorbeeld tonen waarin ik eerst zelf dacht, een hint kreeg, mijn fout vond en het zelf uitlegde."
        }
      ]
    }
  };
})();
