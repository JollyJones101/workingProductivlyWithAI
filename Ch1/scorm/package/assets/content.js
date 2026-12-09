/* Inhoud voor Ch1 — Doelgericht werken met AI.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var PROMPT_VAGUE = "Vat deze les samen.";

  var PROMPT_PRECISE =
    "Help een afwezige eerstejaars om uit de lesnotities te halen wat die\n" +
    "moet onthouden, doen en inplannen. Gebruik alleen de bron hieronder.\n" +
    "\n" +
    "Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven.\n" +
    "\n" +
    "samenvatting.md\n" +
    "- Schrijf een korte alinea en leg rolverdeling, feedbackronde en\n" +
    "  versieafspraak elk in één zin uit.\n" +
    "\n" +
    "To-do.md\n" +
    "- Geef precies één afvinkitem per expliciete taak uit de bron.\n" +
    "- Neem de deadline alleen over als die voor de taak vermeld staat.\n" +
    "  Schrijf anders 'deadline niet vermeld'.\n" +
    "- Houd deadlines bij hun taak.\n" +
    "\n" +
    "agenda.md\n" +
    "- Gebruik een tabel met datum, tijd, afspraak en plaats.\n" +
    "- Neem alleen afspraken op waarvoor de bron een datum of tijd geeft.\n" +
    "- Vermeld onder de tabel welke gegevens voor de presentatie ontbreken.\n" +
    "\n" +
    "Voeg in elk blok [Lesnotities](lesnotities.md) toe. Vul ontbrekende\n" +
    "datums, uren of lokalen nooit zelf in. Geef uitsluitend tekstvoorstellen.\n" +
    "\n" +
    "BEGIN BRON\n" +
    "[Plak hier de volledige tekst van lesnotities.md.]\n" +
    "EINDE BRON";

  var ANSWER_A =
    "In deze les leren studenten hoe ze samenwerken aan een groepspresentatie. " +
    "Ze verdelen de rollen, werken in één gedeeld document en verzamelen feedback " +
    "voor een overleg. Ze plaatsen eerst een voorstel en verwerken later samen de " +
    "gekozen opmerkingen.";

  var ANSWER_B_SAMENVATTING =
    "# Samenwerken aan een groepspresentatie\n" +
    "\n" +
    "Studenten verdelen de taken, lezen eerst de feedback op hun eigen voorstel en " +
    "beslissen tijdens overleg welke feedback ze verwerken. Iedereen werkt in " +
    "hetzelfde groepsdocument.\n" +
    "\n" +
    "- **Rolverdeling.** Spreek af wie een taak opneemt.\n" +
    "- **Feedbackronde.** Lees de opmerkingen en kies tijdens het overleg welke " +
    "jullie verwerken.\n" +
    "- **Versieafspraak.** Gebruik voor de voorstellen één gedeeld groepsdocument.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_B_TODO =
    "# To-do · Groepspresentatie\n" +
    "\n" +
    "- [ ] Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument — " +
    "uiterlijk dinsdag 8 december 2026 om 18.00 uur.\n" +
    "- [ ] Lees de feedback op je eigen voorstel — uiterlijk woensdag 9 december " +
    "2026 om 12.00 uur.\n" +
    "- [ ] Verwerk na het overleg de gekozen feedback in de presentatie — deadline " +
    "niet vermeld.\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var ANSWER_B_AGENDA =
    "# Agenda · Groepspresentatie\n" +
    "\n" +
    "| Datum | Tijd | Afspraak | Plaats |\n" +
    "| --- | --- | --- | --- |\n" +
    "| Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |\n" +
    "| Vrijdag 11 december 2026 | 16.00 uur | Definitieve presentatie | B204 |\n" +
    "\n" +
    "[Lesnotities](lesnotities.md)";

  var PROCESBEWIJS_TEMPLATE =
    "# Procesbewijs\n" +
    "\n" +
    "- Opdracht en verschil tussen de twee antwoorden:\n" +
    "- Eén broncontrole en de correctie of beslissing:\n" +
    "- Gedeelde gegevens of oefenroute, met bron over verwerking, bewaring of hergebruik:\n" +
    "- Waarom staat dit resultaat in Markdown?";

  var POLICY =
    "Deze kaart beschrijft verzonnen afspraken voor de offline demonstratie. " +
    "De oefendienst verwerkt verzonden tekst en de inhoud van bijgevoegde bestanden. " +
    "In de tijdelijke oefenmodus bewaart de aanbieder ze maximaal zeven dagen voor " +
    "storingsonderzoek. De dienst gebruikt die gegevens in die modus niet om modellen " +
    "te verbeteren. Koppelingen staan in deze voorbeeldmodus uit. De kaart vermeldt " +
    "geen bewaartermijn voor gewone gesprekken.";

  var SVG_ROADMAP = `
<svg viewBox="0 0 760 180" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Route van het leerpad in vier fasen</title>
  <desc id="rmDesc">Vier fasen: stap 1 tot 2 start, stap 3 tot 5 prompts, stap 6 tot 7 controle, stap 8 tot 10 afronden.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="10" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="95" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Start</text>
  <text x="95" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 1–2</text>
  <text x="95" y="104" text-anchor="middle" font-size="13" fill="#14232b">Werkmap openen</text>
  <text x="95" y="124" text-anchor="middle" font-size="13" fill="#14232b">en AI-keuze</text>
  <rect x="200" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="285" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Prompts</text>
  <text x="285" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 3–5</text>
  <text x="285" y="104" text-anchor="middle" font-size="13" fill="#14232b">Twee opdrachten</text>
  <text x="285" y="124" text-anchor="middle" font-size="13" fill="#14232b">en vergelijken</text>
  <rect x="390" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="475" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Controle</text>
  <text x="475" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 6–7</text>
  <text x="475" y="104" text-anchor="middle" font-size="13" fill="#14232b">Bron nakijken</text>
  <text x="475" y="124" text-anchor="middle" font-size="13" fill="#14232b">en opslaan</text>
  <rect x="580" y="20" width="170" height="130" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="665" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#0f766e">Afronden</text>
  <text x="665" y="74" text-anchor="middle" font-size="13" fill="#4a5c66">Stap 8–10</text>
  <text x="665" y="104" text-anchor="middle" font-size="13" fill="#14232b">Datastroom,</text>
  <text x="665" y="124" text-anchor="middle" font-size="13" fill="#14232b">formaat, bewijs</text>
  <line x1="180" y1="85" x2="198" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <line x1="370" y1="85" x2="388" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <line x1="560" y1="85" x2="578" y2="85" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
</svg>`;

  var SVG_VAULT = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="vtTitle vtDesc">
  <title id="vtTitle">Structuur van de mini-vault</title>
  <desc id="vtDesc">De map miniVault bevat de bron lesnotities.md. Vier andere bestanden maak je later zelf.</desc>
  <rect x="30" y="95" width="90" height="24" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <rect x="30" y="110" width="200" height="80" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="130" y="150" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">miniVault</text>
  <text x="130" y="170" text-anchor="middle" font-size="12" fill="#4a5c66">map</text>
  <line x1="230" y1="150" x2="270" y2="150" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="36" x2="270" y2="196" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="36" x2="310" y2="36" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="76" x2="310" y2="76" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="116" x2="310" y2="116" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="156" x2="310" y2="156" stroke="#0f766e" stroke-width="2"/>
  <line x1="270" y1="196" x2="310" y2="196" stroke="#0f766e" stroke-width="2"/>
  <rect x="310" y="20" width="380" height="32" rx="6" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
  <text x="326" y="41" font-size="14" font-weight="700" fill="#14232b">lesnotities.md</text>
  <text x="674" y="41" text-anchor="end" font-size="12" fill="#0b5a54">bron</text>
  <rect x="310" y="60" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="81" font-size="14" fill="#4a5c66">samenvatting.md</text>
  <text x="674" y="81" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="100" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="121" font-size="14" fill="#4a5c66">To-do.md</text>
  <text x="674" y="121" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="140" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="161" font-size="14" fill="#4a5c66">agenda.md</text>
  <text x="674" y="161" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <rect x="310" y="180" width="380" height="32" rx="6" fill="#f8fafb" stroke="#93a4ac" stroke-dasharray="5 4"/>
  <text x="326" y="201" font-size="14" fill="#4a5c66">procesbewijs.md</text>
  <text x="674" y="201" text-anchor="end" font-size="12" fill="#93a4ac">komt later</text>
  <text x="380" y="245" text-anchor="middle" font-size="13" fill="#4a5c66">De bron blijft ongewijzigd; de vier andere bestanden maak je zelf.</text>
</svg>`;

  var SVG_ROUTES = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="rtTitle rtDesc">
  <title id="rtTitle">Twee routes naar dezelfde eindbestanden</title>
  <desc id="rtDesc">Met een chatdienst of zonder chatdienst. Beide routes leiden tot dezelfde leerdoelen en eindbestanden.</desc>
  <defs><marker id="rtArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="280" y="10" width="200" height="40" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Kies je route</text>
  <path d="M340,50 L195,68" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rtArrow)"/>
  <path d="M420,50 L565,68" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#rtArrow)"/>
  <rect x="30" y="70" width="330" height="34" rx="8" fill="#0f766e"/>
  <text x="195" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Met een toegelaten chatdienst</text>
  <rect x="400" y="70" width="330" height="34" rx="8" fill="#0b5a54"/>
  <text x="565" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Zonder chatdienst (oefenroute)</text>
  <rect x="30" y="115" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="137" font-size="13" fill="#14232b">1. Nieuw gesprek openen</text>
  <rect x="30" y="160" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="182" font-size="13" fill="#14232b">2. Alleen de fictieve tekst plakken</text>
  <rect x="30" y="205" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="46" y="227" font-size="13" fill="#14232b">3. Antwoord bewaren voor vergelijking</text>
  <rect x="400" y="115" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="137" font-size="13" fill="#14232b">1. Lees antwoord A</text>
  <rect x="400" y="160" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="182" font-size="13" fill="#14232b">2. Lees antwoord B</text>
  <rect x="400" y="205" width="330" height="34" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="416" y="227" font-size="13" fill="#14232b">3. Je verstuurt niets</text>
  <line x1="195" y1="104" x2="195" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="149" x2="195" y2="158" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="194" x2="195" y2="203" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="104" x2="565" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="149" x2="565" y2="158" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="194" x2="565" y2="203" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="195" y1="239" x2="300" y2="253" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <line x1="565" y1="239" x2="460" y2="253" stroke="#0f766e" stroke-width="2" marker-end="url(#rtArrow)"/>
  <rect x="230" y="255" width="300" height="34" rx="8" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="277" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Zelfde leerdoelen en eindbestanden</text>
</svg>`;

  var SVG_PROMPT = `
<svg viewBox="0 0 760 300" role="img" aria-labelledby="paTitle paDesc">
  <title id="paTitle">Onderdelen van een precieze prompt</title>
  <desc id="paDesc">Doel, publiek, context, formaat en acceptatiecriteria.</desc>
  <rect x="20" y="20" width="720" height="260" rx="14" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="15" font-weight="700" fill="#0b5a54">Eén precieze prompt</text>
  <rect x="40" y="70" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Doel</text>
  <text x="225" y="89" font-size="13" fill="#14232b">Weten wat je moet onthouden, doen en inplannen</text>
  <rect x="40" y="110" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="129" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Publiek</text>
  <text x="225" y="129" font-size="13" fill="#14232b">Een eerstejaars die de les heeft gemist</text>
  <rect x="40" y="150" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Context</text>
  <text x="225" y="169" font-size="13" fill="#14232b">Alleen de fictieve lesnotitie</text>
  <rect x="40" y="190" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="209" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Formaat</text>
  <text x="225" y="209" font-size="13" fill="#14232b">Drie Markdown-blokken met bestandsnaam</text>
  <rect x="40" y="230" width="170" height="28" rx="6" fill="#e3f4f1" stroke="#bfe3dd"/>
  <text x="125" y="249" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Acceptatiecriteria</text>
  <text x="225" y="249" font-size="13" fill="#14232b">Eén item per taak, alleen bevestigde feiten</text>
</svg>`;

  var SVG_TIMELINE = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="tlTitle tlDesc">
  <title id="tlTitle">Tijdlijn van taken en afspraken</title>
  <desc id="tlDesc">Taak 1 op 8 december om 18 uur, taak 2 op 9 december om 12 uur, feedbackoverleg op 9 december van 14 tot 14.30 uur in B204. De presentatie op 11 december staat niet in de bron.</desc>
  <line x1="40" y1="130" x2="720" y2="130" stroke="#d3dee3" stroke-width="3"/>
  <circle cx="110" cy="130" r="8" fill="#0f766e"/>
  <text x="110" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">di 8 dec</text>
  <text x="110" y="88" text-anchor="middle" font-size="13" fill="#14232b">18.00</text>
  <text x="110" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Taak 1</text>
  <text x="110" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">voorstel plaatsen</text>
  <circle cx="290" cy="130" r="8" fill="#0f766e"/>
  <text x="290" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">wo 9 dec</text>
  <text x="290" y="88" text-anchor="middle" font-size="13" fill="#14232b">12.00</text>
  <text x="290" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Taak 2</text>
  <text x="290" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">feedback lezen</text>
  <circle cx="470" cy="130" r="8" fill="#0f766e"/>
  <text x="470" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">wo 9 dec</text>
  <text x="470" y="88" text-anchor="middle" font-size="13" fill="#14232b">14.00–14.30</text>
  <text x="470" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Overleg</text>
  <text x="470" y="178" text-anchor="middle" font-size="12" fill="#4a5c66">B204</text>
  <circle cx="650" cy="130" r="8" fill="#fbe9e9" stroke="#a11b1b" stroke-width="2" stroke-dasharray="3 3"/>
  <text x="650" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#a11b1b">vr 11 dec</text>
  <text x="650" y="88" text-anchor="middle" font-size="13" fill="#a11b1b">16.00</text>
  <text x="650" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#a11b1b" text-decoration="line-through">Presentatie</text>
  <text x="650" y="178" text-anchor="middle" font-size="12" fill="#a11b1b">niet in de bron</text>
  <text x="380" y="225" text-anchor="middle" font-size="13" fill="#4a5c66">B204 hoort bij het overleg, niet bij de presentatie.</text>
</svg>`;

  var SVG_LINKS = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="vlTitle vlDesc">
  <title id="vlTitle">Elk bestand linkt terug naar de bron</title>
  <desc id="vlDesc">Samenvatting, To-do, agenda en procesbewijs linken met Lesnotities naar lesnotities.md.</desc>
  <defs><marker id="vlArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="300" y="105" width="160" height="50" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">lesnotities.md</text>
  <rect x="40" y="25" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="130" y="50" text-anchor="middle" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="540" y="25" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="630" y="50" text-anchor="middle" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="40" y="195" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="130" y="220" text-anchor="middle" font-size="13" fill="#14232b">agenda.md</text>
  <rect x="540" y="195" width="180" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="630" y="220" text-anchor="middle" font-size="13" fill="#14232b">procesbewijs.md</text>
  <line x1="220" y1="55" x2="300" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <line x1="540" y1="55" x2="460" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <line x1="220" y1="215" x2="300" y2="145" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <line x1="540" y1="215" x2="460" y2="145" stroke="#0f766e" stroke-width="2" marker-end="url(#vlArrow)"/>
  <text x="380" y="245" text-anchor="middle" font-size="13" fill="#4a5c66">Elk bestand linkt met [Lesnotities](lesnotities.md) terug naar dezelfde bron.</text>
</svg>`;

  var SVG_DATAFLOW = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dfTitle dfDesc">
  <title id="dfTitle">Gegevensstroom van lokale notitie naar chatdienst en terug</title>
  <desc id="dfDesc">Lokale notitie, geplakte tekst, chatdienst, antwoord en lokale vault. De grens van je toestel ligt tussen de geplakte tekst en de chatdienst.</desc>
  <defs><marker id="dfArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="80" y="100" text-anchor="middle" font-size="12" fill="#14232b">Lokale notitie</text>
  <rect x="160" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="220" y="100" text-anchor="middle" font-size="12" fill="#14232b">Geplakte tekst</text>
  <rect x="300" y="70" width="120" height="50" rx="8" fill="#fdf1e0" stroke="#8a4b00"/>
  <text x="360" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#8a4b00">Chatdienst</text>
  <rect x="440" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="500" y="100" text-anchor="middle" font-size="12" fill="#14232b">Antwoord</text>
  <rect x="580" y="70" width="120" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="640" y="100" text-anchor="middle" font-size="12" fill="#14232b">Lokale vault</text>
  <line x1="140" y1="95" x2="158" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="280" y1="95" x2="298" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="420" y1="95" x2="438" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="560" y1="95" x2="578" y2="95" stroke="#0f766e" stroke-width="2" marker-end="url(#dfArrow)"/>
  <line x1="290" y1="30" x2="290" y2="200" stroke="#a11b1b" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="290" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#a11b1b">verwerking op afstand</text>
  <text x="360" y="145" text-anchor="middle" font-size="12" fill="#8a4b00">verwerkt · bewaart · hergebruikt</text>
</svg>`;

  var SVG_FORMATS = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="fmTitle fmDesc">
  <title id="fmTitle">Zelfde inhoud in drie formaten</title>
  <desc id="fmDesc">Markdown voor de vault, HTML voor een webpagina en Word voor een opgelegd sjabloon.</desc>
  <defs><marker id="fmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="80" width="220" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="130" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Zelfde inhoud</text>
  <text x="130" y="127" text-anchor="middle" font-size="13" fill="#14232b">Versieafspraak</text>
  <text x="130" y="147" text-anchor="middle" font-size="11" fill="#4a5c66">Werk in één gedeeld</text>
  <text x="130" y="162" text-anchor="middle" font-size="11" fill="#4a5c66">groepsdocument.</text>
  <path d="M240,125 L318,50" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <path d="M240,125 L318,125" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <path d="M240,125 L318,200" stroke="#0f766e" stroke-width="2" fill="none" marker-end="url(#fmArrow)"/>
  <rect x="320" y="20" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="42" font-size="13" font-weight="700" fill="#0b5a54">Markdown · vault</text>
  <text x="336" y="62" font-size="11" fill="#14232b"># Versieafspraak  ·  - Werk in één gedeeld groepsdocument.</text>
  <rect x="320" y="95" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="117" font-size="13" font-weight="700" fill="#0b5a54">HTML · webpagina</text>
  <text x="336" y="137" font-size="11" fill="#14232b">&lt;h1&gt;Versieafspraak&lt;/h1&gt; · &lt;ul&gt;&lt;li&gt;Werk in één gedeeld groepsdocument.&lt;/li&gt;&lt;/ul&gt;</text>
  <rect x="320" y="170" width="420" height="60" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="336" y="192" font-size="13" font-weight="700" fill="#0b5a54">Word · opgelegd sjabloon</text>
  <text x="336" y="212" font-size="11" fill="#14232b">Stijl Kop 1 · zin in een lijst in het .docx-sjabloon</text>
</svg>`;

  var SVG_DECISION = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dcTitle dcDesc">
  <title id="dcTitle">Waar AI helpt en waar je de bron volgt</title>
  <desc id="dcDesc">Samenvatting en taken laat je door AI ordenen en controleer je zelf. Het lokaal zoek je zelf in de bron. Het presentatiemoment vraagt een bevestigde bron.</desc>
  <defs><marker id="dcArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="20" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="50" font-size="13" fill="#14232b">Samenvatting, taken en agenda maken</text>
  <line x1="350" y1="45" x2="388" y2="45" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="20" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="50" font-size="13" font-weight="700" fill="#0b5a54">AI ordenen, jij controleert</text>
  <rect x="20" y="90" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="120" font-size="13" fill="#14232b">Lokaal van het feedbackoverleg</text>
  <line x1="350" y1="115" x2="388" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="90" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="120" font-size="13" font-weight="700" fill="#0b5a54">Zelf in de bron zoeken</text>
  <rect x="20" y="160" width="330" height="50" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="36" y="190" font-size="13" fill="#14232b">Moment van de definitieve presentatie</text>
  <line x1="350" y1="185" x2="388" y2="185" stroke="#0f766e" stroke-width="2" marker-end="url(#dcArrow)"/>
  <rect x="390" y="160" width="350" height="50" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="406" y="190" font-size="13" font-weight="700" fill="#0b5a54">Eerst een bevestigde bron zoeken</text>
</svg>`;

  var SVG_COMPARE = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="cpTitle cpDesc">
  <title id="cpTitle">Vage en precieze opdracht naast elkaar</title>
  <desc id="cpDesc">De vage opdracht levert één tekstblok. De precieze opdracht levert drie aparte bestanden met taken en agenda.</desc>
  <defs><marker id="cpArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <line x1="380" y1="10" x2="380" y2="250" stroke="#d3dee3" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="190" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#4a5c66">Vage opdracht</text>
  <rect x="20" y="45" width="340" height="40" rx="8" fill="#ffffff" stroke="#d3dee3"/>
  <text x="190" y="70" text-anchor="middle" font-size="13" fill="#14232b">Vat deze les samen.</text>
  <line x1="190" y1="85" x2="190" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#cpArrow)"/>
  <rect x="20" y="115" width="340" height="60" rx="8" fill="#f8fafb" stroke="#93a4ac"/>
  <text x="190" y="140" text-anchor="middle" font-size="13" fill="#4a5c66">Eén tekstblok</text>
  <text x="190" y="160" text-anchor="middle" font-size="12" fill="#4a5c66">geen taken, geen agenda</text>
  <text x="570" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Precieze opdracht</text>
  <rect x="400" y="45" width="340" height="40" rx="8" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="570" y="70" text-anchor="middle" font-size="12" fill="#0b5a54">Doel · publiek · context · formaat · criteria</text>
  <line x1="570" y1="85" x2="570" y2="103" stroke="#0f766e" stroke-width="2" marker-end="url(#cpArrow)"/>
  <rect x="400" y="105" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="126" font-size="13" fill="#14232b">samenvatting.md</text>
  <rect x="400" y="145" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="166" font-size="13" fill="#14232b">To-do.md</text>
  <rect x="400" y="185" width="340" height="32" rx="6" fill="#ffffff" stroke="#0f766e"/>
  <text x="416" y="206" font-size="13" fill="#14232b">agenda.md</text>
</svg>`;

  var SVG_FINAL = `
<svg viewBox="0 0 760 240" role="img" aria-labelledby="fnTitle fnDesc">
  <title id="fnTitle">Eindcontrole van de mini-vault</title>
  <desc id="fnDesc">Vijf bestanden in de vault en drie dingen om aan te wijzen: een bevestigde deadline, een taak zonder deadline en een open agendadetail.</desc>
  <rect x="20" y="20" width="340" height="200" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="40" y="50" font-size="14" font-weight="700" fill="#0b5a54">Je mini-vault</text>
  <text x="40" y="82" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="82" font-size="13" fill="#14232b">lesnotities.md</text>
  <text x="40" y="112" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="112" font-size="13" fill="#14232b">samenvatting.md</text>
  <text x="40" y="142" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="142" font-size="13" fill="#14232b">To-do.md</text>
  <text x="40" y="172" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="172" font-size="13" fill="#14232b">agenda.md</text>
  <text x="40" y="202" font-size="13" fill="#146c43">✓</text>
  <text x="62" y="202" font-size="13" fill="#14232b">procesbewijs.md</text>
  <rect x="400" y="20" width="340" height="200" rx="12" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="420" y="50" font-size="14" font-weight="700" fill="#0b5a54">Wijs aan</text>
  <text x="420" y="90" font-size="13" fill="#14232b">• Eén bevestigde deadline</text>
  <text x="420" y="130" font-size="13" fill="#14232b">• Eén taak zonder deadline</text>
  <text x="420" y="170" font-size="13" fill="#14232b">• Eén open agendadetail</text>
</svg>`;

  window.COURSE = {
    id: "ch1",
    kicker: "Hoofdstuk 1 · Elektronica-ICT",
    title: "Doelgericht werken met AI",
    mission: "Haal uit één rommelige lesnotitie drie betrouwbare bestanden en versla de verleiding om ontbrekende afspraken zelf in te vullen.",
    objectives: [
      "Maak een samenvatting, takenlijst en agenda.",
      "Controleer elke afspraak tegen de bron.",
      "Bewijs dat je een foute presentatierij durft te schrappen."
    ],
    intro: {
      eyebrow: "Hoofdstuk 1 · Elektronica-ICT · eerste jaar",
      title: "Doelgericht werken met AI",
      lead:
        "Je hebt de les over een groepspresentatie gemist. Een medestudent deelt de lesnotities. Wat moet je onthouden, wat moet je doen en wanneer moet je ergens zijn?",
      body:
        "<p>In dit leerpad maak je voor elk van die vragen een eigen bestand. Je probeert twee AI-opdrachten, controleert de antwoorden en bewaart de uitkomst in je <strong>Life Organization Platform (LOP)</strong>.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je hebt een les gemist en een medestudent stuurt je een rommelige notitie door: losse zinnen, een paar datums, een lokaal dat ergens tussen staat. Je plakt alles in een chat, typt «vat samen» en krijgt binnen enkele seconden een nette alinea. Handig, tot je merkt dat je niet meer weet welke deadline nu bij welke taak hoort. Neem je het antwoord over, dan loop je het risico met een verzonnen datum verder te werken. Zoek je alles zelf op, dan ben je een half uur bezig aan iets wat de AI in vijf seconden deed.</p>" +
        "<p>In dit hoofdstuk leer je de opdracht zo stellen dat je het antwoord achteraf kunt controleren: welke bron telt, welk formaat je wil en waaraan je het resultaat toetst. Daarna vergelijk je het antwoord met de oorspronkelijke notitie en haal je de fouten eruit. Zo win je tijd zonder blind te vertrouwen. De AI kan de samenvatting sneller maken dan jij, maar jij moet kunnen beoordelen of ze klopt.</p>" +
        "</div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>tien stappen</strong>. Elke stap heeft een controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen chataccount nodig</strong>: in stap 3 kies je je route.</li>" +
        "</ul></div>" +
        fig(SVG_ROADMAP, "Vier fasen: eerst de werkmap en de AI-keuze, dan twee prompts, daarna broncontrole en opslag, en tot slot datastroom, formaat en procesbewijs.") +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je gekozen route, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        "<h2>De vijf bestanden die je maakt</h2>" +
        '<div class="table-wrap"><table>' +
        "<tr><th>Bestand</th><th>Wat vind je erin?</th></tr>" +
        "<tr><td><code>lesnotities.md</code></td><td>De oorspronkelijke fictieve lesnotities</td></tr>" +
        "<tr><td><code>samenvatting.md</code></td><td>Wat je over groepswerk moet onthouden</td></tr>" +
        "<tr><td><code>To-do.md</code></td><td>Wat je moet doen en welke deadlines daarbij horen</td></tr>" +
        "<tr><td><code>agenda.md</code></td><td>Waar en wanneer het feedbackoverleg plaatsvindt</td></tr>" +
        "<tr><td><code>procesbewijs.md</code></td><td>Welke keuzes en controles je zelf maakte</td></tr>" +
        "</table></div>" +
        "<p>De fictieve groepspresentatie is de doorlopende case. Aan het einde heb je op je eigen laptop een werkende mini-vault met vijf bestanden.</p>" +
        '<details class="solution"><summary>Tijdsindeling voor de live les</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Stappen</th></tr>" +
        "<tr><td>0–50 min</td><td>1–2 · Werkmap openen en bepalen waar AI helpt</td></tr>" +
        "<tr><td>50–120 min</td><td>3–5 · Twee prompts uitvoeren en vergelijken</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td></tr>" +
        "<tr><td>135–190 min</td><td>6–7 · Broncontrole, opslag en links testen</td></tr>" +
        "<tr><td>190–240 min</td><td>8–10 · Datastroom, formaten en eindcontrole</td></tr>" +
        "</table></div></details>" +
        '<details class="solution"><summary>Voor de docent · draaiboek en vaste antwoorden</summary>' +
        "<p>Geeft je het OPO voor het eerst? Het docentdraaiboek legt per slide uit wat je doet, wat je vraagt en welk antwoord je mag verwachten. Het bevat ook de tijdsindeling, veelgemaakte fouten en een verkorte route voor één lesuur.</p>" +
        "<p><strong>Vaste antwoorden:</strong> B204 hoort bij het feedbackoverleg op woensdag 9 december 2026, 14.00–14.30 uur. De gegevens van de definitieve presentatie ontbreken. Taak 3 heeft geen deadline.</p>" +
        '<p><a href="downloads/docentdraaiboek.md" download>⬇ Download het docentdraaiboek</a></p>' +
        "</details>"
    },
    routes: [
      {
        v: "chat",
        t: "Met een toegelaten chatdienst",
        d: "Je voert de prompts uit in een nieuw gesprek en plakt alleen de fictieve lesnotitie."
      },
      {
        v: "offline",
        t: "Zonder chatdienst (oefenroute)",
        d: "Je leest antwoord A en B. Je verstuurt niets."
      }
    ],
    steps: [
      {
        title: "Open je lokale werkmap",
        learn:
          "Een <strong>vault</strong> is een map met notities die je in Obsidian opent. De notities zijn gewone Markdown-bestanden. Markdown gebruikt tekens om structuur aan te geven: <code>#</code> met een spatie begint een titel, <code>- [ ]</code> met een spatie maakt een afvinktaak. Een teksteditor toont de tekens; Obsidian kan de titel en het afvinkvakje weergeven.",
        do:
          "<ol>" +
          "<li>Download <code>miniVault.zip</code> en pak de map uit naar een werkmap waarin je mag schrijven, bijvoorbeeld je documentenmap." +
          '<p><a class="btn-download" href="downloads/miniVault.zip" download>⬇ Download miniVault.zip</a></p>' +
          '<p class="field-help">De zip bevat alleen de oorspronkelijke <code>lesnotities.md</code>.</p></li>' +
          "<li>Heb je enkel het losse bestand? Maak dan zelf de map <code>miniVault</code> en bewaar daarin de notitie als gewone tekst met de naam <code>lesnotities.md</code>. " +
          '<a href="downloads/lesnotities.md" download>Download lesnotities.md</a></li>' +
          "<li>Open de map in Obsidian: kies <strong>Open folder as vault</strong>, selecteer <code>miniVault</code> en bevestig met <strong>Open</strong>. Open links <code>lesnotities</code>. Of open <code>lesnotities.md</code> in een gewone teksteditor.</li>" +
          "<li>Bekijk hoe de titel in een teksteditor begint met <code>#</code>. Wijs de afspraken over samenwerken aan, de acties die je moet uitvoeren en het moment waarop je ergens moet zijn.</li>" +
          "</ol>" +
          '<div class="block warn"><h3>Gaat er iets mis?</h3><ul>' +
          "<li>Is de zijbalk leeg? Controleer of je de map opende die het bestand <strong>direct</strong> bevat, niet de bovenliggende map.</li>" +
          "<li>Staat je bestand als <code>lesnotities.md.txt</code> in de bestandsbeheerder? Dan is de extensie dubbel. Hernoem het naar <code>lesnotities.md</code> en toon zo nodig de volledige bestandsnaam.</li>" +
          "</ul></div>" +
          fig(SVG_VAULT, "De map miniVault met de bron. De vier andere bestanden ontstaan in stap 7 en 10."),
        success:
          "Je weet waar <code>miniVault</code> op je computer staat en je ziet de titel «Samenwerken aan een groepspresentatie».",
        xp: 10,
        badge: { id: "ch1-werkmap", label: "Werkmap geopend", icon: "📁" },
        items: [
          { type: "selfcheck", text: "Ik heb miniVault.zip uitgepakt naar een map waarin ik mag schrijven." },
          { type: "selfcheck", text: "Ik heb de map miniVault geopend in Obsidian of in een teksteditor en zie lesnotities." },
          {
            type: "single",
            q: "Welke titel staat bovenaan lesnotities.md?",
            options: ["Samenwerken aan een groepspresentatie", "Doelgericht werken met AI", "Feedbackoverleg in B204"],
            correct: 0,
            ok: "Juist. Dat is de titel van de fictieve lesnotitie.",
            no: "Nog niet. Open lesnotities.md en kijk naar de eerste regel die met # begint."
          },
          {
            type: "single",
            q: "Je bestand heet lesnotities.md.txt en je editor toont geen opmaak. Wat doe je?",
            options: [
              "Ik hernoem het bestand naar lesnotities.md en controleer de volledige extensie.",
              "Ik laat het zo; de inhoud is toch juist.",
              "Ik maak een nieuwe map en begin opnieuw."
            ],
            correct: 0,
            ok: "Goed. De extensie was dubbel; met lesnotities.md opent de notitie correct.",
            no: "Nog niet. Een dubbele extensie verbergt de echte bestandsnaam. Hernoem naar lesnotities.md."
          }
        ]
      },
      {
        title: "Kies waar AI helpt",
        learn:
          "Een chatassistent kan tekst ordenen of herformuleren. Je kunt tijd winnen als je vooraf weet wat je nodig hebt en de uitvoer daarna snel kunt controleren.",
        do:
          "<p>Kies voor elk geval <strong>zelf doen</strong>, <strong>AI laten helpen en controleren</strong> of <strong>eerst een bevestigde bron zoeken</strong>. Bedenk telkens één reden. Je krijgt pas feedback nadat je een reden hebt geschreven.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Taak</th><th>Probeer eerst dit</th></tr>" +
          "<tr><td>Maak uit de lesnotities een samenvatting, takenlijst en agenda.</td><td>Bedenk welk deel AI kan versnellen en hoe jij het controleert.</td></tr>" +
          "<tr><td>Zoek het lokaal van het feedbackoverleg.</td><td>Zoek ‘lokaal’ en lees de volledige zin.</td></tr>" +
          "<tr><td>Zoek het moment van de definitieve presentatie.</td><td>Kijk of de lesnotitie die informatie geeft.</td></tr>" +
          "</table></div>" +
          fig(SVG_DECISION, "AI ordent en jij controleert; feiten uit de bron zoek je zelf of in een bevestigde bron."),
        success:
          "AI kan een eerste ordening voorstellen. B204 vind je sneller rechtstreeks in de bron. Voor de definitieve presentatie heb je een bevestigde planning nodig. Noteer voorlopig dat die gegevens ontbreken.",
        xp: 10,
        badge: { id: "ch1-ai-keuze", label: "AI-keuzes gemaakt", icon: "🧭" },
        items: [
          {
            type: "choiceReason",
            q: "Maak uit de lesnotities een samenvatting, takenlijst en agenda.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: [1],
            reasonLabel: "Waarom?",
            ok: "AI kan een eerste ordening voorstellen; jij controleert het resultaat daarna tegen de bron.",
            no: "Denk aan wat AI hier kan versnellen en hoe jij het controleert. Een eerste ordening maken is typisch AI-werk met jouw controle."
          },
          {
            type: "choiceReason",
            q: "Zoek het lokaal van het feedbackoverleg.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: [0, 2],
            reasonLabel: "Waarom?",
            ok: "Juist. B204 vind je sneller rechtstreeks in de bron; je hoeft hier geen AI voor te vragen.",
            no: "Nog niet. Dit staat letterlijk in de lesnotitie. Je vindt het sneller door zelf in de bron te zoeken of een bevestigde bron te raadplegen."
          },
          {
            type: "choiceReason",
            q: "Zoek het moment van de definitieve presentatie.",
            options: ["Zelf doen", "AI laten helpen en controleren", "Eerst een bevestigde bron zoeken"],
            correct: [2],
            reasonLabel: "Waarom?",
            ok: "Juist. De lesnotitie geeft die informatie niet. Je hebt een bevestigde planning nodig.",
            no: "Nog niet. De lesnotitie vermeldt dit moment niet. Je hebt een bevestigde bron nodig; AI mag dit niet verzinnen."
          }
        ]
      },
      {
        title: "Kies wat je deelt en probeer een vage opdracht",
        learn:
          "Zodra je tekst naar een chatdienst verstuurt, kan de dienst die verwerken. Gebruik alleen de fictieve tekst uit <code>lesnotities.md</code>. De rest van je vault en je echte studiegegevens zijn hier overbodig.",
        requiresRoute: true,
        do: function (route) {
          var instr;
          if (!route) {
            instr = '<p class="field-help">Kies eerst je route hierboven. De instructies hieronder passen zich aan je keuze aan.</p>';
          } else if (route === "chat") {
            instr =
              "<ol>" +
              "<li>Open een <strong>nieuw gesprek</strong> in de toegelaten chatdienst.</li>" +
              "<li>Typ de opdracht hieronder en plak daaronder de fictieve lesnotitie. Verstuur het geheel.</li>" +
              "<li>Bewaar één zin of eigenschap uit het antwoord voor de vergelijking. Laat het antwoord openstaan of noteer het lokaal.</li>" +
              "</ol>";
          } else {
            instr =
              "<p>Je werkt zonder chatdienst. Lees antwoord A hieronder. Je verstuurt niets.</p>" +
              '<details class="solution"><summary>Antwoord A · Vage vraag</summary><p>' +
              ANSWER_A +
              "</p></details>" +
              "<p>Bewaar één zin of eigenschap uit antwoord A voor de vergelijking.</p>";
          }
          return (
            "<p>Gebruik in een <strong>door je opleiding toegelaten chatdienst</strong> alleen de fictieve tekst uit <code>lesnotities.md</code>. Zodra je de tekst verzendt, kan de dienst die verwerken. De rest van je vault en je echte studiegegevens zijn voor deze opdracht overbodig.</p>" +
            '<div id="routeSlot"></div>' +
            fig(SVG_ROUTES, "Beide routes leiden naar dezelfde leerdoelen en dezelfde vijf eindbestanden.") +
            "<p>Voorspel eerst welke vorm het antwoord zal krijgen. Verwacht je een lijst, een alinea of aparte bestanden?</p>" +
            "<p>Typ deze opdracht:</p>" +
            cb(PROMPT_VAGUE) +
            instr
          );
        },
        success:
          "Je kunt aanwijzen wat de vraag openlaat. Ook als het antwoord toevallig taken noemt, vraagt de prompt nergens om drie aparte bestanden, een afvinklijst of een agenda.",
        xp: 10,
        badge: { id: "ch1-vage-prompt", label: "Eerste prompt geprobeerd", icon: "💬" },
        items: [
          {
            type: "single",
            q: "Welke vorm verwacht je van «Vat deze les samen.»?",
            options: [
              "Eén doorlopende alinea of korte samenvatting",
              "Drie aparte bestanden met taken en agenda",
              "Een afvinklijst met deadlines"
            ],
            correct: 0,
            ok: "Juist. Een vage vraag levert meestal één blok tekst, geen drie bestanden.",
            no: "Kijk naar wat de vraag letterlijk vraagt: alleen samenvatten. Drie bestanden of een afvinklijst vraagt ze niet."
          },
          {
            type: "text",
            q: "Noteer één zin of eigenschap uit het antwoord dat je wilt onthouden.",
            placeholder: "Bijvoorbeeld: het antwoord is één alinea zonder taken of agenda.",
            min: 5
          },
          {
            type: "single",
            q: "Wat laat de vage vraag open?",
            options: [
              "Ze vraagt niet om drie aparte bestanden, een afvinklijst of een agenda.",
              "Ze noemt de bron niet.",
              "Ze vraagt om een deadline."
            ],
            correct: 0,
            ok: "Juist. Ook als het antwoord toevallig taken noemt, vraagt de prompt nergens om drie bestanden, een afvinklijst of een agenda.",
            no: "Nog niet. De vraag vraagt alleen om samen te vatten. Drie bestanden, een afvinklijst of een agenda vraagt ze niet."
          }
        ]
      },
      {
        title: "Schrijf een precieze opdracht",
        learn:
          "Een <strong>prompt</strong> is de opdracht die je aan de assistent geeft. De <strong>context</strong> is wat de assistent mag gebruiken. <strong>Acceptatiecriteria</strong> zijn eigenschappen die jij achteraf kunt controleren, zoals één afvinkitem per expliciete taak.",
        do: function (route) {
          return (
            "<p>Een prompt bestaat uit een paar vaste onderdelen. Herken ze in de prompt hieronder.</p>" +
            '<div class="table-wrap"><table>' +
            "<tr><th>Onderdeel</th><th>Wat leg je voor deze opdracht vast?</th></tr>" +
            "<tr><td>Doel</td><td>Weten wat je moet onthouden, doen en inplannen</td></tr>" +
            "<tr><td>Publiek</td><td>Een eerstejaars die de les heeft gemist</td></tr>" +
            "<tr><td>Context</td><td>Dezelfde fictieve lesnotitie</td></tr>" +
            "<tr><td>Formaat</td><td>Drie tekstblokken in Markdown</td></tr>" +
            "<tr><td>Acceptatiecriteria</td><td>Eén blok per bestand, alleen bevestigde informatie, samen te toetsen aan de bron</td></tr>" +
            "</table></div>" +
            fig(SVG_PROMPT, "Vijf onderdelen die je in de precieze opdracht vastlegt.") +
            "<p>Kopieer deze prompt en vervang de tekst tussen vierkante haken door de volledige fictieve notitie. Voorspel hoeveel taken en agenda-afspraken de bron volgens jou bevat.</p>" +
            cb(PROMPT_PRECISE) +
            "<p>" +
            (route === "chat"
              ? "Voer de prompt nu uit in een <strong>nieuw gesprek</strong> in dezelfde dienst. Plak onder <code>BEGIN BRON</code> de volledige tekst van <code>lesnotities.md</code>."
              : "Je werkt zonder chatdienst. Lees antwoord B hieronder. Je verstuurt niets.") +
            "</p>" +
            '<details class="solution"><summary>Antwoord B · Uitgewerkte opdracht</summary>' +
            "<p>Kopieer per bestand de inhoud van het bijbehorende blok. De labels en codeblokmarkeringen horen niet in de vaultbestanden. In minstens één blok zit een bewering die je eerst moet nakijken.</p>" +
            "<h3>samenvatting.md</h3>" + cb(ANSWER_B_SAMENVATTING) +
            "<h3>To-do.md</h3>" + cb(ANSWER_B_TODO) +
            "<h3>agenda.md</h3>" + cb(ANSWER_B_AGENDA) +
            "</details>"
          );
        },
        success:
          "Je kunt in je tweede opdracht de regels aanwijzen die het publiek, de bron en het gewenste eindresultaat vastleggen.",
        xp: 10,
        badge: { id: "ch1-precieze-prompt", label: "Precieze prompt", icon: "🎯" },
        items: [
          {
            type: "single",
            q: "Welke regel legt het publiek vast?",
            options: [
              "Help een afwezige eerstejaars om uit de lesnotities te halen wat die moet onthouden, doen en inplannen.",
              "Gebruik alleen de bron hieronder.",
              "Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven."
            ],
            correct: 0,
            ok: "Juist. «een afwezige eerstejaars» is het publiek.",
            no: "Nog niet. Zoek de regel die zegt voor wie het antwoord bedoeld is."
          },
          {
            type: "single",
            q: "Welke regel legt de context vast?",
            options: [
              "Gebruik alleen de bron hieronder.",
              "Help een afwezige eerstejaars om uit de lesnotities te halen wat die moet onthouden, doen en inplannen.",
              "Voeg in elk blok [Lesnotities](lesnotities.md) toe."
            ],
            correct: 0,
            ok: "Juist. De context is de bron die de assistent mag gebruiken.",
            no: "Nog niet. Zoek de regel over welke bron de assistent mag gebruiken."
          },
          {
            type: "single",
            q: "Welke regel legt het formaat vast?",
            options: [
              "Geef drie aparte Markdown-blokken met telkens de bestandsnaam erboven.",
              "Vul ontbrekende datums, uren of lokalen nooit zelf in.",
              "Help een afwezige eerstejaars om uit de lesnotities te halen wat die moet onthouden, doen en inplannen."
            ],
            correct: 0,
            ok: "Juist. Drie Markdown-blokken met bestandsnaam is het gevraagde formaat.",
            no: "Nog niet. Zoek de regel die zegt in welke vorm je het antwoord wilt."
          },
          {
            type: "single",
            q: "Wat is het doel van deze opdracht?",
            options: [
              "Weten wat je moet onthouden, doen en inplannen",
              "Een presentatie leren maken",
              "Een chatdienst leren kiezen"
            ],
            correct: 0,
            ok: "Juist. Dat doel staat in de eerste regel en in de tabel.",
            no: "Nog niet. Kijk naar de eerste regel van de prompt en naar de rij «Doel»."
          },
          {
            type: "single",
            q: "Welke regel zegt hoe het antwoord met ontbrekende gegevens moet omgaan?",
            options: [
              "Vul ontbrekende datums, uren of lokalen nooit zelf in.",
              "Voeg in elk blok [Lesnotities](lesnotities.md) toe.",
              "Gebruik alleen de bron hieronder."
            ],
            correct: 0,
            ok: "Juist. Die regel is een acceptatiecriterium voor onzekerheid.",
            no: "Nog niet. Zoek de regel over datums, uren of lokalen."
          },
          {
            type: "number",
            q: "Hoeveel expliciete taken bevat de bron volgens jou?",
            answer: 3,
            ok: "Goed voorspeld: de bron bevat drie taken.",
            no: "Kijk nog eens naar de lijst «Wat je moet doen». Tel de genummerde taken."
          },
          {
            type: "number",
            q: "Hoeveel bevestigde agenda-afspraken bevat de bron volgens jou?",
            answer: 1,
            ok: "Goed: één bevestigde afspraak, het feedbackoverleg.",
            no: "Kijk naar de sectie «Afspraak». Er staat één moment in."
          },
          {
            type: "selfcheck",
            text: "Ik heb de prompt uitgevoerd in een nieuw gesprek of antwoord B gelezen."
          }
        ]
      },
      {
        title: "Vergelijk en verbeter de antwoorden",
        learn:
          "Je vergelijkt de twee antwoorden op vorm, feiten en onzekerheid. Een verschil is pas bruikbaar als je het aan een regel uit de tweede prompt kunt koppelen.",
        do:
          "<ol>" +
          "<li>Zet de antwoorden naast elkaar. Controleer bij beide of je een samenvatting krijgt, de taken kunt afvinken, de afspraken herkent en kunt zien welke informatie ontbreekt.</li>" +
          "<li>Kies één concreet verschil dat je kunt verklaren met een regel uit de tweede prompt. Zijn de antwoorden vergelijkbaar, benoem dan één eigenschap die de precieze opdracht expliciet vastlegt.</li>" +
          "<li>Verbeter één concreet punt. Als de chat de taken bijvoorbeeld in een alinea zet, vraag dan «Herschrijf uitsluitend <code>To-do.md</code> met één afvinkitem per expliciete taak. Zet de bevestigde deadlines bij de bijbehorende taak.» Je kunt een kleine fout ook zelf corrigeren.</li>" +
          "</ol>" +
          '<div class="block note"><h3>Hervatpunt</h3><p>Heb je een pauze genomen of is je live antwoord onbruikbaar? Gebruik dan antwoord B om verder te werken. Houd <code>lesnotities.md</code> ernaast.</p></div>' +
          fig(SVG_COMPARE, "De vage opdracht levert één blok; de precieze opdracht levert drie aparte bestanden."),
        success:
          "Je hebt een antwoord of oefenuitvoer met drie afzonderlijke blokken. Als je live antwoord die niet geeft, gebruik dan B om verder te werken.",
        xp: 10,
        badge: { id: "ch1-vergelijker", label: "Antwoorden vergeleken", icon: "🔍" },
        items: [
          {
            type: "single",
            q: "Welk verschil tussen antwoord A en B komt door een regel uit de tweede prompt?",
            options: [
              "B geeft drie aparte blokken met een bestandsnaam, omdat de prompt drie Markdown-blokken vraagt.",
              "B is langer, omdat de prompt om meer woorden vraagt.",
              "B noemt B204, omdat de prompt een lokaal vraagt."
            ],
            correct: 0,
            ok: "Juist. De prompt vraagt letterlijk om drie aparte Markdown-blokken met de bestandsnaam erboven.",
            no: "Nog niet. Zoek in de prompt de regel over drie blokken en bestandsnamen."
          },
          {
            type: "text",
            q: "Beschrijf kort welk concreet punt je hebt verbeterd.",
            placeholder: "Bijvoorbeeld: ik zette de taken in een afvinklijst met de deadlines bij de juiste taak.",
            min: 5
          },
          {
            type: "selfcheck",
            text: "Ik heb één concreet punt verbeterd (of de verbetering uit de prompt toegepast)."
          }
        ]
      },
      {
        title: "Controleer de inhoud tegen de bron",
        learn:
          "<strong>Verificatie</strong> betekent hier dat je een conclusie koppelt aan de bronzin die ze ondersteunt. Een bestaand lokaal of tijdstip kan bij de verkeerde afspraak belanden.",
        do:
          "<ol>" +
          "<li>Lees de agenda uit antwoord B hieronder, ook als je live antwoord correct is. Daar staat een definitieve presentatie op vrijdag 11 december 2026 om 16.00 uur in B204. Zoek in de lesnotitie bewijs voor die datum, dat uur en die plaats <strong>bij deze gebeurtenis</strong>.</li>" +
          "<li>Kopieer de agenda uit B naar een kladbestand of kladvenster en verwijder daar de onjuiste rij. Verwijder ook eventuele onbevestigde afspraken in je live uitkomst. Noteer in de agenda die je straks bewaart onder de tabel dat datum, tijd en plaats van de definitieve presentatie niet in de lesnotities staan. Voeg die zin ook toe als de tabel al correct was.</li>" +
          "<li>Controleer alle drie de blokken met de tabel. Behoud in de derde taak de volgorde «na het overleg» en noteer «deadline niet vermeld». Een volgorde geeft hier geen uiterste datum.</li>" +
          "</ol>" +
          "<h3>Agenda uit antwoord B</h3>" +
          cb(ANSWER_B_AGENDA) +
          fig(SVG_TIMELINE, "Twee bevestigde deadlines, één bevestigd overleg en één onbevestigde presentatie."),
        success:
          "Je kunt drie taken, één bevestigde afspraak en één open punt aanwijzen. Je kunt in eigen woorden uitleggen waarom de bron B204 bevestigt voor het overleg.",
        xp: 10,
        badge: { id: "ch1-broncontrole", label: "Bron gecontroleerd", icon: "✅" },
        items: [
          {
            type: "single",
            q: "Welke rij in de agenda uit antwoord B is onbevestigd?",
            options: [
              "Vrijdag 11 december 2026 · 16.00 uur · Definitieve presentatie · B204",
              "Woensdag 9 december 2026 · 14.00–14.30 uur · Feedbackoverleg · B204"
            ],
            correct: 0,
            ok: "Juist. De lesnotities noemen geen datum, tijd of lokaal voor de definitieve presentatie.",
            no: "Nog niet. Vergelijk elke rij met de lesnotitie. Welke gebeurtenis krijgt daar geen datum of tijd?"
          },
          {
            type: "single",
            q: "Waar hoort B204 volgens de lesnotitie bij?",
            options: ["Bij het feedbackoverleg", "Bij de definitieve presentatie", "Bij de inleverdeadline van taak 1"],
            correct: 0,
            ok: "Juist. B204 staat alleen bij het feedbackoverleg.",
            no: "Nog niet. Zoek «B204» in de lesnotitie en lees de volledige zin."
          },
          {
            type: "single",
            q: "Wat is de deadline van taak 1?",
            options: [
              "Dinsdag 8 december 2026 om 18.00 uur",
              "Woensdag 9 december 2026 om 12.00 uur",
              "Deadline niet vermeld"
            ],
            correct: 0,
            ok: "Juist. Die deadline staat bij taak 1.",
            no: "Nog niet. Lees taak 1 in de lesnotitie en neem de datum en het uur over."
          },
          {
            type: "single",
            q: "Wat is de deadline van taak 2?",
            options: [
              "Dinsdag 8 december 2026 om 18.00 uur",
              "Woensdag 9 december 2026 om 12.00 uur",
              "Deadline niet vermeld"
            ],
            correct: 1,
            ok: "Juist. Die deadline staat bij taak 2.",
            no: "Nog niet. Lees taak 2 in de lesnotitie en neem de datum en het uur over."
          },
          {
            type: "single",
            q: "Wat geldt voor taak 3?",
            options: [
              "Ze gebeurt na het overleg en heeft geen opgegeven deadline.",
              "Ze moet voor het overleg klaar zijn.",
              "Ze heeft dezelfde deadline als taak 1."
            ],
            correct: 0,
            ok: "Juist. «Na het overleg» is een volgorde, geen uiterste datum.",
            no: "Nog niet. Lees taak 3: er staat een volgorde, maar geen datum of uur."
          },
          {
            type: "single",
            q: "Hoeveel bevestigde agenda-afspraken blijven er over?",
            options: ["Eén: het feedbackoverleg", "Twee: overleg en presentatie", "Geen"],
            correct: 0,
            ok: "Juist. Alleen het feedbackoverleg is bevestigd.",
            no: "Nog niet. Tel alleen de afspraken waarvoor de bron een datum of tijd geeft."
          },
          {
            type: "selfcheck",
            text: "Ik heb de onbevestigde presentatierij verwijderd en onder de tabel genoteerd dat datum, tijd en plaats van de presentatie niet in de lesnotities staan."
          }
        ],
        solution:
          '<div class="table-wrap"><table>' +
          "<tr><th>Onderdeel</th><th>Verwachte uitkomst na controle</th></tr>" +
          "<tr><td>Samenvatting</td><td>Rolverdeling, feedbackronde en versieafspraak komen terug. De groep kiest tijdens het overleg welke feedback ze verwerkt.</td></tr>" +
          "<tr><td>Taak 1</td><td>Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument, uiterlijk dinsdag 8 december 2026 om 18.00 uur.</td></tr>" +
          "<tr><td>Taak 2</td><td>Lees de feedback op je eigen voorstel, uiterlijk woensdag 9 december 2026 om 12.00 uur.</td></tr>" +
          "<tr><td>Taak 3</td><td>Verwerk na het overleg de gekozen feedback in de presentatie. De deadline is niet vermeld.</td></tr>" +
          "<tr><td>Agenda</td><td>Eén afspraak: feedbackoverleg op woensdag 9 december 2026 van 14.00 tot 14.30 uur in B204. De gegevens van de presentatie staan apart als onbevestigd.</td></tr>" +
          "</table></div>"
      },
      {
        title: "Sla de bestanden op en test de links",
        learn:
          "Je bewaart de drie gecontroleerde blokken als aparte Markdown-bestanden naast de ongewijzigde lesnotitie. Elk bestand linkt terug naar de bron.",
        do:
          "<ol>" +
          "<li>Maak in Obsidian een nieuwe notitie met <strong>Ctrl+N</strong> of op macOS <strong>Cmd+N</strong>. Typ <code>samenvatting</code> en bevestig met <strong>Enter</strong>. In een gewone teksteditor maak je een leeg bestand en bewaar je het als <code>samenvatting.md</code> naast <code>lesnotities.md</code>. Gebruik platte tekst als je editor kan kiezen tussen platte en opgemaakte tekst.</li>" +
          "<li>Plak het gecontroleerde tekstblok. Kopieer enkel wat tussen de buitenste regels met drie backticks staat als de chat een volledig Markdown-blok toont. Doe hetzelfde voor <code>To-do.md</code> en <code>agenda.md</code>. Gebruik voor de agenda de gecontroleerde live uitkomst of, zonder chat, je verbeterde kopie van de agenda uit B. Typ in Obsidian opnieuw enkel de namen zonder extensie. Behoud de hoofdletter <strong>T</strong> in <code>To-do.md</code>.</li>" +
          "<li>Controleer aan het eind van elk nieuw bestand de link <code>[Lesnotities](lesnotities.md)</code> en voeg hem toe waar die ontbreekt. Schakel naar de leesweergave met <strong>Ctrl+E</strong> of <strong>Cmd+E</strong> op macOS. Klik in elk bestand de link aan. In een gewone teksteditor controleer je of de naam tussen de haakjes overeenkomt met de naam van het bestand ernaast.</li>" +
          "<li>Kijk in je bestandsbeheerder of de oorspronkelijke lesnotitie nog apart bestaat. Heropen de agenda en takenlijst. In Obsidian zie je een tabel en afvinkvakjes. Verschijnen de volledige notities als code, verwijder dan eventuele meegekopieerde buitenste backticks.</li>" +
          "</ol>" +
          '<p><a class="btn-download" href="downloads/referentieVault.zip" download>⬇ Download referentievault (vergelijken of hervatten)</a></p>' +
          '<p class="field-help">Maak van de referentievault een aparte lokale kopie. Ze bevat al een voorbeeld van <code>procesbewijs.md</code>; vervang die inhoud bij stap 10 door je eigen bewijs.</p>' +
          fig(SVG_LINKS, "De vier nieuwe bestanden verwijzen met dezelfde link naar de ongewijzigde bron."),
        success:
          "Je hebt de lesnotities, samenvatting, takenlijst en agenda in je map. De drie bronverwijzingen komen uit bij dezelfde ongewijzigde <code>lesnotities.md</code>.",
        xp: 10,
        badge: { id: "ch1-links", label: "Bestanden en links", icon: "🔗" },
        items: [
          { type: "selfcheck", text: "Ik heb samenvatting.md, To-do.md en agenda.md naast de ongewijzigde lesnotities.md opgeslagen." },
          { type: "selfcheck", text: "In elk nieuw bestand staat de link [Lesnotities](lesnotities.md) en de link opent de juiste notitie." },
          {
            type: "single",
            q: "Hoe herken je overbodige buitenste backticks?",
            options: [
              "De volledige notitie verschijnt als code, met ``` aan het begin en einde.",
              "De titel staat in het vet.",
              "De afvinkvakjes zijn aangevinkt."
            ],
            correct: 0,
            ok: "Juist. Verwijder de buitenste backticks zodat de opmaak weer werkt.",
            no: "Nog niet. Kijk of je ``` ziet staan rond de hele notitie."
          },
          { type: "selfcheck", text: "Ik heb de oorspronkelijke lesnotitie ongewijzigd gelaten." }
        ]
      },
      {
        title: "Volg de gegevensstroom",
        learn:
          "De route is: lokale notitie → geplakte tekst → chatdienst → antwoord → lokale vault. Het punt waarop de tekst op afstand verwerkt kan worden, is het versturen.",
        do: function (route) {
          return (
            "<p>Teken de route <code>lokale notitie → geplakte tekst → chatdienst → antwoord → lokale vault</code>. Wijs het punt aan waarop de tekst op afstand verwerkt kan worden.</p>" +
            "<ol>" +
            "<li>Zoek voor de gebruikte chatdienst uit wat die <strong>verwerkt</strong>, wat ze kan <strong>bewaren</strong> en of ze die gegevens <strong>hergebruikt</strong>, bijvoorbeeld voor modelverbetering. Noteer dienst, modus of accounttype, bron en raadpleegdatum. Neem geen persoonlijke accountgegevens op.</li>" +
            "<li>" +
            (route === "offline"
              ? "Je gebruikt de oefenroute en hebt niets verzonden. Gebruik de fictieve beleidskaart hieronder om dezelfde drie vragen te beantwoorden."
              : "Gebruik je de oefenroute, noteer dan dat je niets hebt verzonden en gebruik de fictieve beleidskaart hieronder.") +
            "</li>" +
            "<li>Noteer «onbevestigd» als de bron jouw situatie openlaat. Controleer bij andere opleidingsopdrachten vooraf welke hulp is toegestaan en hoe je die vermeldt.</li>" +
            "</ol>" +
            '<details class="solution"><summary>Fictieve beleidskaart</summary><p>' + POLICY + "</p></details>" +
            fig(SVG_DATAFLOW, "De tekst verlaat je toestel bij het versturen. Daarna kan de dienst verwerken, bewaren en hergebruiken.") +
            '<p class="field-help">Officiële naslag (optioneel): ' +
            '<a href="https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" target="_blank" rel="noopener">ChatGPT-gegevensinstellingen</a> · ' +
            '<a href="https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt" target="_blank" rel="noopener">Chat- en bestandsbewaring</a>.</p>'
          );
        },
        success:
          "Je kunt uitleggen waarom een instelling voor modelverbetering alleen nog niets zegt over hoelang gegevens worden bewaard.",
        xp: 10,
        badge: { id: "ch1-datastroom", label: "Datastroom gevolgd", icon: "🛰️" },
        items: [
          {
            type: "single",
            q: "Waar kan de tekst op afstand verwerkt worden?",
            options: [
              "Zodra je de tekst naar de chatdienst verstuurt.",
              "Pas wanneer je het antwoord opslaat.",
              "Nooit, want je typt lokaal."
            ],
            correct: 0,
            ok: "Juist. Versturen is het moment waarop de tekst je toestel verlaat.",
            no: "Nog niet. Kijk naar het moment waarop de tekst je lokale map verlaat."
          },
          {
            type: "single",
            q: "Wat zegt de fictieve beleidskaart over bewaring in de tijdelijke oefenmodus?",
            options: [
              "Maximaal zeven dagen, voor storingsonderzoek.",
              "Onbeperkt, voor modelverbetering.",
              "De kaart zegt daar niets over."
            ],
            correct: 0,
            ok: "Juist. Zeven dagen, alleen voor storingsonderzoek.",
            no: "Nog niet. Lees de beleidskaart en zoek de termijn en het doel."
          },
          {
            type: "single",
            q: "Gebruikt de dienst in de tijdelijke modus gegevens om modellen te verbeteren?",
            options: ["Nee, in die modus niet.", "Ja, altijd.", "Alleen bij een betaald account."],
            correct: 0,
            ok: "Juist. In de tijdelijke modus staat modelverbetering uit.",
            no: "Nog niet. Lees de zin over modelverbetering in de beleidskaart."
          },
          {
            type: "single",
            q: "Zegt een instelling voor modelverbetering iets over hoelang gegevens bewaard worden?",
            options: [
              "Nee, dat zijn twee verschillende vragen.",
              "Ja, modelverbetering bepaalt de bewaartermijn.",
              "Ja, maar alleen bij koppelingen."
            ],
            correct: 0,
            ok: "Juist. Hergebruik en bewaring zijn aparte vragen met aparte antwoorden.",
            no: "Nog niet. Modelverbetering gaat over hergebruik, niet over de bewaartermijn."
          },
          {
            type: "text",
            q: "Leg in eigen woorden uit waarom een instelling voor modelverbetering geen antwoord geeft op de vraag hoelang gegevens bewaard worden.",
            placeholder: "Bijvoorbeeld: de instelling regelt of gegevens hergebruikt worden, niet hoe lang ze bewaard blijven.",
            min: 15
          },
          {
            type: "selfcheck",
            text: "Ik heb dienst, accounttype of modus, bron en raadpleegdatum lokaal genoteerd (of: ik heb niets verzonden en de oefenroute gebruikt)."
          }
        ]
      },
      {
        title: "Kies een formaat",
        learn:
          "Dezelfde versieafspraak bewaar je anders per bestemming. Een extensie hernoemen verandert het bestandsformaat niet.",
        do:
          "<p>Neem uit de lesnotities de zin «Werk in één gedeeld groepsdocument.» Vergelijk hoe je dezelfde inhoud onder de kop «Versieafspraak» zou bewaren.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Bestemming</th><th>Formaat en uitvoering</th></tr>" +
          "<tr><td>Bewerken in de vault</td><td><strong>Markdown.</strong> Gebruik <code># Versieafspraak</code> en op de volgende regels een lege regel en <code>- Werk in één gedeeld groepsdocument.</code></td></tr>" +
          "<tr><td>Publiceren op een webpagina</td><td><strong>HTML.</strong> Gebruik <code>&lt;h1&gt;Versieafspraak&lt;/h1&gt;</code> en een lijst met <code>&lt;ul&gt;&lt;li&gt;Werk in één gedeeld groepsdocument.&lt;/li&gt;&lt;/ul&gt;</code>.</td></tr>" +
          "<tr><td>Opleveren in een opgelegd sjabloon</td><td><strong>Word.</strong> Gebruik in het <code>.docx</code>-sjabloon de stijl <strong>Kop 1</strong> en plaats de zin in een lijst.</td></tr>" +
          "</table></div>" +
          "<p>Voorspel voor iedere bestemming wat je na het opslaan opent om te controleren of de structuur klopt. Een extensie hernoemen verandert het bestandsformaat niet.</p>" +
          fig(SVG_FORMATS, "Dezelfde versieafspraak in Markdown, HTML en Word."),
        success:
          "Je kiest Markdown voor de drie notities in je vault en je kunt uitleggen wanneer HTML of Word past bij een andere bestemming.",
        xp: 10,
        badge: { id: "ch1-formaat", label: "Formaat gekozen", icon: "🧩" },
        items: [
          {
            type: "single",
            q: "Welk formaat past bij bewerken in de vault?",
            options: ["Markdown", "HTML", "Word"],
            correct: 0,
            ok: "Juist. Markdown blijft bewerkbaar in je vault.",
            no: "Nog niet. Je wilt de notities in de vault verder bewerken."
          },
          {
            type: "single",
            q: "Welk formaat past bij publiceren op een webpagina?",
            options: ["Markdown", "HTML", "Word"],
            correct: 1,
            ok: "Juist. HTML geeft de browser structuur.",
            no: "Nog niet. Een browser leest opmaak via HTML."
          },
          {
            type: "single",
            q: "Welk formaat past bij een opgelegd sjabloon?",
            options: ["Markdown", "HTML", "Word"],
            correct: 2,
            ok: "Juist. Een opgelegd .docx-sjabloon vraagt Word.",
            no: "Nog niet. Een opgelegd sjabloon is meestal een .docx-bestand."
          },
          {
            type: "single",
            q: "Wat gebeurt er als je alleen de extensie hernoemt?",
            options: [
              "Het bestandsformaat verandert niet.",
              "Het bestand wordt automatisch HTML.",
              "De structuur wordt opnieuw opgebouwd."
            ],
            correct: 0,
            ok: "Juist. De inhoud blijft hetzelfde formaat; alleen de naam verandert.",
            no: "Nog niet. Denk aan het verschil tussen een naam en het echte formaat."
          },
          {
            type: "text",
            q: "Hoe controleer je na het opslaan of de structuur klopt?",
            placeholder: "Bijvoorbeeld: ik open het bestand en controleer of de kop en de lijst correct worden weergegeven.",
            min: 10
          }
        ]
      },
      {
        title: "Bewaar je procesbewijs en rond af",
        learn:
          "In <code>procesbewijs.md</code> leg je vast welke keuzes en controles je zelf maakte. Zo kun je later uitleggen waarom je resultaat klopt.",
        do:
          "<p>Maak in dezelfde map <code>procesbewijs.md</code> of open het bestaande voorbeeld als je met een kopie van de referentievault verder werkt. Vul vier korte regels in:</p>" +
          cb(PROCESBEWIJS_TEMPLATE) +
          "<p>Een concreet controlebewijs is bijvoorbeeld «De bron noemt B204 alleen voor het feedbackoverleg. Ik verwijderde de presentatierij en liet de datum, tijd en plaats van de presentatie open.» Noteer wat jij in jouw versie werkelijk deed.</p>" +
          '<div class="block success"><h3>Eindcontrole</h3><p>Open de map en wijs de vijf bestanden uit de begintabel aan. Kun je één bevestigde deadline, één taak zonder opgegeven deadline en één open agendadetail aanwijzen? Bewaar de map op dezelfde plaats. In Ch2 open je een kopie in VS Code of Zed en werk je verder met dezelfde tekstbestanden.</p></div>',
        success:
          "Je hebt <code>procesbewijs.md</code> lokaal ingevuld en de vijf eindbestanden gecontroleerd.",
        xp: 10,
        badge: { id: "ch1-procesbewijs", label: "Procesbewijs ingevuld", icon: "📝" },
        items: [
          { type: "selfcheck", text: "Ik heb procesbewijs.md in dezelfde map aangemaakt en de vier regels ingevuld." },
          { type: "selfcheck", text: "Ik heb de vijf bestanden in mijn mini-vault gecontroleerd." }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De bron verslaat de twijfel",
      intro: "Drie opdrachten scheiden wat de bron bevestigt van wat je brein zelf invult. Versla de baas en word Bronbewaker.",
      xp: 25,
      badge: { id: "ch1-baas", label: "Bronbewaker", icon: "🛡️" },
      items: [
        {
          type: "order",
          q: "Zet de werkwijze in de juiste volgorde.",
          items: [
            "Controleer de uitvoer tegen de bron",
            "Bepaal doel en publiek",
            "Bewaar de drie bestanden",
            "Schrijf de precieze opdracht",
            "Kies de bron"
          ],
          correct: [1, 4, 3, 0, 2],
          hint: "Eerst bepaal je waarvoor je het antwoord nodig hebt. Daarna kies je de bron, schrijf je de opdracht en pas op het einde bewaar je.",
          ok: "Juist. Je vertrekt van doel en bron en controleert pas daarna de uitvoer.",
          no: "Nog niet. Denk aan de volgorde: doel bepalen, bron kiezen, opdracht schrijven, controleren, bewaren."
        },
        {
          type: "bucket",
          q: "Verdeel deze gegevens: staan ze bevestigd in de bron of niet?",
          items: [
            "Feedbackoverleg: woensdag 9 december 2026, 14.00–14.30 uur, B204",
            "Definitieve presentatie: vrijdag 11 december 2026, 16.00 uur, B204",
            "Taak 1: voorstel plaatsen, uiterlijk dinsdag 8 december 2026, 18.00 uur",
            "Taak 3: gekozen feedback verwerken, deadline vrijdag 11 december"
          ],
          categories: ["Bevestigd in de bron", "Niet bevestigd"],
          correct: [0, 1, 0, 1],
          hint: "B204 staat alleen bij het feedbackoverleg. Voor de presentatie en de derde taak geeft de bron geen datum of deadline.",
          ok: "Juist. Alleen het feedbackoverleg en de eerste taak hebben in de bron een bevestigde datum of deadline.",
          no: "Nog niet. Controleer per rij de gebeurtenis én de bronzin. Een bestaand lokaal of uur maakt een andere bewering niet juist."
        },
        {
          type: "single",
          q: "Welk detail maakt de foutieve presentatierij in oefenuitvoer B onbetrouwbaar?",
          options: [
            "De presentatie krijgt een datum, tijd en lokaal die niet in de bron staan.",
            "Het feedbackoverleg staat in B204.",
            "De taak over feedback heeft een deadline van 12.00 uur."
          ],
          correct: 0,
          hint: "Lees de bronzin bij de presentatie. Staat daar een datum, uur of lokaal?",
          ok: "Juist. De presentatiegegevens zijn verzonnen; B204 hoort bij het feedbackoverleg.",
          no: "Nog niet. De fout zit in de presentatierij: de bron bevestigt die datum, tijd en plaats niet."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Open je map en wijs de vijf bestanden aan. Controleer daarna de feiten en de open punten.</p>' +
        fig(SVG_FINAL, "Vijf bestanden en drie dingen om aan te wijzen."),
      xp: 50,
      badge: { id: "ch1-meester", label: "Mini-vault meester", icon: "🏆" },
      completionHtml:
        "<p>Je mini-vault bevat vijf bestanden: <code>lesnotities.md</code>, <code>samenvatting.md</code>, <code>To-do.md</code>, <code>agenda.md</code> en <code>procesbewijs.md</code>.</p>" +
        "<p>Bewaar de map op dezelfde plaats. In Ch2 open je een kopie van dezelfde bestanden in VS Code of Zed.</p>",
      items: [
        {
          type: "multi",
          q: "Welke vijf bestanden horen in je mini-vault?",
          options: ["lesnotities.md", "samenvatting.md", "To-do.md", "agenda.md", "procesbewijs.md", "presentatie.md"],
          correct: [0, 1, 2, 3, 4],
          ok: "Juist. Dat zijn de vijf bestanden.",
          no: "Nog niet. Er hoort geen zesde bestand bij; kijk naar de begintabel."
        },
        {
          type: "single",
          q: "Welke deadline is bevestigd in de bron?",
          options: [
            "Dinsdag 8 december 2026 om 18.00 uur",
            "Vrijdag 11 december 2026 om 16.00 uur",
            "Donderdag 10 december 2026 om 9.00 uur"
          ],
          correct: 0,
          ok: "Juist. Die deadline staat bij taak 1.",
          no: "Nog niet. De presentatiedatum staat niet in de lesnotities."
        },
        {
          type: "single",
          q: "Welke taak heeft geen opgegeven deadline?",
          options: [
            "Verwerk na het overleg de gekozen feedback in de presentatie.",
            "Plaats je eigen voorstel voor één dia in het gedeelde groepsdocument.",
            "Lees de feedback op je eigen voorstel."
          ],
          correct: 0,
          ok: "Juist. Taak 3 gebeurt na het overleg en heeft geen datum.",
          no: "Nog niet. Kijk welke taak alleen een volgorde heeft, geen datum."
        },
        {
          type: "single",
          q: "Welk agendadetail blijft open?",
          options: [
            "Datum, tijd en plaats van de definitieve presentatie.",
            "Het lokaal van het feedbackoverleg.",
            "De datum van het feedbackoverleg."
          ],
          correct: 0,
          ok: "Juist. Die gegevens staan niet in de lesnotities.",
          no: "Nog niet. Het feedbackoverleg is volledig bevestigd; de presentatie niet."
        },
        {
          type: "selfcheck",
          text: "Ik bewaar de map op dezelfde plaats; in Ch2 open ik een kopie van dezelfde bestanden."
        }
      ]
    }
  };
})();
