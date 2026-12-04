# Verwachte uitvoer van de Git-oefening

Dit bestand toont hoe de uitvoer van de oefening er in grote lijnen uitziet. Hashes, datums, paden en versienummers verschillen altijd. Vergelijk de **structuur** en de **betekenis**, niet de tekens letterlijk.

De voorbeelden zijn gemaakt in een oefenvault met de vijf Ch1-bestanden, `voorbereiding/overlegVoorbereiding.md` en `archief/overlegVoorbereidingWeek2.md`. De branch heet hier `main`; bij jou kan dat `master` zijn.

## Na `git init` en `git status`

```text
Initialized empty Git repository in /pad/naar/miniVaultOefening/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	To-do.md
	agenda.md
	archief/
	lesnotities.md
	procesbewijs.md
	samenvatting.md
	voorbereiding/

nothing added to commit but untracked files present (use "git add" to track)
```

## Na het toevoegen van `.gitignore`

```text
?? .gitignore
?? To-do.md
?? agenda.md
?? archief/
?? lesnotities.md
?? procesbewijs.md
?? samenvatting.md
?? voorbereiding/
```

`.gitignore` staat er zelf nog bij: je commit de afspraak mee. Een bestaande `.obsidian/` of een `.tmp`-bestand staat er niet bij.

## Na `git add .` en `git status`

```text
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   .gitignore
	new file:   To-do.md
	new file:   agenda.md
	new file:   archief/overlegVoorbereidingWeek2.md
	new file:   lesnotities.md
	new file:   procesbewijs.md
	new file:   samenvatting.md
	new file:   voorbereiding/overlegVoorbereiding.md
```

## Na de eerste commit

```text
[main (root-commit) 66f542d] Eerste checkpoint van de oefenvault
 8 files changed, 64 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 To-do.md
 create mode 100644 agenda.md
 create mode 100644 archief/overlegVoorbereidingWeek2.md
 create mode 100644 lesnotities.md
 create mode 100644 procesbewijs.md
 create mode 100644 samenvatting.md
 create mode 100644 voorbereiding/overlegVoorbereiding.md
```

Het aantal bestanden en regels hangt af van je eigen inhoud.

## Na `git log --oneline`

```text
66f542d (HEAD -> main) Eerste checkpoint van de oefenvault
```

## Na de twee wijzigingen: `git status --short`

```text
 M agenda.md
 M samenvatting.md
```

De spatie vóór de `M` betekent: gewijzigd in de werkmap, nog niet in de staging.

## Na de twee wijzigingen: `git diff`

```diff
diff --git a/agenda.md b/agenda.md
index 38a2396..9527607 100644
--- a/agenda.md
+++ b/agenda.md
@@ -3,6 +3,7 @@
 | Datum | Tijd | Afspraak | Plaats |
 | --- | --- | --- | --- |
 | Woensdag 9 december 2026 | 14.00–14.30 uur | Feedbackoverleg | B204 |
+| Vrijdag 11 december 2026 | 16.00–17.00 uur | Definitieve presentatie | B204 |

 Datum, tijd en plaats van de definitieve presentatie zijn niet vermeld in de lesnotities.

diff --git a/samenvatting.md b/samenvatting.md
index 3c2139b..618a2e8 100644
--- a/samenvatting.md
+++ b/samenvatting.md
@@ -6,4 +6,6 @@ Verdeel bij de start van het groepswerk wie welke taak opneemt. Lees de feedback
 - **Feedbackronde.** Lees eerst de opmerkingen en kies tijdens het overleg welke jullie verwerken.
 - **Versieafspraak.** Werk in één gedeeld groepsdocument.

+- **Planning.** De derde taak heeft geen opgegeven deadline.
+
 [Lesnotities](lesnotities.md)
```

De `index`-regel bevat de verkorte hashes van de oude en de nieuwe blob. Die zijn bij jou anders. De `@@`-regel toont het regelbereik van het blok.

## Na `git restore agenda.md`

```text
 M samenvatting.md
```

```text
 samenvatting.md | 2 ++
 1 file changed, 2 insertions(+)
```

`git diff -- agenda.md` geeft geen uitvoer. Dat is het bewijs dat alleen `agenda.md` terug op het checkpoint staat.

## Na het aanmaken van `oefen.tmp`

```text
 M samenvatting.md
```

```text
 M samenvatting.md
!! .obsidian/
!! oefen.tmp
```

De eerste uitvoer komt van `git status --short`, de tweede van `git status --ignored --short`. `!!` betekent: genegeerd.

## Na `git add samenvatting.md` en `git diff --staged`

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   samenvatting.md
```

```diff
diff --git a/samenvatting.md b/samenvatting.md
index 3c2139b..618a2e8 100644
--- a/samenvatting.md
+++ b/samenvatting.md
@@ -6,4 +6,6 @@ Verdeel bij de start van het groepswerk wie welke taak opneemt. Lees de feedback
 - **Feedbackronde.** Lees eerst de opmerkingen en kies tijdens het overleg welke jullie verwerken.
 - **Versieafspraak.** Werk in één gedeeld groepsdocument.

+- **Planning.** De derde taak heeft geen opgegeven deadline.
+
 [Lesnotities](lesnotities.md)
```

## Na de tweede commit

```text
[main 6f5a9f8] Deadline van de derde taak in de samenvatting
 1 file changed, 2 insertions(+)
```

```text
6f5a9f8 (HEAD -> main) Deadline van de derde taak in de samenvatting
66f542d Eerste checkpoint van de oefenvault
```

```text
On branch main
nothing to commit, working tree clean
```

## Wat je zelf controleert

| Controle | Verwachte uitkomst |
| --- | --- |
| Aantal commits | Twee, met je eigen boodschappen |
| `git status` op het einde | Schone werkmap |
| `git diff` op het einde | Geen uitvoer |
| `git diff -- agenda.md` na het herstel | Geen uitvoer |
| `git status --ignored --short` | `oefen.tmp` met `!!` |
| Inhoud `agenda.md` | Alleen het feedbackoverleg, geen presentatierij |
| Inhoud `samenvatting.md` | De planningsregel staat vóór de bronlink |
