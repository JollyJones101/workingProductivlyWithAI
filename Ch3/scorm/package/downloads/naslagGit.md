# Naslag · Git en GitHub

Deze naslag hoort bij [het leerpad van Ch3](../leerpad.md). Gebruik hem tijdens of na de oefening. De commando’s zijn gelijk in PowerShell, macOS en Linux.

## Git en GitHub

| Begrip | Betekenis |
| --- | --- |
| Git | Een programma dat lokaal de geschiedenis van een map bijhoudt |
| Repository | Een map die Git volgt, met een verborgen map `.git` |
| GitHub | Een website die Git-repositories kan bewaren en delen |
| Remote | Een gekoppelde kopie van je repository op een server |
| `origin` | De gebruikelijke naam voor de remote die je als eerste koppelt |

Git werkt volledig zonder internet. GitHub is één mogelijke plaats voor een remote. Je kunt ook een andere dienst of een eigen server gebruiken.

## De drie lagen

```text
werkmap  --git add-->  staging  --git commit-->  geschiedenis
   ^                                                |
   +---------------- git restore --------------------+
```

| Laag | Wat er staat | Hoe je ze bekijkt |
| --- | --- | --- |
| Werkmap | De bestanden zoals ze nu op schijf staan | Je editor, `git status`, `git diff` |
| Staging | De selectie voor de volgende commit | `git status`, `git diff --staged` |
| Geschiedenis | De vaste commits | `git log` |

Een commit bevat de toestand van de staging op het moment van committen. Wat alleen in de werkmap staat, gaat niet mee.

## Veelgebruikte commando’s

| Commando | Wat het doet |
| --- | --- |
| `git init` | Maakt van de huidige map een repository |
| `git status` | Toont gewijzigde, gestagede en genegeerde bestanden |
| `git status --short` | Toont dezelfde informatie in twee tekens per bestand |
| `git add <bestand>` | Zet één bestand klaar in de staging |
| `git add .` | Zet alles klaar wat niet genegeerd is |
| `git commit -m 'boodschap'` | Legt de staging vast als commit |
| `git log --oneline` | Toont de commits, kort |
| `git diff` | Vergelijkt de werkmap met de staging |
| `git diff --staged` | Vergelijkt de staging met de laatste commit |
| `git diff --stat` | Toont per bestand hoeveel regels veranderen |
| `git restore <bestand>` | Haalt een bestand terug uit de staging |
| `git restore --staged <bestand>` | Haalt een bestand uit de staging, werkmap blijft |
| `git remote add origin <url>` | Koppelt een remote |
| `git remote -v` | Toont de gekoppelde remotes |
| `git push -u origin main` | Stuurt je commits naar de remote |
| `git pull` | Haalt nieuwe commits op en voegt ze samen |
| `git clone <url> <map>` | Maakt een lokale kopie van een remote |

## Status lezen

`git status --short` gebruikt twee posities:

| Voorbeeld | Betekenis |
| --- | --- |
| `?? bestand.md` | Nieuw bestand, nog niet gevolgd |
| ` M bestand.md` | Gewijzigd in de werkmap, niet gestaged |
| `M  bestand.md` | Gewijzigd en gestaged |
| `MM bestand.md` | Gestaged, daarna opnieuw gewijzigd |
| `A  bestand.md` | Nieuw bestand, klaargezet voor de commit |
| `!! bestand.tmp` | Genegeerd bestand, alleen met `--ignored` |

## Een diff lezen

```diff
--- a/agenda.md
+++ b/agenda.md
@@ -3,6 +3,7 @@
 | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
```

- `---` en `+++` noemen de oude en de nieuwe versie.
- `@@ -3,6 +3,7 @@` betekent: het blok begint bij regel 3, de oude versie telt 6 regels, de nieuwe 7.
- Een regel met `-` verdwijnt of verandert.
- Een regel met `+` komt erbij.
- Een regel zonder teken is context en helpt je de plaats terugvinden.

## Herstellen

`git restore <bestand>` neemt de inhoud over uit de staging. Is er niets gestaged, dan is dat de inhoud van de laatste commit.

| Situatie | Commando |
| --- | --- |
| Wijziging staat alleen in de werkmap | `git restore agenda.md` |
| Wijziging is al gestaged | `git restore --staged agenda.md` en daarna `git restore agenda.md` |
| Git ouder dan 2.23 | `git checkout HEAD -- agenda.md` |

`git restore` bestaat sinds **Git 2.23**. Controleer je versie met `git --version`. Gebruik je een oudere versie, werk dan bij of gebruik de oudere vorm.

## Negeren met `.gitignore`

```text
# Obsidian-instellingen en tijdelijke bestanden
.obsidian/
*.tmp
```

| Regel | Betekenis |
| --- | --- |
| `# ...` | Opmerking |
| `.obsidian/` | De map `.obsidian` en alles erin |
| `*.tmp` | Elk bestand dat op `.tmp` eindigt |
| `!belangrijk.tmp` | Een uitzondering op een eerdere regel |

`.gitignore` geldt alleen voor bestanden die Git nog niet volgt. Een bestand dat al in de geschiedenis zit, blijft gevolgd. Haal het in dat geval uit de index met `git rm --cached <bestand>` en commit daarna de verwijdering.

## Remotes

```bash
git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'
git remote -v
git push -u origin main
git pull --ff-only
git clone 'https://github.com/<oefenaccount>/miniVaultOefening.git' ../miniVaultOefeningKopie
```

- `push` stuurt je lokale commits naar de remote.
- `pull --ff-only` haalt nieuwe commits op en werkt je branch alleen bij als Git er rechtstreeks op kan voortbouwen.
- `clone` maakt een nieuwe map met de volledige geschiedenis.

Gebruik voor oefenremotes uitsluitend fictieve gegevens. Een publieke repository is voor iedereen leesbaar, inclusief de geschiedenis. Bewaar nooit wachtwoorden of tokens in een bestand in de vault.

## Branches, merge en pull requests

Gebruik dit voorbeeld als je de docentdemo zonder GitHub wilt volgen:

1. De hoofdbranch `main` bevat het afgesproken checkpoint.
2. Op de branch `verduidelijkVersieafspraak` staat één extra commit in `samenvatting.md`.
3. De pull request heeft `main` als **base** en `verduidelijkVersieafspraak` als **compare**. Onder **Files changed** lees je bijvoorbeeld deze diff:

```diff
- Werk in één gedeeld groepsdocument.
+ Gebruik het gedeelde groepsdocument om de voorstellen te lezen en te vergelijken.
```

Wijs de oude en de nieuwe regel aan. Zolang de PR openstaat, staat de nieuwe regel in de wijzigingsbranch. Een merge neemt de wijziging over in de hoofdbranch. In [Ch6 · GitHub](../../Ch6/githubLeerpad.md) voer je de stappen zelf uit.

| Begrip | Betekenis |
| --- | --- |
| Branch | Een aftakking van de geschiedenis waarin je apart werkt |
| Merge | Wijzigingen uit de ene branch opnemen in een andere |
| Mergeconflict | Twee wijzigingen aan dezelfde regels die je zelf moet oplossen |
| Issue | Een taak of melding die je in een project bijhoudt |
| Pull request | Een voorstel om wijzigingen uit een branch over te nemen, met review |

Een branch maken en wisselen kan met `git switch -c <naam>` en `git switch <naam>`. Ook hier geldt: `git switch` bestaat sinds Git 2.23. Bij een conflict toont Git welke bestanden je moet bekijken; je kiest de juiste inhoud, zet het bestand klaar met `git add` en rondt de merge af met `git commit`.

## Versies en platformen

- Controleer je versie met `git --version`. Commando’s uit dit hoofdstuk zijn getest met Git 2.4x.
- De standaardbranchnaam kan `main` of `master` zijn. Gebruik de naam die `git status` toont.
- De Git-commando’s zijn gelijk op Windows, macOS en Linux. Alleen het aanmaken van een leeg bestand verschilt: `New-Item` in PowerShell, `touch` in macOS en Linux.
- Wijzigt een diff elk bestand zonder zichtbare tekstwijziging, dan verschillen mogelijk de regeleinden. Wijzig geen instellingen zonder te weten wat je platform verwacht.
