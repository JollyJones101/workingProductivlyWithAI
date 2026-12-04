---
marp: true
lang: nl
size: 16:9
paginate: true
theme: default
style: |
  section {
    background: #101f2a;
    color: #e7f0f3;
    font-family: system-ui, sans-serif;
    font-size: 34px;
    justify-content: center;
    padding: 68px 90px;
  }
  h1, h2 { color: #92edcd; line-height: 1.12; }
  h1 { font-size: 68px; }
  h2 { font-size: 55px; margin-bottom: 0.6em; }
  strong, a { color: #92edcd; }
  blockquote { color: #e7f0f3; border-left: 5px solid #92edcd; padding-left: 24px; }
  code { background: #233948; color: #e7f0f3; }
  pre { background: #233948 !important; color: #e7f0f3; padding: 20px; }
  pre code { background: transparent; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Basis Git

**Week 4 en 5 · Een checkpoint, een diff en een gericht herstel**

Welke toestand van je vault wil je later kunnen terugvinden?

<!-- Open met de vraag. Laat studenten een moment noemen waarop ze een vorige versie van een bestand misten. Hou de antwoorden bij voor de eindcontrole. -->

---

## Twee weken, één werkwijze

| Week | Wat je doet |
| --- | --- |
| 4 | De vault onder lokaal versiebeheer zetten en een eerste commit maken |
| 5 | Een diff lezen, één bestand herstellen en een remote bekijken |

**Je werkt in `miniVaultOefening` uit Ch2.**

<!-- Git is lokaal. De remote op GitHub is een demonstratie door de docent. De kernopdracht lukt zonder account. -->

---

## Drie lagen

| Laag | Wat er staat | Commando |
| --- | --- | --- |
| Werkmap | De bestanden op schijf | Je editor |
| Staging | Wat in de volgende commit meegaat | `git add` |
| Geschiedenis | De vaste commits | `git commit` |

**Een commit bevat alleen wat in de staging staat.**

<!-- Laat studenten de drie lagen aanwijzen voordat ze iets uitvoeren. Gebruik een concreet bestand uit de vault als voorbeeld. -->

---

## Controleer je gereedschap

Open de geïntegreerde terminal bij de hoofdmap van de oefenvault. Controleer het pad met `Get-Location` in PowerShell of met `pwd` op macOS en Linux.

```text
git --version
```

`git restore` bestaat vanaf **Git 2.23**.

<!-- Laat iedereen het pad en de versie tonen. Stel de oefenauteur pas in zodra de repo bestaat. -->

---

## Initialiseer de vault

```text
git init
git config --local user.name 'Noor Voorbeeld'
git config --local user.email 'noor@example.invalid'
git status
```

Git maakt een verborgen map `.git`. Daarin staat de geschiedenis.

**De branch heet `main` of `master`. Gebruik de naam die je ziet.**

<!-- Voer dit uit in de hoofdmap van miniVaultOefening, niet in een submap. Wijs de map .git aan in de bestandsbeheerder en zeg dat je die niet bewerkt. -->

---

## Wat volgt Git nog niet?

```text
Untracked files:
	To-do.md
	agenda.md
	archief/
	lesnotities.md
	...
```

**Untracked betekent: Git ziet het bestand, maar houdt het nog niet bij.**

<!-- Laat studenten de bestanden uit Ch2 herkennen. Vraag wat er zou gebeuren als je nu commit zonder eerst iets klaar te zetten. -->

---

## Houd ruis buiten je repo

```text
# Obsidian-instellingen en tijdelijke bestanden
.obsidian/
*.tmp
```

Een schuine streep duidt een map aan. `*` staat voor elk stuk tekst.

**`.gitignore` geldt alleen voor bestanden die Git nog niet volgt.**

<!-- Maak het bestand in de hoofdmap. Laat daarna zien dat .gitignore zelf nog untracked is en dat .obsidian en .tmp-bestanden niet in de lijst staan. -->

---

## Zet klaar in de staging

```text
git add .
git status
```

De bestanden staan nu onder **Changes to be committed**.

**Eén bestand klaarzetten kan ook: `git add samenvatting.md`.**

<!-- Laat de overgang zien van Untracked files naar Changes to be committed. Vraag welke bestanden niet in de lijst mogen staan. -->

---

## Leg het checkpoint vast

```text
git commit -m 'Eerste checkpoint van de oefenvault'
git status
```

Daarna meldt Git: **nothing to commit, working tree clean**.

**De werkmap komt overeen met de laatste commit.**

<!-- Laat de commit-boodschap kort en beschrijvend zijn. Wijs op het aantal bestanden en regels in de uitvoer. -->

---

## Lees de geschiedenis

```text
git log --oneline
```

```text
66f542d (HEAD -> main) Eerste checkpoint van de oefenvault
```

De code is de **hash**. `HEAD` wijst naar je huidige commit.

**Hashes en datums verschillen altijd.**

<!-- Vergelijk met Ch3/referentie/verwachteUitvoer.md. Laat studenten hun eigen hash en branchnaam aanwijzen. -->

---

# Een wijziging bekijken en herstellen

**Week 5 · Diff, restore en remote**

Hoe houd je het ene werk en verwijder je alleen het andere?

<!-- Start opnieuw in miniVaultOefening. Controleer eerst dat de werkmap schoon is. -->

---

## Hervat waar je stopte

```text
git status
git log --oneline
```

Je werkmap hoort schoon te zijn. Je ziet je checkpoint uit week 4.

**Is de werkmap niet schoon, lees eerst wat er veranderd is.**

<!-- Laat studenten hun status tonen voordat ze verdergaan. Herstel niets voordat de wijziging begrepen is. -->

---

## Twee wijzigingen, twee bedoelingen

| Bestand | Wijziging | Bedoeling |
| --- | --- | --- |
| `samenvatting.md` | Planningsregel toevoegen | Houden |
| `agenda.md` | Presentatierij toevoegen | Herstellen |

De presentatiedatum staat niet in de lesnotities.

**Dezelfde fout als in Ch1: B204 hoort bij het overleg.**

<!-- Laat studenten de bronzin over B204 opzoeken. De presentatierij is verzonnen en hoort niet in de agenda. -->

---

## Lees de diff

```diff
--- a/agenda.md
+++ b/agenda.md
@@ -3,6 +3,7 @@
 | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |
```

**`git diff` vergelijkt de werkmap met de staging.**

<!-- Laat de volledige diff zien en wijs beide bestanden aan. Zonder staging is de vergelijking die met de laatste commit. -->

---

## Diff-tekens

| Teken | Betekenis |
| --- | --- |
| `---` en `+++` | Oude en nieuwe versie |
| `@@ -3,6 +3,7 @@` | Blok vanaf regel 3; één regel meer |
| `-` | Regel verdwijnt of verandert |
| `+` | Regel komt erbij |
| geen teken | Context |

**Lees eerst de bestandsnaam, dan het blok.**

<!-- Laat studenten de toegevoegde regel in agenda.md en in samenvatting.md apart aanwijzen. -->

---

## Herstel alleen wat je niet wilt

```text
git restore agenda.md
git status --short
```

Daarna staat er alleen nog ` M samenvatting.md`.

**Open beide bestanden en controleer de inhoud.**

<!-- Laat zien dat de verzonnen rij weg is en het feedbackoverleg blijft. Open daarna samenvatting.md en wijs de bewaarde regel aan. -->

---

## Restore heeft een grens

`git restore` neemt de inhoud over uit de **staging**.

| Situatie | Commando |
| --- | --- |
| Alleen in de werkmap | `git restore agenda.md` |
| Al gestaged | `git restore --staged agenda.md`, dan opnieuw |
| Git ouder dan 2.23 | `git checkout HEAD -- agenda.md` |

<!-- Laat de volgorde zien. Een gestagede wijziging verdwijnt niet met één restore. -->

---

## Bewijs dat het andere werk bleef

```text
git diff -- agenda.md
git diff --stat
```

De eerste opdracht geeft **geen uitvoer**. De tweede toont alleen `samenvatting.md`.

**Geen diff betekent: terug op het checkpoint.**

<!-- Dit is het bewijs dat het herstel gericht was. Laat studenten beide opdrachten zelf uitvoeren. -->

---

## Ignore in de praktijk

Maak `oefen.tmp` en bekijk de status.

```text
git status --short
git status --ignored --short
```

`oefen.tmp` verschijnt alleen in de tweede lijst, met `!!`.

**Een genegeerd bestand komt niet in de volgende commit.**

<!-- Maak het bestand met de editor of met New-Item/touch. Wijs op het verschil tussen een gewijzigd en een genegeerd bestand. -->

---

## Controleer vóór je commit

```text
git add samenvatting.md
git diff --staged
git commit -m 'Deadline van de derde taak in de samenvatting'
```

`git diff --staged` toont precies wat er in de commit gaat.

**Geen agendarij, geen `.tmp`-bestand.**

<!-- Laat de staging controleren voordat iemand commit. Daarna twee commits tonen met git log --oneline. -->

---

## Koppel je werk aan een remote

| Begrip | Wat het doet |
| --- | --- |
| Remote | Een gekoppelde repository op een andere locatie |
| `origin` | De gebruikelijke naam voor die remote |
| `push` | Lokale commits versturen |
| `pull` | Nieuwe commits ophalen |
| `clone` | Een volledige kopie lokaal maken |

**Je lokale repository blijft je werkplek.**

<!-- De docent demonstreert dit met een oefenaccount en fictieve gegevens. Een student heeft hier geen account voor nodig. -->

---

## Zet de oefencommits op GitHub

```text
git remote add origin 'https://github.com/<oefenaccount>/miniVaultOefening.git'
git push -u origin main
```

**Alleen oefengegevens. Nooit een token in een bestand of commit.**

<!-- De docent gebruikt een aparte oefenkopie. Toon de remote met git remote -v. Studenten houden hun eigen checkpoint lokaal. -->

---

## Bekijk een branch en een pull request

| Plaats | Wat je ziet |
| --- | --- |
| `main` | De afgesproken toestand |
| `verduidelijkVersieafspraak` | Eén verduidelijking in `samenvatting.md` |
| Pull request | Voorstel om die wijziging in `main` op te nemen |

**Wijs de wijziging aan in Files changed.**

<!-- Open op GitHub de branchkiezer en laat base en compare aanwijzen. Open een voorbereide PR of gebruik de uitgewerkte diff in Ch3/referentie/naslagGit.md als GitHub niet beschikbaar is. Studenten hoeven geen account. In Ch6/githubLeerpad.md voeren ze dit zelf uit. -->

---

## Haal de samengevoegde wijziging op

```text
git pull --ff-only
git clone 'https://github.com/<oefenaccount>/miniVaultOefening.git' ../miniVaultOefeningKopie
```

**Toon de bijgewerkte hoofdbranch in beide lokale kopieën.**

<!-- Gebruik de lokale hoofdbranch van de docent nadat de PR is gemerged. Vergelijk git log --oneline in de clone met de lokale oefenrepo. -->

---

## Wat je lokaal al kunt bewijzen

- Twee commits met een verklaarde inhoud.
- Een schone werkmap op het einde.
- `agenda.md` terug op het checkpoint.
- `samenvatting.md` met de bewaarde verbetering.
- `oefen.tmp` genegeerd en niet in de geschiedenis.

**Werkmap, staging en commit kun je in eigen woorden uitleggen.**

<!-- Laat studenten in duo's elkaars status en log controleren. Een medestudent moet aan de uitvoer kunnen zien dat het herstel gericht was. -->

---

## Volgende week

Je kunt nu een toestand **vastleggen, vergelijken en herstellen**.

In Ch4 volg je hoe een AI-systeem een taak uitvoert en welke onderdelen daarbij een rol spelen.

**Welk onderdeel zou jouw checkpoint later kunnen wijzigen?**

<!-- Sluit af met de beginvraag. Verwijs naar Ch4/leerpad.md en naar de naslag in Ch3/referentie/. -->
