/* Inhoud voor Ch3 — Basis Git.
 * De motor staat in engine.js; dit bestand bevat alleen de cursusinhoud.
 */
(function () {
  "use strict";

  var cb = window.SCORM_UI.copyBlock;
  var fig = window.SCORM_UI.fig;

  var GITIGNORE =
    "# Obsidian-instellingen en tijdelijke bestanden\n" +
    ".obsidian/\n" +
    "*.tmp";

  var COMMIT_EEN = "Eerste checkpoint van de oefenvault";
  var COMMIT_TWEE = "Deadline van de derde taak in de samenvatting";

  var PLANNINGSREGEL =
    "- **Planning.** De derde taak heeft geen opgegeven deadline.";

  var AGENDARIJ =
    "| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |";

  var COMMANDO_EERST =
    "git init\n" +
    "git config --local user.name 'Noor Voorbeeld'\n" +
    "git config --local user.email 'noor@example.invalid'\n" +
    "git status";

  var COMMANDO_STAGING =
    "git add .\n" +
    "git status";

  var COMMANDO_COMMIT =
    "git commit -m '" + COMMIT_EEN + "'\n" +
    "git status";

  var COMMANDO_LOG =
    "git log --oneline\n" +
    "git log";

  var COMMANDO_HERVAT =
    "git status\n" +
    "git log --oneline";

  var COMMANDO_RESTORE =
    "git restore agenda.md\n" +
    "git status --short";

  var COMMANDO_RESTORE_BEWIJS =
    "git diff -- agenda.md\n" +
    "git diff --stat";

  var COMMANDO_RESTORE_STAGED =
    "git restore --staged agenda.md\n" +
    "git restore agenda.md";

  var COMMANDO_RESTORE_OUD =
    "git checkout HEAD -- agenda.md";

  var COMMANDO_IGNORE =
    "git status --short\n" +
    "git status --ignored --short";

  var COMMANDO_TWEEDE_COMMIT =
    "git add samenvatting.md\n" +
    "git status\n" +
    "git diff --staged\n" +
    "git commit -m '" + COMMIT_TWEE + "'\n" +
    "git log --oneline\n" +
    "git status";

  var COMMANDO_REMOTE =
    "git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'\n" +
    "git remote -v\n" +
    "git push -u origin main";

  var COMMANDO_PULL_CLONE =
    "git pull --ff-only\n" +
    "git clone 'https://github.com/<oefenaccount>/miniVaultOefening.git' ../miniVaultOefeningKopie";

  var COMMANDO_EINDE =
    "git log --oneline\n" +
    "git status\n" +
    "git diff";

  var SVG_DRIE_LAGEN = `
<svg viewBox="0 0 760 230" role="img" aria-labelledby="dlTitle dlDesc">
  <title id="dlTitle">De drie lagen van Git</title>
  <desc id="dlDesc">De werkmap gaat met git add naar de staging. De staging gaat met git commit naar de geschiedenis. git restore haalt een bestand terug.</desc>
  <defs><marker id="dlArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="70" width="200" height="80" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="120" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Werkmap</text>
  <text x="120" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">bestanden op schijf</text>
  <rect x="280" y="70" width="200" height="80" rx="12" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Staging</text>
  <text x="380" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">selectie voor de commit</text>
  <rect x="540" y="70" width="200" height="80" rx="12" fill="#ffffff" stroke="#d3dee3"/>
  <text x="640" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5a54">Geschiedenis</text>
  <text x="640" y="122" text-anchor="middle" font-size="12" fill="#4a5c66">vaste commits</text>
  <line x1="220" y1="100" x2="278" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#dlArrow)"/>
  <text x="249" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git add</text>
  <line x1="480" y1="100" x2="538" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#dlArrow)"/>
  <text x="509" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git commit</text>
  <path d="M640,150 L640,190 L120,190 L120,152" stroke="#0f766e" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#dlArrow)"/>
  <text x="380" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git restore</text>
</svg>`;

  var SVG_DIFF = `
<svg viewBox="0 0 760 250" role="img" aria-labelledby="dfTitle dfDesc">
  <title id="dfTitle">Een diff van boven naar beneden lezen</title>
  <desc id="dfDesc">Eerst de bestandsnaam, dan het blok met regelnummers, dan regels met min voor de oude versie en plus voor de nieuwe versie.</desc>
  <rect x="20" y="20" width="720" height="210" rx="12" fill="#fbfefd" stroke="#0f766e" stroke-width="2"/>
  <text x="40" y="48" font-size="13" font-weight="700" fill="#4a5c66">--- a/agenda.md</text>
  <text x="40" y="70" font-size="13" font-weight="700" fill="#4a5c66">+++ b/agenda.md</text>
  <text x="40" y="92" font-size="13" font-weight="700" fill="#0f766e">@@ -3,6 +3,7 @@</text>
  <text x="40" y="118" font-size="13" fill="#14232b"> | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |</text>
  <text x="40" y="144" font-size="13" font-weight="700" fill="#146c43">+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |</text>
  <text x="40" y="176" font-size="12" fill="#4a5c66">Oude versie: 6 regels · Nieuwe versie: 7 regels</text>
  <rect x="40" y="192" width="680" height="26" rx="6" fill="#e3f4f1"/>
  <text x="52" y="210" font-size="12" fill="#0b5a54">Een regel met + komt erbij; een regel met − verdwijnt of verandert; zonder teken is context.</text>
</svg>`;

  var SVG_HERSTEL = `
<svg viewBox="0 0 760 240" role="img" aria-labelledby="hsTitle hsDesc">
  <title id="hsTitle">Gericht herstel van één bestand</title>
  <desc id="hsDesc">Twee gewijzigde bestanden. agenda.md wordt hersteld naar het checkpoint. samenvatting.md blijft bewaard en gaat daarna in de staging.</desc>
  <defs><marker id="hsArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="30" width="220" height="60" rx="10" fill="#fbe9e9" stroke="#a11b1b"/>
  <text x="130" y="55" text-anchor="middle" font-size="14" font-weight="700" fill="#a11b1b">agenda.md</text>
  <text x="130" y="76" text-anchor="middle" font-size="12" fill="#a11b1b">ongewenste rij</text>
  <rect x="20" y="140" width="220" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="130" y="165" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">samenvatting.md</text>
  <text x="130" y="186" text-anchor="middle" font-size="12" fill="#0b5a54">gewenste regel</text>
  <line x1="240" y1="60" x2="330" y2="60" stroke="#a11b1b" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="285" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#a11b1b">git restore</text>
  <rect x="340" y="30" width="180" height="60" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="430" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Terug op checkpoint</text>
  <text x="430" y="76" text-anchor="middle" font-size="12" fill="#4a5c66">geen diff meer</text>
  <line x1="240" y1="170" x2="330" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="285" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git add</text>
  <rect x="340" y="140" width="180" height="60" rx="10" fill="#e3f4f1" stroke="#0f766e"/>
  <text x="430" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">Staging</text>
  <text x="430" y="186" text-anchor="middle" font-size="12" fill="#4a5c66">klaar voor commit</text>
  <line x1="520" y1="170" x2="610" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#hsArrow)"/>
  <text x="565" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">git commit</text>
  <rect x="620" y="140" width="120" height="60" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="680" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">Tweede</text>
  <text x="680" y="186" text-anchor="middle" font-size="13" font-weight="700" fill="#14232b">commit</text>
</svg>`;

  var SVG_REMOTE = `
<svg viewBox="0 0 760 260" role="img" aria-labelledby="rmTitle rmDesc">
  <title id="rmTitle">Remote, branch en pull request</title>
  <desc id="rmDesc">De lokale repository stuurt met push naar de remote. Op de branch verduidelijkVersieafspraak staat één wijziging. Een pull request stelt voor die wijziging in main op te nemen.</desc>
  <defs><marker id="rmArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f766e"/></marker></defs>
  <rect x="20" y="90" width="180" height="70" rx="10" fill="#ffffff" stroke="#d3dee3"/>
  <text x="110" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#14232b">Lokale repo</text>
  <text x="110" y="140" text-anchor="middle" font-size="12" fill="#4a5c66">miniVaultOefening</text>
  <line x1="200" y1="125" x2="270" y2="125" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <text x="235" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">push</text>
  <rect x="280" y="80" width="200" height="90" rx="10" fill="#e3f4f1" stroke="#0f766e" stroke-width="2"/>
  <text x="380" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="#0b5a54">Remote · origin</text>
  <text x="380" y="130" text-anchor="middle" font-size="12" fill="#4a5c66">GitHub-oefenrepo</text>
  <text x="380" y="150" text-anchor="middle" font-size="12" fill="#4a5c66">alleen fictieve gegevens</text>
  <line x1="480" y1="110" x2="550" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <line x1="480" y1="140" x2="550" y2="180" stroke="#0f766e" stroke-width="2" marker-end="url(#rmArrow)"/>
  <rect x="560" y="40" width="180" height="60" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="650" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="#0b5a54">main</text>
  <text x="650" y="85" text-anchor="middle" font-size="12" fill="#4a5c66">base van de PR</text>
  <rect x="560" y="150" width="180" height="60" rx="10" fill="#ffffff" stroke="#0f766e"/>
  <text x="650" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#0b5a54">verduidelijkVersieafspraak</text>
  <text x="650" y="195" text-anchor="middle" font-size="12" fill="#4a5c66">compare van de PR</text>
  <text x="380" y="235" text-anchor="middle" font-size="13" fill="#4a5c66">De pull request toont de diff in Files changed; een merge neemt de wijziging op in main.</text>
</svg>`;

  window.COURSE = {
    id: "ch3",
    kicker: "Hoofdstuk 3 · Elektronica-ICT",
    title: "Basis Git",
    mission: "Leg de oefenvault vast als Git-checkpoint en herstel één ongewenste wijziging zonder de rest te raken.",
    objectives: [
      "Maak een eerste commit.",
      "Lees een diff.",
      "Herstel alleen het juiste bestand."
    ],
    intro: {
      eyebrow: "Hoofdstuk 3 · Elektronica-ICT · eerste jaar",
      title: "Basis Git",
      lead:
        "In Ch2 opende je <code>miniVaultOefening</code> in VS Code of Zed. Je zocht een passage en maakte een voorbereiding met een archiefkopie. Nu wil je precies kunnen vergelijken wat er in een bestand verandert.",
      body:
        "<p>In dit hoofdstuk leg je vast welke toestand je wilt bewaren. Je maakt een <strong>checkpoint</strong>, bekijkt wat er sindsdien veranderde en herstelt één bestand zonder je andere werk te verliezen. Dat gebeurt volledig lokaal. De docent toont daarna hoe je met een remote, een branch en een pull request een wijziging kunt delen en laten nakijken. Een GitHub-account is voor de kernopdracht niet nodig.</p>" +
        '<div class="block note"><h3>Wat heb je hieraan?</h3>' +
        "<p>Je hebt een notitie aangepast, maar je weet niet meer wat je precies veranderde. Een medestudent vraagt je vorige versie terug, of je hebt per ongeluk een alinea overschreven die je nodig had. Je probeert het uit je hoofd te reconstrueren, maar je weet niet meer welke versie de juiste was. Zonder geschiedenis begin je van nul.</p>" +
        "<p>In dit hoofdstuk leer je een checkpoint maken: een moment waarop je werk vastligt en waar je altijd naar terug kunt. Je leert een diff lezen, zodat je ziet wat er sindsdien veranderde, en je herstelt één fout zonder je andere werk te verliezen. Zo wordt je werk een reeks veilige tussenstanden in plaats van één map waarin je maar moet hopen dat niets stuk is.</p>" +
        "</div>" +
        '<div class="block learn"><h3>Zo werkt dit pakket</h3><ul>' +
        "<li>Je doorloopt <strong>vijftien stappen</strong> in twee weken. Elke stap heeft een controlepunt.</li>" +
        "<li><strong>Volgende</strong> wordt actief zodra je het controlepunt van de stap hebt afgerond.</li>" +
        "<li>Je kunt eerdere stappen altijd opnieuw openen. Je voortgang wordt bewaard, ook als je tussentijds stopt.</li>" +
        "<li>Je verdient <strong>XP en badges</strong> per afgeronde stap. Je hebt <strong>geen GitHub-account nodig</strong> voor de kernopdracht.</li>" +
        "</ul></div>" +
        fig(SVG_DRIE_LAGEN, "De werkmap, de staging en de geschiedenis. Met git add en git commit ga je vooruit; met git restore haal je een bestand terug.") +
        "<h2>Je oefenvault</h2>" +
        "<p>Je werkt verder in <code>miniVaultOefening</code> uit Ch2. Heb je die map niet meer, download dan de oefenvault hieronder. Ze bevat de vijf bestanden uit Ch1 en de twee bestanden uit Ch2.</p>" +
        '<p><a class="btn-download" href="downloads/miniVaultOefening.zip" download>⬇ Download miniVaultOefening.zip</a></p>' +
        '<p class="field-help">Pak de zip uit naar een werkmap waarin je mag schrijven. De map heet daarna <code>miniVaultOefening</code>.</p>' +
        '<div class="block note"><h3>Wat blijft waar?</h3>' +
        "<p>Wat je in dit pakket typt, blijft op je eigen toestel. Naar het LMS gaan alleen je voortgang, je behaalde controlepunten en je voltooiing. Er is geen score.</p></div>" +
        '<details class="solution"><summary>Tijdsindeling voor de live lessen</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Verstreken tijd</th><th>Week 4</th><th>Week 5</th></tr>" +
        "<tr><td>0–40 min</td><td>Hervatten en stap 1 · Git controleren</td><td>Hervatten en stap 7 · Status en geschiedenis</td></tr>" +
        "<tr><td>40–90 min</td><td>Stap 2 · Repository initialiseren</td><td>Stap 8–9 · Twee wijzigingen aanbrengen</td></tr>" +
        "<tr><td>90–120 min</td><td>Stap 3 · .gitignore toevoegen</td><td>Stap 10 · Diff lezen</td></tr>" +
        "<tr><td>120–135 min</td><td>Pauze</td><td>Pauze</td></tr>" +
        "<tr><td>135–180 min</td><td>Stap 4–5 · Staging en eerste commit</td><td>Stap 11–12 · Herstellen en ignore controleren</td></tr>" +
        "<tr><td>180–215 min</td><td>Stap 6 · Geschiedenis lezen</td><td>Stap 13 · Staging controleren en committen</td></tr>" +
        "<tr><td>215–235 min</td><td>Werkmap, staging en commit toelichten</td><td>Stap 14 · Remote, branch en PR demonstreren</td></tr>" +
        "<tr><td>235–240 min</td><td>Hervatpunt controleren</td><td>Stap 15 · Lokale eindcontrole</td></tr>" +
        "</table></div></details>"
    },
    steps: [
      {
        title: "Controleer je beginsituatie",
        learn:
          "De <strong>geïntegreerde terminal</strong> is het venster in je editor waarin je opdrachten typt. Op Windows gebruik je PowerShell; op macOS of Linux volstaat de standaardshell, bijvoorbeeld Zsh of Bash. De Git-opdrachten werken in beide routes.",
        do:
          "<ol>" +
          "<li>Open de hoofdmap <code>miniVaultOefening</code> in VS Code of Zed, zoals in Ch2. In VS Code kies je <strong>Terminal → New Terminal</strong>. In Zed open je het opdrachtpalet met <strong>Ctrl+Shift+P</strong> of <strong>Cmd+Shift+P</strong> en kies je <code>workspace: new terminal</code>.</li>" +
          "<li>Controleer de huidige map en de Git-versie. De paduitvoer moet eindigen op <code>Vault Ch2</code> gevolgd door <code>miniVaultOefening</code>. Staat de terminal elders, open dan een nieuwe terminal bij de juiste projectmap.</li>" +
          "</ol>" +
          "<p>Typ alleen de regels in de codeblokken en druk na elke regel op Enter.</p>" +
          "<p><strong>Windows PowerShell</strong></p>" +
          cb("Get-Location\ngit --version") +
          "<p><strong>macOS en Linux</strong></p>" +
          cb("pwd\ngit --version") +
          '<div class="block warn"><h3>Gaat er iets mis?</h3><p>Als <code>git</code> niet wordt herkend, installeer Git voor je platform of gebruik de door de opleiding voorziene installatie. Heropen daarna de editor zodat de terminal het commando kan vinden. <a href="https://git-scm.com/downloads" target="_blank" rel="noopener">Git · Downloads</a></p></div>' +
          "<p>Je krijgt iets als <code>git version 2.43.0</code>. De versie mag afwijken. Eén commando uit dit hoofdstuk, <code>git restore</code>, bestaat pas vanaf <strong>Git 2.23</strong>. Is jouw versie ouder, gebruik dan de variant die bij stap 11 staat.</p>" +
          '<p class="field-help">Officiële naslag: <a href="https://code.visualstudio.com/docs/terminal/getting-started" target="_blank" rel="noopener">VS Code · Terminal</a> · <a href="https://zed.dev/docs/terminal#opening-terminals" target="_blank" rel="noopener">Zed · Terminal</a>.</p>',
        success:
          "Je werkmap is <code>miniVaultOefening</code>, <code>git --version</code> geeft een versienummer en je ziet daar <code>lesnotities.md</code> en <code>To-do.md</code>.",
        xp: 10,
        badge: { id: "ch3-beginsituatie", label: "Beginsituatie gecontroleerd", icon: "🧭" },
        items: [
          {
            type: "single",
            q: "Welke map moet je in de terminal als werkmap zien?",
            options: ["miniVaultOefening", "Vault Ch2", "De bovenliggende map"],
            correct: 0,
            ok: "Juist. De terminal start in de hoofdmap van de oefenvault.",
            no: "Nog niet. Het pad moet eindigen op Vault Ch2 gevolgd door miniVaultOefening."
          },
          { type: "selfcheck", text: "Ik heb de geïntegreerde terminal geopend in de hoofdmap miniVaultOefening." },
          {
            type: "single",
            q: "Vanaf welke Git-versie bestaat git restore?",
            options: ["2.23", "1.8", "3.0"],
            correct: 0,
            ok: "Juist. Is je versie ouder, gebruik dan git checkout HEAD -- agenda.md.",
            no: "Nog niet. git restore bestaat vanaf Git 2.23."
          },
          { type: "selfcheck", text: "git --version geeft een versienummer en ik zie lesnotities.md en To-do.md in de map." }
        ]
      },
      {
        title: "Initialiseer de repository",
        learn:
          "Een <strong>repository</strong> is een map waarvan Git de geschiedenis bijhoudt. Je maakt er één van je oefenvault. Voer dit uit in de hoofdmap van <code>miniVaultOefening</code>, niet in een submap.",
        do:
          cb(COMMANDO_EERST) +
          "<p>Git maakt een verborgen map <code>.git</code>. Daarin bewaart het de geschiedenis en de instellingen van deze repository. De fictieve auteur geldt met <code>--local</code> alleen voor deze oefenvault.</p>" +
          '<div class="block warn"><h3>Let op</h3><p>Wijzig of verwijder <code>.git</code> niet, want daarin staat je checkpoint. Maak ook geen tweede repository in een submap.</p></div>' +
          "<p>De uitvoer van <code>git status</code> noemt een branch, bijvoorbeeld <code>main</code> of <code>master</code>. Beide namen zijn normaal; de standaard verschilt per Git-versie en per instelling. Gebruik verder de naam die jouw terminal toont. Alle bestanden staan onder <strong>Untracked files</strong>. Git ziet ze wel, maar houdt ze nog niet bij.</p>",
        success:
          "<code>git status</code> zegt dat er nog geen commits zijn en toont je Markdown-bestanden als untracked. Je ziet ook de mappen <code>voorbereiding</code> en <code>archief</code>.",
        xp: 10,
        badge: { id: "ch3-repo", label: "Repository gestart", icon: "🗂️" },
        items: [
          {
            type: "single",
            q: "Wat maakt git init van je map?",
            options: ["Een repository waarvan Git de geschiedenis bijhoudt", "Een kopie op GitHub", "Een nieuwe map zonder bestanden"],
            correct: 0,
            ok: "Juist. Git begint de geschiedenis van deze map bij te houden.",
            no: "Nog niet. git init maakt van de huidige map een repository."
          },
          {
            type: "single",
            q: "Waar bewaart Git de geschiedenis en de instellingen van deze repository?",
            options: [".git", "README.md", "staging.md"],
            correct: 0,
            ok: "Juist. In de verborgen map .git.",
            no: "Nog niet. Git gebruikt een verborgen map in de hoofdmap."
          },
          { type: "selfcheck", text: "Ik heb git init en de lokale user.name en user.email uitgevoerd in de hoofdmap." },
          {
            type: "single",
            q: "Je branch heet master in plaats van main. Wat doe je?",
            options: ["Ik gebruik de naam die git status toont.", "Ik hernoem de map.", "Ik verwijder .git en begin opnieuw."],
            correct: 0,
            ok: "Juist. Beide namen zijn normaal; gebruik wat je terminal toont.",
            no: "Nog niet. De branchnaam verschilt per Git-versie en instelling."
          }
        ]
      },
      {
        title: "Houd lokale werkbestanden buiten Git",
        learn:
          "Obsidian maakt een map <code>.obsidian</code> met eigen instellingen. Tijdelijke bestanden met de extensie <code>.tmp</code> horen evenmin in je geschiedenis. Je legt die afspraak vast in een bestand met de naam <code>.gitignore</code>.",
        do:
          "<p>Maak in de hoofdmap van <code>miniVaultOefening</code> een tekstbestand <code>.gitignore</code> met deze inhoud:</p>" +
          cb(GITIGNORE) +
          "<p>Elke regel is een patroon. Een <code>#</code> begint een opmerking. Een schuine streep op het einde duidt een map aan. De ster <code>*</code> staat voor een willekeurig stuk tekst, dus <code>*.tmp</code> dekt elk bestand dat op <code>.tmp</code> eindigt. Git past deze regels toe op bestanden die het nog niet volgt.</p>" +
          "<p>Toon daarna opnieuw de status.</p>" +
          cb("git status") +
          "<p><code>.gitignore</code> zelf verschijnt als untracked bestand. Dat is de bedoeling: je neemt de afspraak mee in je eerste commit. Een map <code>.obsidian</code> of een bestaand <code>.tmp</code>-bestand staat niet in de lijst.</p>",
        success:
          "Je ziet <code>.gitignore</code> in de lijst met untracked bestanden. Je ziet geen <code>.obsidian/</code> en geen enkel bestand op <code>.tmp</code>.",
        xp: 10,
        badge: { id: "ch3-ignore", label: "Ignore-afspraak", icon: "🚫" },
        items: [
          {
            type: "single",
            q: "Welke regel negeert elk bestand dat op .tmp eindigt?",
            options: ["*.tmp", ".obsidian/", "# *.tmp"],
            correct: 0,
            ok: "Juist. De ster staat voor een willekeurig stuk tekst.",
            no: "Nog niet. Een # begint een opmerking; je zoekt het patroon met een ster."
          },
          {
            type: "single",
            q: "Wat betekent een schuine streep op het einde, zoals .obsidian/?",
            options: ["Een map", "Een opmerking", "Een verplicht bestand"],
            correct: 0,
            ok: "Juist. De schuine streep duidt een map aan.",
            no: "Nog niet. Kijk naar de uitleg over de schuine streep."
          },
          { type: "selfcheck", text: "Ik heb .gitignore in de hoofdmap aangemaakt met de twee regels." },
          {
            type: "single",
            q: "Staat .gitignore zelf in de lijst met untracked bestanden?",
            options: ["Ja, je commit de afspraak mee.", "Nee, Git negeert het bestand zelf.", "Alleen als je het eerst commit."],
            correct: 0,
            ok: "Juist. .gitignore is zelf nog untracked tot je het commit.",
            no: "Nog niet. De afspraak hoort zelf ook in de eerste commit."
          }
        ]
      },
      {
        title: "Zet bestanden klaar in de staging",
        learn:
          "Git kent drie lagen. De <strong>werkmap</strong> is de map zoals je ze in de editor ziet. De <strong>staging</strong> is de selectie die je voor de volgende commit klaarzet. Een <strong>commit</strong> is een vastgelegde toestand met een korte boodschap.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Laag</th><th>Wat het is</th><th>Waarmee beheer je ze?</th></tr>" +
          "<tr><td>Werkmap</td><td>De bestanden op schijf, met al je wijzigingen</td><td>Je editor of de terminal</td></tr>" +
          "<tr><td>Staging</td><td>Wat in de volgende commit meegaat</td><td><code>git add</code></td></tr>" +
          "<tr><td>Commit</td><td>Een bewaarde toestand in de geschiedenis</td><td><code>git commit</code></td></tr>" +
          "</table></div>" +
          "<p>Zet nu alles klaar wat Git mag volgen. De punt staat voor de huidige map.</p>" +
          cb(COMMANDO_STAGING) +
          "<p>De bestanden staan nu onder <strong>Changes to be committed</strong>. Git toont ook de bestanden in <code>voorbereiding</code> en <code>archief</code>. Wil je liever één bestand klaarzetten, noem het dan bij naam, bijvoorbeeld <code>git add samenvatting.md</code>.</p>",
        success:
          "Je ziet je Markdown-bestanden, <code>.gitignore</code> en de twee submappen onder «Changes to be committed». Er staat geen <code>.obsidian/</code> en geen <code>.tmp</code>-bestand tussen.",
        xp: 10,
        badge: { id: "ch3-staging", label: "Staging gevuld", icon: "📥" },
        items: [
          {
            type: "single",
            q: "Waarmee zet je bestanden klaar in de staging?",
            options: ["git add", "git commit", "git log"],
            correct: 0,
            ok: "Juist. git add vult de staging.",
            no: "Nog niet. git commit legt vast wat al in de staging staat."
          },
          {
            type: "multi",
            q: "Welke bestanden horen onder Changes to be committed?",
            options: [".gitignore", "agenda.md", "voorbereiding/overlegVoorbereiding.md", "archief/overlegVoorbereidingWeek2.md", ".obsidian/app.json", "oefen.tmp"],
            correct: [0, 1, 2, 3],
            ok: "Juist. De gevolgde bestanden en mappen, zonder genegeerde bestanden.",
            no: "Nog niet. .obsidian en .tmp zijn genegeerd en horen er niet bij."
          },
          { type: "selfcheck", text: "Ik heb git add . en git status uitgevoerd en zie de bestanden onder Changes to be committed." }
        ]
      },
      {
        title: "Leg je eerste commit vast",
        learn:
          "Een commit krijgt een korte boodschap. Schrijf wat de toestand bevat, niet wat je van plan bent. Houd de boodschap kort en in de tegenwoordige tijd.",
        do:
          cb(COMMANDO_COMMIT) +
          "<p>Git toont hoeveel bestanden en regels er in de commit zitten. Daarna meldt <code>git status</code> dat er niets meer te committen is: <strong>working tree clean</strong>. De staging is leeg en de werkmap komt overeen met de laatste commit.</p>",
        success:
          "De commit is gelukt en <code>git status</code> zegt «nothing to commit, working tree clean». Je kunt nu altijd naar deze toestand terug.",
        xp: 10,
        badge: { id: "ch3-eerste-commit", label: "Eerste checkpoint", icon: "💾" },
        items: [
          {
            type: "single",
            q: "Wat legt een commit vast?",
            options: ["De toestand van de staging op dat moment", "Alle bestanden op schijf, ook genegeerde", "Alleen de bestandsnamen"],
            correct: 0,
            ok: "Juist. Een commit bevat wat in de staging staat.",
            no: "Nog niet. Wat alleen in de werkmap staat, gaat niet mee."
          },
          {
            type: "single",
            q: "Wat meldt git status na een geslaagde commit?",
            options: ["nothing to commit, working tree clean", "No commits yet", "Changes to be committed"],
            correct: 0,
            ok: "Juist. De staging is leeg en de werkmap is schoon.",
            no: "Nog niet. Na de commit is er niets meer klaar te zetten."
          },
          { type: "selfcheck", text: "Mijn eerste commit is gelukt en git status meldt een schone werkmap." }
        ]
      },
      {
        title: "Bekijk de geschiedenis",
        learn:
          "De korte vorm van <code>git log</code> toont per commit een verkorte code en de boodschap. De volledige vorm toont ook de auteur, de datum en de volledige code. Die code is de <strong>hash</strong>: een unieke naam voor de commit. <code>HEAD</code> wijst naar de commit waarop je nu staat.",
        do:
          cb(COMMANDO_LOG) +
          "<p>Vergelijk je uitvoer met het <a href=\"downloads/verwachteUitvoer.md\" download>voorbeeld van de verwachte uitvoer</a>; hashes en datums verschillen altijd.</p>" +
          '<div class="block note"><h3>Hervatpunt voor volgende week</h3><p>Sluit de terminal gerust. Je repository blijft in <code>miniVaultOefening</code> staan. Volgende week begin je met stap 7.</p></div>',
        success:
          "Je ziet je eigen commit met de boodschap die je typte. Je kunt de hash en de branchnaam aanwijzen.",
        xp: 10,
        badge: { id: "ch3-geschiedenis", label: "Geschiedenis gelezen", icon: "📜" },
        items: [
          {
            type: "single",
            q: "Wat is een hash?",
            options: ["Een unieke naam voor een commit", "De naam van je branch", "De map met instellingen"],
            correct: 0,
            ok: "Juist. Elke commit krijgt een unieke code.",
            no: "Nog niet. De hash staat voor de commit, niet voor de branch."
          },
          {
            type: "single",
            q: "Waar wijst HEAD naar?",
            options: ["De commit waarop je nu staat", "De remote", "De staging"],
            correct: 0,
            ok: "Juist. HEAD wijst naar je huidige commit.",
            no: "Nog niet. HEAD volgt de commit waarop je nu staat."
          },
          { type: "selfcheck", text: "Ik zie mijn eigen commit en kan de hash en branchnaam aanwijzen." },
          {
            type: "number",
            q: "Hoeveel commits toont git log --oneline na stap 5?",
            answer: 1,
            ok: "Juist. Je hebt één checkpoint gemaakt.",
            no: "Nog niet. Tel de regels in git log --oneline."
          }
        ]
      },
      {
        title: "Hervat en bekijk de beginsituatie",
        learn:
          "Je hervat in dezelfde map. Controleer eerst de werkmap en de geschiedenis voordat je iets wijzigt of herstelt.",
        do:
          "<p>Open de hoofdmap van <code>miniVaultOefening</code> in je editor en open een nieuwe geïntegreerde terminal zoals in stap 1. Controleer de werkmap met <code>Get-Location</code> in PowerShell of met <code>pwd</code> op macOS en Linux.</p>" +
          cb(COMMANDO_HERVAT) +
          '<div class="block warn"><h3>Let op</h3><p>Je werkmap hoort schoon te zijn en je ziet je eerste commit. Is de werkmap niet schoon, lees dan eerst welke bestanden gewijzigd zijn. Herstel niets voordat je weet wat er veranderd is.</p></div>',
        success:
          "<code>git status</code> meldt een schone werkmap en <code>git log --oneline</code> toont je checkpoint uit week 4.",
        xp: 10,
        badge: { id: "ch3-hervat", label: "Hervat", icon: "🔄" },
        items: [
          {
            type: "single",
            q: "Je werkmap is niet schoon bij het hervatten. Wat doe je eerst?",
            options: ["Lezen welke bestanden gewijzigd zijn", "Meteen alles herstellen", "Een nieuwe repository maken"],
            correct: 0,
            ok: "Juist. Eerst begrijpen wat er veranderd is.",
            no: "Nog niet. Herstel niets voordat je weet wat er veranderd is."
          },
          { type: "selfcheck", text: "git status meldt een schone werkmap en git log --oneline toont mijn checkpoint." },
          {
            type: "number",
            q: "Hoeveel commits zie je bij het hervatten?",
            answer: 1,
            ok: "Juist. Je checkpoint uit week 4 staat er nog.",
            no: "Nog niet. Tel de regels in git log --oneline."
          }
        ]
      },
      {
        title: "Breng een gewenste wijziging aan",
        learn:
          "Je brengt een echte verbetering aan in <code>samenvatting.md</code>. De lesnotities geven voor de derde taak geen deadline.",
        do:
          "<p>Open <code>samenvatting.md</code> in je editor. Voeg vóór de bronlink deze regel toe, met een lege regel tussen de nieuwe regel en de bronlink:</p>" +
          cb(PLANNINGSREGEL) +
          "<p>Bewaar het bestand en bekijk de status.</p>" +
          cb("git status --short") +
          "<p>De korte vorm toont twee tekens per bestand. <code> M</code> betekent: gewijzigd in de werkmap, nog niet in de staging. Je ziet nu alleen <code>samenvatting.md</code>.</p>",
        success:
          "<code>git status --short</code> toont <code> M samenvatting.md</code>. De nieuwe regel staat in het bestand en de bronlink staat er nog onder.",
        xp: 10,
        badge: { id: "ch3-gewenst", label: "Gewenste wijziging", icon: "✏️" },
        items: [
          {
            type: "single",
            q: "Wat betekent ' M samenvatting.md'?",
            options: ["Gewijzigd in de werkmap, nog niet gestaged", "Gestaged en gecommit", "Genegeerd"],
            correct: 0,
            ok: "Juist. De spatie voor de M betekent: nog niet in de staging.",
            no: "Nog niet. Kijk naar de positie van de letters in de korte status."
          },
          { type: "selfcheck", text: "Ik heb de planningsregel met een lege regel voor de bronlink toegevoegd." },
          {
            type: "single",
            q: "Waar komt de nieuwe regel in samenvatting.md?",
            options: ["Vóór de bronlink, met een lege regel ertussen", "Helemaal bovenaan", "Na de bronlink"],
            correct: 0,
            ok: "Juist. Zo blijft de bronlink onderaan staan.",
            no: "Nog niet. De opdracht zegt: vóór de bronlink, met een lege regel ertussen."
          }
        ]
      },
      {
        title: "Breng een ongewenste wijziging aan",
        learn:
          "Deze rij lijkt bruikbaar, maar de lesnotities bevestigen die datum, tijd en plaats niet. Het is dezelfde fout als in Ch1: een bestaand lokaal B204 wordt aan een verzonnen afspraak gekoppeld.",
        do:
          "<p>Open <code>agenda.md</code>. Voeg in de tabel een tweede rij toe:</p>" +
          cb(AGENDARIJ) +
          "<p>Bewaar het bestand en bekijk opnieuw de status.</p>" +
          cb("git status --short"),
        success:
          "Je ziet nu twee regels: <code> M agenda.md</code> en <code> M samenvatting.md</code>. Beide wijzigingen staan alleen in de werkmap. Er is nog niets gestaged of gecommit.",
        xp: 10,
        badge: { id: "ch3-ongewenst", label: "Ongewenste wijziging", icon: "⚠️" },
        items: [
          {
            type: "single",
            q: "Waarom is de presentatierij een ongewenste wijziging?",
            options: ["De lesnotities bevestigen die datum, tijd en plaats niet.", "De rij staat in de verkeerde taal.", "De tabel heeft te veel kolommen."],
            correct: 0,
            ok: "Juist. B204 hoort bij het overleg, niet bij een verzonnen presentatie.",
            no: "Nog niet. Vergelijk de rij met wat de lesnotities over de presentatie zeggen."
          },
          { type: "selfcheck", text: "Ik heb de presentatierij toegevoegd en zie nu twee gewijzigde bestanden." },
          {
            type: "multi",
            q: "Welke twee bestanden zijn nu gewijzigd?",
            options: ["agenda.md", "samenvatting.md", "lesnotities.md", "To-do.md"],
            correct: [0, 1],
            ok: "Juist. Alleen agenda.md en samenvatting.md zijn gewijzigd.",
            no: "Nog niet. Kijk naar de twee regels in git status --short."
          }
        ]
      },
      {
        title: "Lees de diff",
        learn:
          "Een <strong>diff</strong> toont het verschil tussen twee toestanden. Zonder argumenten vergelijkt <code>git diff</code> je werkmap met de staging. Omdat je nog niets hebt gestaged, is dat het verschil met je laatste commit.",
        do:
          cb("git diff") +
          "<p>Lees de uitvoer van boven naar beneden. De eerste regels noemen de bestandsnamen. Daarna volgen blokken met een regelnummer tussen <code>@@</code>. Regels met een minteken horen bij de oude toestand, regels met een plusteken bij de nieuwe.</p>" +
          '<div class="table-wrap"><table>' +
          "<tr><th>Teken</th><th>Betekenis</th></tr>" +
          "<tr><td><code>--- a/agenda.md</code></td><td>De oude versie van het bestand</td></tr>" +
          "<tr><td><code>+++ b/agenda.md</code></td><td>De nieuwe versie van het bestand</td></tr>" +
          "<tr><td><code>@@ -3,6 +3,7 @@</code></td><td>Een blok vanaf regel 3; de nieuwe versie heeft één regel meer</td></tr>" +
          "<tr><td><code>-</code> voor een regel</td><td>Deze regel verdwijnt of verandert</td></tr>" +
          "<tr><td><code>+</code> voor een regel</td><td>Deze regel komt erbij</td></tr>" +
          "</table></div>" +
          fig(SVG_DIFF, "Lees eerst de bestandsnaam, dan het blok met regelnummers, dan de regels met min en plus.") +
          "<p>In de diff zie je bij <code>agenda.md</code> één toegevoegde regel met de presentatie. Bij <code>samenvatting.md</code> zie je de toegevoegde planningsregel. Wil je alleen de omvang zien, gebruik dan <code>git diff --stat</code>.</p>" +
          "<p>De volledige voorbeelduitvoer staat in <a href=\"downloads/verwachteUitvoer.md\" download>verwachteUitvoer.md</a>.</p>",
        success:
          "Je kunt in de diff de toegevoegde agendarij en de toegevoegde planningsregel apart aanwijzen. Je kunt zeggen welk bestand je wilt houden en welk je wilt herstellen.",
        xp: 10,
        badge: { id: "ch3-diff", label: "Diff gelezen", icon: "🔍" },
        items: [
          {
            type: "single",
            q: "Wat vergelijkt git diff zonder argumenten?",
            options: ["De werkmap met de staging", "De staging met de laatste commit", "Twee commits"],
            correct: 0,
            ok: "Juist. Zonder staging is dat het verschil met je laatste commit.",
            no: "Nog niet. git diff kijkt naar de werkmap tegenover de staging."
          },
          {
            type: "single",
            q: "Wat betekent een regel die met + begint?",
            options: ["De regel komt erbij", "De regel verdwijnt", "De regel is context"],
            correct: 0,
            ok: "Juist. Een plus duidt een toegevoegde regel aan.",
            no: "Nog niet. Een min duidt een verdwenen of gewijzigde regel aan."
          },
          {
            type: "single",
            q: "Wat betekent @@ -3,6 +3,7 @@?",
            options: ["Het blok begint bij regel 3; de nieuwe versie heeft één regel meer", "Het bestand heeft 3 en 6 regels", "Er zijn 3 commits en 6 bestanden"],
            correct: 0,
            ok: "Juist. De oude versie telt 6 regels, de nieuwe 7.",
            no: "Nog niet. Het eerste getal is het startregelnummer, daarna volgt het aantal regels."
          },
          { type: "selfcheck", text: "Ik kan de toegevoegde agendarij en de planningsregel apart aanwijzen." }
        ]
      },
      {
        title: "Herstel alleen agenda.md",
        learn:
          "<code>git restore</code> haalt de inhoud van één bestand terug uit de staging. Omdat je niets hebt gestaged, komt die inhoud overeen met je laatste commit. Noem alleen het bestand dat je wilt herstellen.",
        do:
          cb(COMMANDO_RESTORE) +
          "<p>Nu staat er alleen nog <code> M samenvatting.md</code>. Open <code>agenda.md</code> en controleer dat de verzonnen rij weg is en het feedbackoverleg nog in de tabel staat. Open daarna <code>samenvatting.md</code> en controleer dat je planningsregel er nog is.</p>" +
          cb(COMMANDO_RESTORE_BEWIJS) +
          "<p>De eerste opdracht geeft geen uitvoer: <code>agenda.md</code> is terug op het checkpoint. De tweede toont alleen <code>samenvatting.md</code> als gewijzigd bestand.</p>" +
          '<div class="block warn"><h3>Al gestaged?</h3><p>Heb je de ongewenste wijziging al gestaged, dan haalt <code>git restore agenda.md</code> ze niet weg. Maak ze dan eerst uit de staging los en herstel daarna:</p>' +
          cb(COMMANDO_RESTORE_STAGED) +
          "<p>Bestaat <code>git restore</code> niet in jouw versie, gebruik dan de oudere vorm. Die doet hetzelfde:</p>" +
          cb(COMMANDO_RESTORE_OUD) +
          "</div>" +
          fig(SVG_HERSTEL, "Alleen agenda.md gaat terug naar het checkpoint. De gewenste wijziging in samenvatting.md blijft bewaard en gaat daarna in de staging."),
        success:
          "Alleen <code>samenvatting.md</code> is nog gewijzigd. <code>git diff -- agenda.md</code> geeft geen uitvoer en de verzonnen presentatierij is weg. Je gewenste wijziging is bewaard gebleven.",
        xp: 10,
        badge: { id: "ch3-herstel", label: "Gericht herstel", icon: "↩️" },
        items: [
          {
            type: "single",
            q: "Waar haalt git restore agenda.md de inhoud vandaan?",
            options: ["Uit de staging; zonder staging uit de laatste commit", "Uit de remote", "Uit een back-upmap"],
            correct: 0,
            ok: "Juist. Zonder staging is dat je laatste commit.",
            no: "Nog niet. git restore neemt de inhoud over uit de staging."
          },
          {
            type: "single",
            q: "Je hebt de wijziging al gestaged. Wat doe je eerst?",
            options: ["git restore --staged agenda.md, daarna git restore agenda.md", "Alleen git restore agenda.md", "git commit"],
            correct: 0,
            ok: "Juist. Eerst uit de staging halen, daarna herstellen.",
            no: "Nog niet. Een gestagede wijziging verdwijnt niet met één restore."
          },
          {
            type: "single",
            q: "Welke oudere vorm doet hetzelfde als git restore agenda.md?",
            options: ["git checkout HEAD -- agenda.md", "git init agenda.md", "git log agenda.md"],
            correct: 0,
            ok: "Juist. Dat is de variant voor Git ouder dan 2.23.",
            no: "Nog niet. Zoek de variant met HEAD en het bestand."
          },
          { type: "selfcheck", text: "Alleen samenvatting.md is nog gewijzigd en git diff -- agenda.md geeft geen uitvoer." }
        ]
      },
      {
        title: "Houd tijdelijke bestanden buiten je commit",
        learn:
          "Je controleert of je ignore-regel werkt. Een genegeerd bestand komt niet in de volgende commit.",
        do:
          "<p>Maak een tijdelijk bestand om te controleren of je ignore-regel werkt. Gebruik je editor of een van de onderstaande opdrachten.</p>" +
          "<p><strong>Windows PowerShell</strong></p>" +
          cb("New-Item -ItemType File -Path '.\\oefen.tmp'") +
          "<p><strong>macOS en Linux</strong></p>" +
          cb("touch './oefen.tmp'") +
          "<p>Bekijk daarna de status, gewoon en met de genegeerde bestanden erbij.</p>" +
          cb(COMMANDO_IGNORE) +
          "<p><code>oefen.tmp</code> staat niet in de eerste lijst. In de tweede lijst verschijnt het met <code>!!</code>, net als <code>.obsidian/</code> als die map bestaat. Git negeert het bestand dus bij <code>git add .</code> en bij elke volgende commit. Je mag <code>oefen.tmp</code> laten staan of verwijderen; het komt in geen van beide gevallen in je geschiedenis.</p>" +
          '<div class="block warn"><h3>Let op</h3><p><code>.gitignore</code> geldt alleen voor bestanden die Git nog niet volgt. Heb je een bestand eerder gecommit, dan blijft Git het volgen tot je het uit de index haalt.</p></div>',
        success:
          "<code>git status --short</code> toont alleen <code> M samenvatting.md</code>. <code>git status --ignored --short</code> toont <code>oefen.tmp</code> met <code>!!</code>. Je kunt uitleggen waarom een genegeerd bestand niet in de volgende commit komt.",
        xp: 10,
        badge: { id: "ch3-tijdelijk", label: "Tijdelijk bestand genegeerd", icon: "🧹" },
        items: [
          {
            type: "single",
            q: "Met welk teken toont git status --ignored --short een genegeerd bestand?",
            options: ["!!", "??", " M"],
            correct: 0,
            ok: "Juist. !! betekent: genegeerd.",
            no: "Nog niet. ?? is een nieuw bestand; !! is een genegeerd bestand."
          },
          {
            type: "single",
            q: "Komt oefen.tmp in je volgende commit?",
            options: ["Nee, want het bestand is genegeerd.", "Ja, want git add . voegt alles toe.", "Alleen als je het bestand opent."],
            correct: 0,
            ok: "Juist. git add . slaat genegeerde bestanden over.",
            no: "Nog niet. Een genegeerd bestand komt niet in de staging."
          },
          { type: "selfcheck", text: "git status --short toont alleen ' M samenvatting.md' en git status --ignored --short toont oefen.tmp met !!." },
          {
            type: "single",
            q: "Geldt .gitignore voor een bestand dat je al eerder commit?",
            options: ["Nee, het blijft gevolgd tot je het uit de index haalt.", "Ja, het wordt meteen genegeerd.", "Alleen na een nieuwe git init."],
            correct: 0,
            ok: "Juist. Een gevolgd bestand blijft gevolgd tot je het met git rm --cached uit de index haalt.",
            no: "Nog niet. .gitignore geldt alleen voor bestanden die Git nog niet volgt."
          }
        ]
      },
      {
        title: "Controleer de staging en leg de gewenste wijziging vast",
        learn:
          "Je wilt alleen de verbetering in <code>samenvatting.md</code> bewaren. Zet dat bestand klaar en bekijk wat er in de commit zal zitten.",
        do:
          cb(COMMANDO_TWEEDE_COMMIT) +
          "<p><code>git diff --staged</code> vergelijkt de staging met de laatste commit. Dat is precies de inhoud die je nu vastlegt. Controleer dat er geen agendarij en geen <code>.tmp</code>-bestand tussen staat. Een commit legt vast wat je klaarzet; een verkeerd bestand erin kost extra werk om het weer te verwijderen. Daarom bekijk je de staging vóór je commit.</p>" +
          "<p>Je ziet nu twee commits. De werkmap is opnieuw schoon.</p>",
        success:
          "<code>git log --oneline</code> toont twee commits, met je nieuwe commit bovenaan. <code>git status</code> meldt een schone werkmap. Je kunt aanwijzen welke wijziging in welke commit zit en waarom je vóór het committen de staging bekeek.",
        xp: 10,
        badge: { id: "ch3-tweede-commit", label: "Tweede checkpoint", icon: "✅" },
        items: [
          {
            type: "single",
            q: "Wat vergelijkt git diff --staged?",
            options: ["De staging met de laatste commit", "De werkmap met de staging", "Twee remotes"],
            correct: 0,
            ok: "Juist. Dat is precies wat je nu vastlegt.",
            no: "Nog niet. --staged kijkt naar de staging tegenover de laatste commit."
          },
          {
            type: "multi",
            q: "Wat mag er in deze commit zitten?",
            options: ["De planningsregel in samenvatting.md", "De presentatierij in agenda.md", "oefen.tmp"],
            correct: [0],
            ok: "Juist. Alleen de gewenste verbetering in samenvatting.md.",
            no: "Nog niet. De agendarij is hersteld en oefen.tmp is genegeerd."
          },
          { type: "selfcheck", text: "Ik heb de staging bekeken voor ik commit en daarna gecommit." },
          {
            type: "number",
            q: "Hoeveel commits toont git log --oneline nu?",
            answer: 2,
            ok: "Juist. Je eerste checkpoint en je tweede commit.",
            no: "Nog niet. Tel de regels in git log --oneline."
          }
        ]
      },
      {
        title: "Bekijk de docentdemo over een remote, branch en pull request",
        learn:
          "Een <strong>remote</strong> is een gekoppelde repository op een andere locatie, bijvoorbeeld bij GitHub. <code>origin</code> is de gebruikelijke naam voor die koppeling. Je bepaalt zelf wanneer je lokale commits ernaartoe stuurt of commits ophaalt.",
        do:
          '<div class="table-wrap"><table>' +
          "<tr><th>Begrip</th><th>Wat het doet</th></tr>" +
          "<tr><td>Remote</td><td>Een gekoppelde repository op een andere locatie</td></tr>" +
          "<tr><td><code>origin</code></td><td>De standaardnaam voor die remote</td></tr>" +
          "<tr><td><code>push</code></td><td>Je lokale commits naar de remote sturen</td></tr>" +
          "<tr><td><code>pull</code></td><td>Nieuwe commits van de remote ophalen en samenvoegen</td></tr>" +
          "<tr><td><code>clone</code></td><td>Een volledige kopie van een remote lokaal aanmaken</td></tr>" +
          "</table></div>" +
          "<p>De docent gebruikt een aparte oefenkopie en een vooraf klaargezette GitHub-repository met uitsluitend fictieve gegevens. Kijk mee of lees het <a href=\"downloads/naslagGit.md\" download>voorbeeld in de naslag</a>. Je hoeft zelf geen account of remote in te stellen.</p>" +
          cb(COMMANDO_REMOTE) +
          "<p>De docent vervangt <code>&lt;oefenaccount&gt;</code> door het eigen oefenaccount en gebruikt de werkelijke naam van de hoofdbranch als die afwijkt van <code>main</code>. Zo staan de lokale oefencommits ook op GitHub.</p>" +
          "<p>Een <strong>branch</strong> is een aparte lijn van commits. Een <strong>pull request</strong> (PR) is op GitHub een voorstel om de wijzigingen uit een branch in een andere branch op te nemen. In de PR zie je de diff en kun je bespreken wat er verandert.</p>" +
          "<ol>" +
          "<li>De docent opent op GitHub de branchkiezer bij <code>main</code> en maakt de branch <code>verduidelijkVersieafspraak</code>. Op die branch past de docent in <code>samenvatting.md</code> één zin aan over waarvoor het gedeelde document dient. Controleer in de branchkiezer dat <code>main</code> de nieuwe zin nog niet bevat.</li>" +
          "<li>De docent opent via <strong>Compare &amp; pull request</strong> een PR met <strong>base</strong> <code>main</code> en <strong>compare</strong> <code>verduidelijkVersieafspraak</code>. In <strong>Files changed</strong> wijst de klas het gewijzigde bestand en de gewijzigde regel aan. Pas na die controle kan de docent de PR samenvoegen, ofwel <em>mergen</em>.</li>" +
          "<li>Na de merge haalt de docent de wijziging op in de lokale hoofdbranch en maakt een tweede lokale kopie naast de oefenvault:</li>" +
          "</ol>" +
          cb(COMMANDO_PULL_CLONE) +
          "<p><code>git pull --ff-only</code> kan op de lokale hoofdbranch voortbouwen wanneer daar sinds de push geen extra commits bijkwamen. Na het klonen vergelijkt de docent <code>git log --oneline</code> in beide lokale kopieën. Beide tonen de bijgewerkte hoofdbranch.</p>" +
          fig(SVG_REMOTE, "De lokale repo stuurt met push naar origin. De PR stelt voor de wijziging van verduidelijkVersieafspraak in main op te nemen.") +
          '<div class="block warn"><h3>Let op</h3><p>Gebruik voor een remote alleen oefengegevens. Een publieke repository is voor iedereen leesbaar, ook de geschiedenis. Bewaar nooit wachtwoorden of tokens in een bestand in de vault.</p></div>' +
          "<p>In Ch6 · GitHub ga je zelf verder met branches en pull requests. <a href=\"https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository\" target=\"_blank\" rel=\"noopener\">GitHub · Branches beheren</a> · <a href=\"https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request\" target=\"_blank\" rel=\"noopener\">GitHub · Een pull request maken</a></p>",
        success:
          "Je kunt aanwijzen op welke branch de wijziging staat, welke branch de PR wil bijwerken en waar je de diff ziet. Je kunt uitleggen wat <code>push</code>, <code>pull</code> en <code>clone</code> elk doen. Je eigen checkpoint en herstel zijn al klaar zonder dat je iets naar GitHub stuurde.",
        xp: 10,
        badge: { id: "ch3-remote", label: "Remote begrepen", icon: "🌐" },
        items: [
          {
            type: "single",
            q: "Wat doet push?",
            options: ["Je lokale commits naar de remote sturen", "Nieuwe commits van de remote ophalen", "Een volledige kopie lokaal maken"],
            correct: 0,
            ok: "Juist. push stuurt je lokale commits naar de remote.",
            no: "Nog niet. Ophalen is pull; een kopie maken is clone."
          },
          {
            type: "single",
            q: "Wat is een pull request?",
            options: ["Een voorstel om wijzigingen uit een branch in een andere branch op te nemen", "Een commando dat je commits verwijdert", "Een lokale map met instellingen"],
            correct: 0,
            ok: "Juist. In de PR zie je de diff en kun je bespreken wat er verandert.",
            no: "Nog niet. Een PR is een voorstel tot samenvoegen, met review."
          },
          {
            type: "single",
            q: "Welke branch is de base van de PR in de demo?",
            options: ["main", "verduidelijkVersieafspraak", "origin"],
            correct: 0,
            ok: "Juist. main is de base; verduidelijkVersieafspraak is de compare.",
            no: "Nog niet. De base is de branch die bijgewerkt wordt."
          },
          { type: "selfcheck", text: "Ik kan aanwijzen op welke branch de wijziging staat, welke branch de PR bijwerkt en waar ik de diff zie." },
          {
            type: "single",
            q: "Welke gegevens gebruik je voor een remote?",
            options: ["Alleen oefengegevens", "Je echte studiegegevens", "Je wachtwoord in een bestand"],
            correct: 0,
            ok: "Juist. Een publieke repository is voor iedereen leesbaar.",
            no: "Nog niet. Gebruik uitsluitend fictieve oefengegevens."
          }
        ]
      },
      {
        title: "Laat je resultaat zien",
        learn:
          "Je toont je eindtoestand en verklaart wat je deed. Herhaal daarna zelfstandig drie controles en bewaar de uitkomsten bij je procesbewijs.",
        do:
          cb(COMMANDO_EINDE) +
          "<p>Herhaal daarna zelfstandig deze drie controles en bewaar de uitkomsten bij je procesbewijs:</p>" +
          "<ol>" +
          "<li>Wijs de twee commits aan en zeg welke wijziging in de tweede commit zit.</li>" +
          "<li>Toon dat <code>agenda.md</code> terug op het checkpoint staat en dat <code>samenvatting.md</code> je verbetering bevat.</li>" +
          "<li>Toon dat <code>oefen.tmp</code> genegeerd wordt en niet in de geschiedenis zit.</li>" +
          "</ol>" +
          '<div class="block success"><h3>Eindcontrole</h3><p>Je hebt een lokaal checkpoint, een verklaarde diff en een gericht herstel. Je kunt uitleggen wat de werkmap, de staging en een commit van elkaar onderscheiden. Bewaar <code>miniVaultOefening</code> met de map <code>.git</code>. In Ch4 volg je hoe een AI-systeem een taak uitvoert en welke onderdelen daarbij een rol spelen.</p></div>',
        success:
          "Je hebt je eindtoestand getoond en de drie controles zelfstandig herhaald.",
        xp: 10,
        badge: { id: "ch3-resultaat", label: "Resultaat getoond", icon: "🎤" },
        items: [
          { type: "selfcheck", text: "Ik heb de twee commits aangewezen en gezegd welke wijziging in de tweede commit zit." },
          { type: "selfcheck", text: "Ik heb getoond dat agenda.md terug op het checkpoint staat en samenvatting.md mijn verbetering bevat." },
          { type: "selfcheck", text: "Ik heb getoond dat oefen.tmp genegeerd wordt en niet in de geschiedenis zit." },
          {
            type: "single",
            q: "Hoeveel commits horen er op het einde te staan?",
            options: ["Twee", "Eén", "Drie"],
            correct: 0,
            ok: "Juist. Je eerste checkpoint en je tweede commit.",
            no: "Nog niet. Tel de regels in git log --oneline."
          }
        ]
      }
    ],
    bonus: {
      title: "Baasuitdaging · De Git-tijdmachine",
      intro: "Herken commando's, zet de checkpointroute in volgorde en bewijs dat je staging en commit uit elkaar houdt. Versla de baas en word Gitgids.",
      xp: 25,
      badge: { id: "ch3-baas", label: "Gitgids", icon: "🌿" },
      items: [
        {
          type: "match",
          q: "Koppel elk commando aan zijn doel.",
          left: ["git status", "git add agenda.md", "git commit -m \"...\"", "git log --oneline", "git diff", "git restore agenda.md"],
          right: [
            "Leg de staging vast als checkpoint",
            "Toon het verschil in de werkmap",
            "Bekijk welke wijzigingen klaarstaan",
            "Zet één bestand terug naar de vorige versie",
            "Toon de commits in één regel",
            "Zet één bestand in de staging"
          ],
          correct: [2, 5, 0, 4, 1, 3],
          hint: "Status kijkt rond, add zet klaar, commit legt vast, log toont de geschiedenis, diff toont verschillen en restore draait terug.",
          ok: "Juist. Je kent de rol van status, add, commit, log, diff en restore.",
          no: "Nog niet. Kijk naar de kern van elk commando: kijken, klaarzetten, vastleggen, geschiedenis, verschil of terugdraaien."
        },
        {
          type: "order",
          q: "Zet de checkpointroute in de juiste volgorde.",
          items: [
            "Stage de gewenste bestanden",
            "Controleer de beginsituatie met git status",
            "Herstel alleen agenda.md",
            "Leg de commit vast",
            "Lees de diff",
            "Bekijk de geschiedenis met git log"
          ],
          correct: [1, 0, 3, 5, 4, 2],
          hint: "Eerst kijken, dan klaarzetten, vastleggen, geschiedenis bekijken, verschil lezen en pas daarna gericht herstellen.",
          ok: "Juist. Je bouwt een checkpoint op en herstelt pas na het lezen van de diff.",
          no: "Nog niet. Je kunt niet herstellen voor je weet wat er gewijzigd is. Lees eerst de diff."
        },
        {
          type: "single",
          q: "Wat is het verschil tussen de staging en een commit?",
          options: [
            "De staging is de klaargezette selectie; de commit legt die selectie vast als checkpoint.",
            "De staging is de geschiedenis; de commit is de werkmap.",
            "De staging en een commit zijn hetzelfde."
          ],
          correct: 0,
          hint: "Staging is de wachtrij. De commit is de foto die je van die wachtrij neemt.",
          ok: "Juist. Je zet bestanden klaar in de staging en legt ze daarna vast met een commit.",
          no: "Nog niet. De staging is nog niet vastgelegd; pas de commit maakt er een checkpoint van."
        }
      ]
    },
    final: {
      title: "Eindcontrole",
      body:
        '<p class="lead">Controleer je eindtoestand en verklaar wat je deed. Wijs de twee commits aan, toon het gerichte herstel en bewijs dat het tijdelijke bestand genegeerd blijft.</p>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Controle</th><th>Verwachte uitkomst</th></tr>" +
        "<tr><td>Aantal commits</td><td>Twee, met je eigen boodschappen</td></tr>" +
        "<tr><td><code>git status</code> op het einde</td><td>Schone werkmap</td></tr>" +
        "<tr><td><code>git diff</code> op het einde</td><td>Geen uitvoer</td></tr>" +
        "<tr><td><code>git diff -- agenda.md</code> na het herstel</td><td>Geen uitvoer</td></tr>" +
        "<tr><td><code>git status --ignored --short</code></td><td><code>oefen.tmp</code> met <code>!!</code></td></tr>" +
        "<tr><td>Inhoud <code>agenda.md</code></td><td>Alleen het feedbackoverleg, geen presentatierij</td></tr>" +
        "<tr><td>Inhoud <code>samenvatting.md</code></td><td>De planningsregel staat vóór de bronlink</td></tr>" +
        "</table></div>" +
        '<details class="solution"><summary>Als een opdracht anders loopt</summary>' +
        '<div class="table-wrap"><table>' +
        "<tr><th>Situatie</th><th>Wat controleer je?</th></tr>" +
        "<tr><td><code>git</code> wordt niet herkend.</td><td>Installeer Git voor je platform en open een nieuwe terminal. Controleer daarna opnieuw met <code>git --version</code>.</td></tr>" +
        "<tr><td>Git vraagt om een naam of e-mailadres.</td><td>Stel <code>user.name</code> en <code>user.email</code> lokaal in zoals in stap 2.</td></tr>" +
        "<tr><td>Je branch heet <code>master</code> in plaats van <code>main</code>.</td><td>Gebruik de naam die <code>git status</code> toont. Bij <code>push</code> vervang je <code>main</code> door jouw branchnaam.</td></tr>" +
        "<tr><td><code>git restore</code> bestaat niet.</td><td>Je Git is ouder dan 2.23. Gebruik <code>git checkout HEAD -- agenda.md</code>, of werk bij naar een recentere versie.</td></tr>" +
        "<tr><td><code>git init</code> meldt «Reinitialized existing Git repository».</td><td>De map had al een repository. Controleer met <code>git log --oneline</code> en <code>git status</code> of je verder kunt. Maak geen tweede repository in een submap.</td></tr>" +
        "<tr><td>De diff toont een wijziging in elk bestand zonder zichtbare tekstwijziging.</td><td>Mogelijk verschillen de regeleinden tussen systemen. Wijzig niets blind; vraag eerst na welke instelling je platform gebruikt.</td></tr>" +
        "<tr><td>Je hebt per ongeluk beide bestanden hersteld.</td><td>Breng de gewenste wijziging in <code>samenvatting.md</code> opnieuw aan. Het checkpoint is niet gewijzigd.</td></tr>" +
        "<tr><td>Je hebt de ongewenste wijziging al gestaged.</td><td>Voer eerst <code>git restore --staged agenda.md</code> uit en daarna <code>git restore agenda.md</code>.</td></tr>" +
        "<tr><td><code>.gitignore</code> lijkt niet te werken.</td><td>Controleer of het bestand al gevolgd was. Een gevolgd bestand blijft gevolgd tot je het met <code>git rm --cached</code> uit de index haalt.</td></tr>" +
        "<tr><td>Je hebt al een tweede commit gemaakt.</td><td>Vergelijk <code>git log --oneline</code> met de verwachte uitvoer. Ontbreekt alleen de gewenste wijziging, breng ze opnieuw aan en commit opnieuw.</td></tr>" +
        "</table></div></details>" +
        '<p class="field-help">Meer over de begrippen en commando’s vind je in de <a href="downloads/naslagGit.md" download>Git-naslag</a> en in de officiële <a href="https://git-scm.com/doc" target="_blank" rel="noopener">Git-documentatie</a>.</p>',
      xp: 50,
      badge: { id: "ch3-meester", label: "Git-basis voltooid", icon: "🏆" },
      completionHtml:
        "<p>Je hebt een lokaal checkpoint, een verklaarde diff en een gericht herstel. Je kunt uitleggen wat de werkmap, de staging en een commit van elkaar onderscheiden.</p>" +
        "<p>Bewaar <code>miniVaultOefening</code> met de map <code>.git</code>. In Ch4 volg je hoe een AI-systeem een taak uitvoert en welke onderdelen daarbij een rol spelen.</p>",
      items: [
        {
          type: "multi",
          q: "Welke uitspraken over de drie lagen zijn juist?",
          options: [
            "De werkmap bevat de bestanden op schijf.",
            "De staging bevat wat in de volgende commit meegaat.",
            "Een commit legt de staging vast.",
            "Een commit neemt automatisch alle bestanden op schijf mee."
          ],
          correct: [0, 1, 2],
          ok: "Juist. Een commit legt alleen vast wat in de staging staat.",
          no: "Nog niet. Wat alleen in de werkmap staat, gaat niet mee in een commit."
        },
        {
          type: "single",
          q: "Wat bewijst dat alleen agenda.md hersteld is?",
          options: [
            "git diff -- agenda.md geeft geen uitvoer en samenvatting.md blijft gewijzigd.",
            "git log toont één commit.",
            "oefen.tmp staat in de geschiedenis."
          ],
          correct: 0,
          ok: "Juist. Geen diff voor agenda.md en nog wel een wijziging in samenvatting.md.",
          no: "Nog niet. Vergelijk de diff van beide bestanden na het herstel."
        },
        {
          type: "single",
          q: "Waarom staat oefen.tmp niet in de geschiedenis?",
          options: ["Het bestand is genegeerd door .gitignore.", "Het bestand is te groot.", "Het bestand staat in de staging."],
          correct: 0,
          ok: "Juist. .gitignore houdt het bestand buiten de staging en de commit.",
          no: "Nog niet. Kijk naar de ignore-regels en naar git status --ignored."
        },
        {
          type: "number",
          q: "Hoeveel commits staan er op het einde in git log --oneline?",
          answer: 2,
          ok: "Juist. Twee commits met je eigen boodschappen.",
          no: "Nog niet. Tel de regels in git log --oneline."
        },
        { type: "selfcheck", text: "Ik bewaar miniVaultOefening met de map .git voor Ch4." }
      ]
    }
  };
})();
