# Ch3 — Basis Git

In Ch2 opende je `miniVaultOefening` in VS Code of Zed. Je zocht een passage en maakte een voorbereiding met een archiefkopie. Nu wil je precies kunnen vergelijken wat er in een bestand verandert.

In dit hoofdstuk leg je vast welke toestand je wilt bewaren. Je maakt een **checkpoint**, bekijkt wat er sindsdien veranderde en herstelt één bestand zonder je andere werk te verliezen. Dat gebeurt volledig lokaal. De docent toont daarna hoe je met een remote, een branch en een pull request een wijziging kunt delen en laten nakijken. Een GitHub-account is voor de kernopdracht niet nodig.

- [Week 4 · Een lokaal checkpoint](#week-4--een-lokaal-checkpoint)
- [Week 5 · Wijzigingen bekijken en herstellen](#week-5--wijzigingen-bekijken-en-herstellen)
- [Tijdsindeling voor de live lessen](#tijdens-de-live-lessen)

Na dit hoofdstuk kun je een checkpoint maken, uitleggen wat de werkmap, de staging en een commit van elkaar onderscheiden, een diff lezen en een gerichte wijziging herstellen. Je gebruikt daarvoor `git status`, `git add`, `git commit`, `git log`, `git diff` en `git restore`.

## Wat heb je hieraan?

Je hebt een notitie aangepast, maar je weet niet meer wat je precies veranderde. Een medestudent vraagt je vorige versie terug, of je hebt per ongeluk een alinea overschreven die je nodig had. Je probeert het uit je hoofd te reconstrueren, maar je weet niet meer welke versie de juiste was. Zonder geschiedenis begin je van nul.

In dit hoofdstuk leer je een checkpoint maken: een moment waarop je werk vastligt en waar je altijd naar terug kunt. Je leert een diff lezen, zodat je ziet wat er sindsdien veranderde, en je herstelt één fout zonder je andere werk te verliezen. Zo wordt je werk een reeks veilige tussenstanden in plaats van één map waarin je maar moet hopen dat niets stuk is.

## Week 4 — Een lokaal checkpoint

### 1. Controleer je beginsituatie

Open de hoofdmap `miniVaultOefening` in VS Code of Zed, zoals in [Ch2](../Ch2/leerpad.md). In VS Code kies je **Terminal → New Terminal**. In Zed open je het opdrachtpalet met **Ctrl+Shift+P** of **Cmd+Shift+P** en kies je `workspace: new terminal`. De geïntegreerde terminal is het venster waarin je opdrachten typt. Gebruik op Windows PowerShell. Op macOS of Linux volstaat de standaardshell, bijvoorbeeld Zsh of Bash. Typ alleen de regels in de codeblokken en druk na elke regel op Enter. De Git-opdrachten werken in beide routes. [VS Code · Terminal](https://code.visualstudio.com/docs/terminal/getting-started) · [Zed · Terminal](https://zed.dev/docs/terminal#opening-terminals)

Controleer de huidige map en Git-versie. De paduitvoer moet eindigen op `Vault Ch2` gevolgd door `miniVaultOefening`. Staat de terminal elders, open een nieuwe terminal bij de juiste projectmap.

**Windows PowerShell**

```powershell
Get-Location
git --version
```

**macOS en Linux**

```bash
pwd
git --version
```

Als `git` niet wordt herkend, installeer Git voor je platform of gebruik de door de opleiding voorziene installatie. Heropen daarna de editor zodat de terminal het commando kan vinden. [Git · Downloads](https://git-scm.com/downloads)

Je krijgt iets als `git version 2.43.0`. De versie mag afwijken. Eén commando uit dit hoofdstuk, `git restore`, bestaat pas vanaf **Git 2.23**. Is jouw versie ouder, gebruik dan de variant die bij stap 11 staat.

**Controlepunt.** `git --version` geeft een versienummer. Je werkmap is `miniVaultOefening` en je ziet daar `lesnotities.md` en `To-do.md`.

### 2. Initialiseer de repository

Een **repository** is een map waarvan Git de geschiedenis bijhoudt. Je maakt er één van je oefenvault. Voer dit uit in de hoofdmap van `miniVaultOefening`, niet in een submap.

```bash
git init
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git status
```

Git maakt een verborgen map `.git`. Daarin bewaart het de geschiedenis en de instellingen van deze repository. De fictieve auteur geldt met `--local` alleen voor deze oefenvault. Wijzig of verwijder `.git` niet, want daarin staat je checkpoint.

De uitvoer van `git status` noemt een branch, bijvoorbeeld `main` of `master`. Beide namen zijn normaal; de standaard verschilt per Git-versie en per instelling. Gebruik verder de naam die jouw terminal toont. Alle bestanden staan onder **Untracked files**. Git ziet ze wel, maar houdt ze nog niet bij.

**Controlepunt.** `git status` zegt dat er nog geen commits zijn en toont je Markdown-bestanden als untracked. Je ziet ook de mappen `voorbereiding` en `archief`.

### 3. Houd lokale werkbestanden buiten Git

Obsidian maakt een map `.obsidian` met eigen instellingen. Tijdelijke bestanden met de extensie `.tmp` horen evenmin in je geschiedenis. Je legt die afspraak vast in een bestand met de naam `.gitignore`.

Maak in de hoofdmap van `miniVaultOefening` een tekstbestand `.gitignore` met deze inhoud:

```text
# Obsidian-instellingen en tijdelijke bestanden
.obsidian/
*.tmp
```

Elke regel is een patroon. Een `#` begint een opmerking. Een schuine streep op het einde duidt een map aan. De ster `*` staat voor een willekeurig stuk tekst, dus `*.tmp` dekt elk bestand dat op `.tmp` eindigt. Git past deze regels toe op bestanden die het nog niet volgt.

Toon daarna opnieuw de status.

```bash
git status
```

`.gitignore` zelf verschijnt als untracked bestand. Dat is de bedoeling: je neemt de afspraak mee in je eerste commit. Een map `.obsidian` of een bestaand `.tmp`-bestand staat niet in de lijst.

**Controlepunt.** Je ziet `.gitignore` in de lijst met untracked bestanden. Je ziet geen `.obsidian/` en geen enkel bestand op `.tmp`.

### 4. Zet bestanden klaar in de staging

Git kent drie lagen. De **werkmap** is de map zoals je ze in de editor ziet. De **staging** is de selectie die je voor de volgende commit klaarzet. Een **commit** is een vastgelegde toestand met een korte boodschap.

| Laag | Wat het is | Waarmee beheer je ze? |
| --- | --- | --- |
| Werkmap | De bestanden op schijf, met al je wijzigingen | Je editor of de terminal |
| Staging | Wat in de volgende commit meegaat | `git add` |
| Commit | Een bewaarde toestand in de geschiedenis | `git commit` |

Zet nu alles klaar wat Git mag volgen. De punt staat voor de huidige map.

```bash
git add .
git status
```

De bestanden staan nu onder **Changes to be committed**. Git toont ook de bestanden in `voorbereiding` en `archief`. Wil je liever één bestand klaarzetten, noem het dan bij naam, bijvoorbeeld `git add samenvatting.md`.

**Controlepunt.** Je ziet je Markdown-bestanden, `.gitignore` en de twee submappen onder «Changes to be committed». Er staat geen `.obsidian/` en geen `.tmp`-bestand tussen.

### 5. Leg je eerste commit vast

Een commit krijgt een korte boodschap. Schrijf wat de toestand bevat, niet wat je van plan bent. Houd de boodschap kort en in de tegenwoordige tijd.

```bash
git commit -m 'Eerste checkpoint van de oefenvault'
git status
```

Git toont hoeveel bestanden en regels er in de commit zitten. Daarna meldt `git status` dat er niets meer te committen is: **working tree clean**. De staging is leeg en de werkmap komt overeen met de laatste commit.

**Controlepunt.** De commit is gelukt en `git status` zegt «nothing to commit, working tree clean». Je kunt nu altijd naar deze toestand terug.

### 6. Bekijk de geschiedenis

```bash
git log --oneline
git log
```

De korte vorm toont per commit een verkorte code en de boodschap. De volledige vorm toont ook de auteur, de datum en de volledige code. Die code is de **hash**: een unieke naam voor de commit. `HEAD` wijst naar de commit waarop je nu staat.

**Controlepunt.** Je ziet je eigen commit met de boodschap die je typte. Je kunt de hash en de branchnaam aanwijzen. Vergelijk je uitvoer met het [voorbeeld van de verwachte uitvoer](referentie/verwachteUitvoer.md); hashes en datums verschillen altijd.

**Hervatpunt voor volgende week.** Sluit de terminal gerust. Je repository blijft in `miniVaultOefening` staan. Volgende week begin je met stap 7.

## Week 5 — Wijzigingen bekijken en herstellen

### 7. Hervat en bekijk de beginsituatie

Open de hoofdmap van `miniVaultOefening` in je editor en open een nieuwe geïntegreerde terminal zoals in stap 1. Controleer de werkmap met `Get-Location` in PowerShell of met `pwd` op macOS en Linux.

```bash
git status
git log --oneline
```

Je werkmap hoort schoon te zijn en je ziet je eerste commit. Is de werkmap niet schoon, lees dan eerst welke bestanden gewijzigd zijn. Herstel niets voordat je weet wat er veranderd is.

**Controlepunt.** `git status` meldt een schone werkmap en `git log --oneline` toont je checkpoint uit week 4.

### 8. Breng een gewenste wijziging aan

Open `samenvatting.md` in je editor. Voeg vóór de bronlink deze regel toe, met een lege regel tussen de nieuwe regel en de bronlink:

```markdown
- **Planning.** De derde taak heeft geen opgegeven deadline.
```

Dit is een echte verbetering: de lesnotities geven voor de derde taak geen deadline. Bewaar het bestand en bekijk de status.

```bash
git status --short
```

De korte vorm toont twee tekens per bestand. ` M` betekent: gewijzigd in de werkmap, nog niet in de staging. Je ziet nu alleen `samenvatting.md`.

**Controlepunt.** `git status --short` toont ` M samenvatting.md`. De nieuwe regel staat in het bestand en de bronlink staat er nog onder.

### 9. Breng een ongewenste wijziging aan

Open `agenda.md`. Voeg in de tabel een tweede rij toe:

```markdown
| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
```

Deze rij lijkt bruikbaar, maar de lesnotities bevestigen die datum, tijd en plaats niet. Het is dezelfde fout als in Ch1: een bestaand lokaal B204 wordt aan een verzonnen afspraak gekoppeld. Bewaar het bestand en bekijk opnieuw de status.

```bash
git status --short
```

**Controlepunt.** Je ziet nu twee regels: ` M agenda.md` en ` M samenvatting.md`. Beide wijzigingen staan alleen in de werkmap. Er is nog niets gestaged of gecommit.

### 10. Lees de diff

Een **diff** toont het verschil tussen twee toestanden. Zonder argumenten vergelijkt `git diff` je werkmap met de staging. Omdat je nog niets hebt gestaged, is dat het verschil met je laatste commit.

```bash
git diff
```

Lees de uitvoer van boven naar beneden. De eerste regels noemen de bestandsnamen. Daarna volgen blokken met een regelnummer tussen `@@`. Regels met een minteken horen bij de oude toestand, regels met een plusteken bij de nieuwe.

| Teken | Betekenis |
| --- | --- |
| `--- a/agenda.md` | De oude versie van het bestand |
| `+++ b/agenda.md` | De nieuwe versie van het bestand |
| `@@ -3,6 +3,7 @@` | Een blok vanaf regel 3; de nieuwe versie heeft één regel meer |
| `-` voor een regel | Deze regel verdwijnt of verandert |
| `+` voor een regel | Deze regel komt erbij |

In de diff zie je bij `agenda.md` één toegevoegde regel met de presentatie. Bij `samenvatting.md` zie je de toegevoegde planningsregel. Wil je alleen de omvang zien, gebruik dan `git diff --stat`.

**Controlepunt.** Je kunt in de diff de toegevoegde agendarij en de toegevoegde planningsregel apart aanwijzen. Je kunt zeggen welk bestand je wilt houden en welk je wilt herstellen. De volledige voorbeelduitvoer staat in [verwachteUitvoer.md](referentie/verwachteUitvoer.md).

### 11. Herstel alleen agenda.md

`git restore` haalt de inhoud van één bestand terug uit de staging. Omdat je niets hebt gestaged, komt die inhoud overeen met je laatste commit. Noem alleen het bestand dat je wilt herstellen.

```bash
git restore agenda.md
git status --short
```

Nu staat er alleen nog ` M samenvatting.md`. Open `agenda.md` en controleer dat de verzonnen rij weg is en het feedbackoverleg nog in de tabel staat. Open daarna `samenvatting.md` en controleer dat je planningsregel er nog is.

```bash
git diff -- agenda.md
git diff --stat
```

De eerste opdracht geeft geen uitvoer: `agenda.md` is terug op het checkpoint. De tweede toont alleen `samenvatting.md` als gewijzigd bestand.

Heb je de ongewenste wijziging al gestaged, dan haalt `git restore agenda.md` ze niet weg. Maak ze dan eerst uit de staging los en herstel daarna:

```bash
git restore --staged agenda.md
git restore agenda.md
```

Bestaat `git restore` niet in jouw versie, gebruik dan de oudere vorm. Die doet hetzelfde:

```bash
git checkout HEAD -- agenda.md
```

**Controlepunt.** Alleen `samenvatting.md` is nog gewijzigd. `git diff -- agenda.md` geeft geen uitvoer en de verzonnen presentatierij is weg. Je gewenste wijziging is bewaard gebleven.

### 12. Houd tijdelijke bestanden buiten je commit

Maak een tijdelijk bestand om te controleren of je ignore-regel werkt. Gebruik je editor of een van de onderstaande opdrachten.

**Windows PowerShell**

```powershell
New-Item -ItemType File -Path '.\oefen.tmp'
```

**macOS en Linux**

```bash
touch './oefen.tmp'
```

Bekijk daarna de status, gewoon en met de genegeerde bestanden erbij.

```bash
git status --short
git status --ignored --short
```

`oefen.tmp` staat niet in de eerste lijst. In de tweede lijst verschijnt het met `!!`, net als `.obsidian/` als die map bestaat. Git negeert het bestand dus bij `git add .` en bij elke volgende commit. Je mag `oefen.tmp` laten staan of verwijderen; het komt in geen van beide gevallen in je geschiedenis.

Let op: `.gitignore` geldt alleen voor bestanden die Git nog niet volgt. Heb je een bestand eerder gecommit, dan blijft Git het volgen tot je het uit de index haalt.

**Controlepunt.** `git status --short` toont alleen ` M samenvatting.md`. `git status --ignored --short` toont `oefen.tmp` met `!!`. Je kunt uitleggen waarom een genegeerd bestand niet in de volgende commit komt.

### 13. Controleer de staging en leg de gewenste wijziging vast

Je wilt alleen de verbetering in `samenvatting.md` bewaren. Zet dat bestand klaar en bekijk wat er in de commit zal zitten.

```bash
git add samenvatting.md
git status
git diff --staged
```

`git diff --staged` vergelijkt de staging met de laatste commit. Dat is precies de inhoud die je nu vastlegt. Controleer dat er geen agendarij en geen `.tmp`-bestand tussen staat. Een commit legt vast wat je klaarzet; een verkeerd bestand erin kost extra werk om het weer te verwijderen. Daarom bekijk je de staging vóór je commit. Bevestig daarna met een passende boodschap.

```bash
git commit -m 'Deadline van de derde taak in de samenvatting'
git log --oneline
git status
```

Je ziet nu twee commits. De werkmap is opnieuw schoon.

**Controlepunt.** `git log --oneline` toont twee commits, met je nieuwe commit bovenaan. `git status` meldt een schone werkmap. Je kunt aanwijzen welke wijziging in welke commit zit en waarom je vóór het committen de staging bekeek.

### 14. Bekijk de docentdemo over een remote, branch en pull request

Een **remote** is een gekoppelde repository op een andere locatie, bijvoorbeeld bij GitHub. `origin` is de gebruikelijke naam voor die koppeling. Je bepaalt zelf wanneer je lokale commits ernaartoe stuurt of commits ophaalt.

| Begrip | Wat het doet |
| --- | --- |
| Remote | Een gekoppelde repository op een andere locatie |
| `origin` | De standaardnaam voor die remote |
| `push` | Je lokale commits naar de remote sturen |
| `pull` | Nieuwe commits van de remote ophalen en samenvoegen |
| `clone` | Een volledige kopie van een remote lokaal aanmaken |

De docent gebruikt een aparte oefenkopie en een vooraf klaargezette GitHub-repository met uitsluitend fictieve gegevens. Kijk mee of lees het [voorbeeld in de naslag](referentie/naslagGit.md#branches-merge-en-pull-requests). Je hoeft zelf geen account of remote in te stellen.

```bash
git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'
git remote -v
git push -u origin main
```

De docent vervangt `<oefenaccount>` door het eigen oefenaccount en gebruikt de werkelijke naam van de hoofdbranch als die afwijkt van `main`. Zo staan de lokale oefencommits ook op GitHub.

Een **branch** is een aparte lijn van commits. Een **pull request** (PR) is op GitHub een voorstel om de wijzigingen uit een branch in een andere branch op te nemen. In de PR zie je de diff en kun je bespreken wat er verandert.

1. De docent opent op GitHub de branchkiezer bij `main` en maakt de branch `verduidelijkVersieafspraak`. Op die branch past de docent in `samenvatting.md` één zin aan over waarvoor het gedeelde document dient. Controleer in de branchkiezer dat `main` de nieuwe zin nog niet bevat.
2. De docent opent via **Compare & pull request** een PR met **base** `main` en **compare** `verduidelijkVersieafspraak`. In **Files changed** wijst de klas het gewijzigde bestand en de gewijzigde regel aan. Pas na die controle kan de docent de PR samenvoegen, ofwel *mergen*.
3. Na de merge haalt de docent de wijziging op in de lokale hoofdbranch en maakt een tweede lokale kopie naast de oefenvault:

```bash
git pull --ff-only
git clone 'https://github.com/<oefenaccount>/miniVaultOefening.git' ../miniVaultOefeningKopie
```

`git pull --ff-only` kan op de lokale hoofdbranch voortbouwen wanneer daar sinds de push geen extra commits bijkwamen. Na het klonen vergelijkt de docent `git log --oneline` in beide lokale kopieën. Beide tonen de bijgewerkte hoofdbranch.

Gebruik voor een remote alleen oefengegevens. Een publieke repository is voor iedereen leesbaar, ook de geschiedenis. In [Ch6 · GitHub](../Ch6/githubLeerpad.md) ga je zelf verder met branches en pull requests. [GitHub · Branches beheren](https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository) · [GitHub · Een pull request maken](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)

**Controlepunt.** Wijs aan op welke branch de wijziging staat, welke branch de PR wil bijwerken en waar je de diff ziet. Je kunt uitleggen wat `push`, `pull` en `clone` elk doen. Je eigen checkpoint en herstel zijn al klaar zonder dat je iets naar GitHub stuurde.

### 15. Laat je resultaat zien

Toon je eindtoestand en verklaar wat je deed.

```bash
git log --oneline
git status
git diff
```

Herhaal daarna zelfstandig deze drie controles en bewaar de uitkomsten bij je procesbewijs:

1. Wijs de twee commits aan en zeg welke wijziging in de tweede commit zit.
2. Toon dat `agenda.md` terug op het checkpoint staat en dat `samenvatting.md` je verbetering bevat.
3. Toon dat `oefen.tmp` genegeerd wordt en niet in de geschiedenis zit.

**Eindcontrole.** Je hebt een lokaal checkpoint, een verklaarde diff en een gericht herstel. Je kunt uitleggen wat de werkmap, de staging en een commit van elkaar onderscheiden. Bewaar `miniVaultOefening` met de map `.git`. In [Ch4](../Ch4/leerpad.md) volg je hoe een AI-systeem een taak uitvoert en welke onderdelen daarbij een rol spelen.

## Als een opdracht anders loopt

| Situatie | Wat controleer je? |
| --- | --- |
| `git` wordt niet herkend. | Installeer Git voor je platform en open een nieuwe terminal. Controleer daarna opnieuw met `git --version`. |
| Git vraagt om een naam of e-mailadres. | Stel `user.name` en `user.email` lokaal in zoals in stap 2. |
| Je branch heet `master` in plaats van `main`. | Gebruik de naam die `git status` toont. Bij `push` vervang je `main` door jouw branchnaam. |
| `git restore` bestaat niet. | Je Git is ouder dan 2.23. Gebruik `git checkout HEAD -- agenda.md`, of werk bij naar een recentere versie. |
| `git init` meldt «Reinitialized existing Git repository». | De map had al een repository. Controleer met `git log --oneline` en `git status` of je verder kunt. Maak geen tweede repository in een submap. |
| De diff toont een wijziging in elk bestand zonder zichtbare tekstwijziging. | Mogelijk verschillen de regeleinden tussen systemen. Wijzig niets blind; vraag eerst na welke instelling je platform gebruikt. |
| Je hebt per ongeluk beide bestanden hersteld. | Breng de gewenste wijziging in `samenvatting.md` opnieuw aan. Het checkpoint is niet gewijzigd. |
| Je hebt de ongewenste wijziging al gestaged. | Voer eerst `git restore --staged agenda.md` uit en daarna `git restore agenda.md`. |
| `.gitignore` lijkt niet te werken. | Controleer of het bestand al gevolgd was. Een gevolgd bestand blijft gevolgd tot je het met `git rm --cached` uit de index haalt. |
| Je hebt al een tweede commit gemaakt. | Vergelijk `git log --oneline` met de verwachte uitvoer. Ontbreekt alleen de gewenste wijziging, breng ze opnieuw aan en commit opnieuw. |

Meer over de begrippen en commando’s vind je in de [Git-naslag](referentie/naslagGit.md) en in de officiële [Git-documentatie](https://git-scm.com/doc).

## Tijdens de live lessen

Volg dezelfde stappen als in het leerpad. Laat na elk controlepunt een student de status, de diff of het herstelde bestand aanwijzen. De [Marp-slides](cursus/slides.md) ondersteunen de demo.

| Verstreken tijd | Week 4 | Week 5 |
| --- | --- | --- |
| 0–40 min | Hervatten en stap 1 · Git controleren | Hervatten en stap 7 · Status en geschiedenis |
| 40–90 min | Stap 2 · Repository initialiseren | Stap 8–9 · Twee wijzigingen aanbrengen |
| 90–120 min | Stap 3 · `.gitignore` toevoegen | Stap 10 · Diff lezen |
| 120–135 min | Pauze | Pauze |
| 135–180 min | Stap 4–5 · Staging en eerste commit | Stap 11–12 · Herstellen en ignore controleren |
| 180–215 min | Stap 6 · Geschiedenis lezen | Stap 13 · Staging controleren en committen |
| 215–235 min | Werkmap, staging en commit toelichten | Stap 14 · Remote, branch en PR demonstreren |
| 235–240 min | Hervatpunt controleren | Stap 15 · Lokale eindcontrole |
