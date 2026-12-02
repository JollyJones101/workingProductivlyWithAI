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
  pre code { background: transparent; font-size: 0.85em; }
  table { width: 100%; font-size: 29px; }
  table th, table td { background: #182c39 !important; border: 1px solid #52717c; }
  section::after { color: #b6cbd2; }
  li { margin: 0.2em 0; }
---

<!-- _paginate: false -->

# Je vault in de terminal

**Week 2 · Navigeren en lezen**

In welk lokaal is het feedbackoverleg? Laat het bestand en de bronregel zien.

<!-- Laat studenten eerst voorspellen welk Ch1-bestand de bron is. In week 2 lezen ze. In week 3 maken ze lokale oefenbestanden aan en controleren ze hun wijzigingen. -->

---

## Begin bij je Ch1-vault

Maak een lokale kopie van je Ch1-vault of van de referentievault.

Bewaar die als **`Vault Ch2/miniVaultCli`**.

**Vind `lesnotities.md` en `To-do.md` eerst in de bestandsbeheerder.**

<!-- Laat iedereen het volledige pad naar de Ch1-map kunnen aanwijzen. Voor wie alleen de kale startmap uit Ch1 heeft, gebruik een kopie van de volledige referentie met de bron, samenvatting, To-do en agenda. -->

---

## Terminal, shell en opdracht

- **Terminal** · Het venster waarin je opdrachten invoert en uitvoer leest.
- **Shell** · Het programma dat je opdrachten interpreteert.
- **CLI** · Een tekstinterface voor commando's.

Open **PowerShell** op Windows. Open een **terminal met een Unix-shell** op macOS en Linux.

<!-- Gebruik in de les per student één kolom. Laat het terminalvenster naast de lokale vault zien. Dezelfde map blijft beschikbaar in Obsidian en in de bestandsbeheerder. -->

---

## Waar ben je nu?

| macOS en Linux | Windows PowerShell |
| --- | --- |
| `pwd` | `Get-Location` |

De uitvoer toont de **huidige map**. Een relatief pad begint daar.

**Wijs de laatste mapnaam in je uitvoer aan.**

<!-- Toon de opdracht eerst vanuit een locatie buiten de vault. Laat studenten het resultaat lezen voordat ze een nieuwe locatie kiezen. -->

---

## Wat staat er in die map?

| macOS en Linux | Windows PowerShell |
| --- | --- |
| `ls '.'` | `Get-ChildItem -LiteralPath '.'` |

Een punt staat voor de huidige map.

**Zie je de bestanden die je verwacht?**

<!-- Doe dit eerst in de vertrekmap. Vraag welk signaal duidelijk maakt dat ze nog niet in miniVaultCli staan. Toon het resultaat opnieuw na het wisselen van map. -->

---

## Twee manieren om een pad te lezen

```text
Vault Ch2/
└── miniVaultCli/
    └── lesnotities.md
```

**Absoluut pad** · De volledige route vanaf de schijf of de systeemroot.

**Relatief pad** · De route vanaf je huidige map. In `miniVaultCli` begint `./lesnotities.md` bij de vault.

<!-- Wijs in de tekening eerst het vertrekpunt aan. Gebruik de volledige route van je eigen machine als absoluut voorbeeld. -->

---

## Ga naar je vault

**macOS en Linux**

```text
cd '/pad/naar/Vault Ch2/miniVaultCli'
```

**Windows PowerShell**

```text
Set-Location -LiteralPath 'C:\pad\naar\Vault Ch2\miniVaultCli'
```

Vervang het voorbeeldpad door je eigen pad. Aanhalingstekens houden een pad met spaties bij elkaar.

<!-- Laat studenten hun echte pad uit de bestandsbeheerder halen. Wie al in de bovenliggende map staat, kan hetzelfde bereiken met cd './miniVaultCli' of Set-Location -LiteralPath './miniVaultCli'. Laat daarna de nieuwe werkmap zien. -->

---

## Ga één map omhoog en terug

**macOS en Linux**

```text
cd ..
cd './miniVaultCli'
```

**Windows PowerShell**

```text
Set-Location -LiteralPath '..'
Set-Location -LiteralPath '.\miniVaultCli'
```

Ga eerst omhoog, dan terug. Toon na elke stap je werkmap.

<!-- Bij verwarring over bestandsnamen laat je de student ze uit de uitvoer overnemen. Maak zichtbaar dat ./lesnotities.md vanuit een andere map naar een ander pad verwijst. -->

---

## Lees de bron

**macOS en Linux**

```text
cat './lesnotities.md'
```

**Windows PowerShell**

```text
Get-Content -LiteralPath '.\lesnotities.md' -Encoding UTF8
```

<!-- Laat studenten in de getoonde tekst de afspraak over het feedbackoverleg aanwijzen. Een leesopdracht verandert het bestand op schijf niet. -->

---

## Zoek één passage

**macOS en Linux**

```text
grep -n 'B204' './lesnotities.md'
```

**Windows PowerShell**

```text
Select-String -LiteralPath '.\lesnotities.md' -Pattern 'B204' -SimpleMatch
```

**Wat staat er op dezelfde regel als het lokaal?**

<!-- -n toont het regelnummer bij grep. Wijs op het bestand en de regel in de Select-String-uitvoer. De bron noemt B204 voor het feedbackoverleg op woensdag 9 december 2026 van 14.00 tot 14.30 uur. -->

---

## Lees de uitvoer als bewijs

| Wat zie je? | Wat controleer je? |
| --- | --- |
| Een regel met `B204` | De afspraak en het lokaal op die regel |
| Geen overeenkomende regel | Je zoektekst en het gelezen bestand |
| Een fout over het pad | Huidige map en exacte bestandsnaam |

**Toon je huidige pad en de gevonden bronregel.**

<!-- Laat iedereen één keer terugredeneren van de uitvoer naar de opdracht. Gebruik een onschuldig zoekwoord zonder overeenkomst om het verschil tussen een geldige zoekopdracht en een fout pad zichtbaar te maken. -->

---

# Van bron naar werkbestand

**Week 3 · Aanmaken, kopiëren en verplaatsen**

Hoe houd je het origineel bij terwijl je een versie voor het archief maakt?

<!-- Start opnieuw in je oefenkopie miniVaultCli en controleer de huidige map. Laat de klas de bron uit week 2 kort terugvinden. -->

---

## Spreek de doelmappen af

```text
miniVaultCli/
├── lesnotities.md
├── To-do.md
├── voorbereiding/
└── archief/
```

**Voorbereiding** is je werkplek. **Archief** is de bestemming van de kopie.

<!-- De andere bestaande Ch1-notities zijn in de tekening weggelaten. Scan eerst wat er al staat. Werk bij herhaling in een verse oefenkopie als de doelnamen al bestaan. -->

---

## Maak de twee mappen

**macOS en Linux**

```text
mkdir './voorbereiding' './archief'
```

**Windows PowerShell**

```text
New-Item -ItemType Directory -Path './voorbereiding', './archief'
```

**Toon beide mappen in je lijst.**

<!-- Laat voor uitvoering aanwijzen waar de mappen worden gemaakt. New-Item gebruikt -Path. Gebruik de eenvoudige namen in de les. -->

---

## Maak twee bestanden aan

**macOS en Linux**

```text
touch './voorbereiding/oefenklad.md'
touch './voorbereiding/overlegVoorbereiding.md'
```

**Windows PowerShell**

```text
New-Item -ItemType File -Path './voorbereiding/oefenklad.md'
New-Item -ItemType File -Path './voorbereiding/overlegVoorbereiding.md'
```

<!-- Laat studenten eerst de doelmap aanwijzen. Voor een nieuw bestand maakt touch een leeg bestand. Voer deze demonstratie in een verse beginsituatie uit. Wijs beide nieuwe bestanden aan in voorbereiding. -->

---

## Noteer wat je voorbereidt

Schrijf deze inhoud via de terminal naar `voorbereiding/overlegVoorbereiding.md`.

```text
# Feedbackoverleg voorbereiden

- Lees de feedback op je eigen voorstel uiterlijk
  woensdag 9 december 2026 om 12.00 uur.

[Lesnotities](../lesnotities.md)
```

`..` verwijst vanuit dit bestand naar de bovenliggende map.

<!-- Volg de schrijfopdracht in stap 7 van Ch2/leerpad.md, met printf en omleiding op macOS/Linux of Set-Content in PowerShell. Na het schrijven lezen studenten de inhoud terug. -->

---

## Omleiding · uitvoer naar een bestand

```text
leesopdracht > uitvoerbestand
```

Standaard zie je de uitvoer in de terminal. Met `>` stuur je ze naar een bestand.

**Controleer de doelnaam. Een bestaand bestand op dat pad kan worden overschreven.**

<!-- Verwijs naar stap 7: op macOS en Linux stuur je de tekst van printf naar overlegVoorbereiding.md. In deze PowerShell-route geeft Set-Content de bestemming aan. Beide kunnen tekst in een bestaand doel vervangen. -->

---

## Kopieer het werkbestand

**macOS en Linux**

```text
cp -i './voorbereiding/overlegVoorbereiding.md' \
   './voorbereiding/overlegVoorbereidingKopie.md'
```

**Windows PowerShell**

```text
Copy-Item -LiteralPath './voorbereiding/overlegVoorbereiding.md' `
    -Destination './voorbereiding/overlegVoorbereidingKopie.md'
```

<!-- Laat de bron en bestemming vooraf aanwijzen. Het backslash-teken in de Unix-shell en het backtick-teken in PowerShell zetten de opdracht op de volgende regel voort. Je kunt beide regels ook op één regel typen zonder dat teken. -->

---

## Controleer de kopie

| In `voorbereiding/` | Verwacht |
| --- | --- |
| `overlegVoorbereiding.md` | Je werkbestand |
| `overlegVoorbereidingKopie.md` | Een kopie met dezelfde inhoud |
| `oefenklad.md` | Het tijdelijke kladbestand |

**Toon beide versies en open de kopie.**

<!-- Gebruik ls './voorbereiding' of Get-ChildItem -LiteralPath './voorbereiding'. Laat uit de kopie de taak en de bronlink voorlezen. -->

---

## Verplaats de kopie naar het archief

**macOS en Linux**

```text
mv -i './voorbereiding/overlegVoorbereidingKopie.md' \
   './archief/overlegVoorbereidingWeek2.md'
```

**Windows PowerShell**

```text
Move-Item -LiteralPath './voorbereiding/overlegVoorbereidingKopie.md' `
    -Destination './archief/overlegVoorbereidingWeek2.md'
```

<!-- Laat de verdwenen kopienaam en het nieuwe archiefpad zien. Opnieuw geldt één opdracht per codeblok. Laat de lezers het pad in de Markdown-link vanaf archief naar de vault volgen. -->

---

## Bewijs dat de verplaatsing klopt

| Map | Bestand dat je verwacht |
| --- | --- |
| `voorbereiding/` | `overlegVoorbereiding.md` |
| `archief/` | `overlegVoorbereidingWeek2.md` |

**Bekijk beide mappen en open het archiefbestand.**

<!-- De tussentijdse naam overlegVoorbereidingKopie.md hoort in geen van beide mappen meer. Het oefenklad staat op dit punt nog in voorbereiding. De link naar ../lesnotities.md werkt vanuit beide submappen. -->

---

## Ruim het gecontroleerde kladbestand op

Controleer de werkmap en de grootte van je eigen kladbestand. Verwijder het pas als het **0 bytes** groot is.

```text
ls -l './voorbereiding/oefenklad.md'
rm -i './voorbereiding/oefenklad.md'
```

```text
Get-Item -LiteralPath './voorbereiding/oefenklad.md'
Remove-Item -LiteralPath '.\voorbereiding\oefenklad.md' -Confirm
```

**Toon de map opnieuw.**

<!-- macOS en Linux boven, Windows PowerShell onder. Wacht na de inspectie. Wijs de grootte in de ls -l-uitvoer of Length in PowerShell aan. Voer de verwijderopdracht pas uit wanneer iedereen de juiste werkmap, de bestandsnaam en grootte 0 kan aanwijzen. -->

---

## Vergelijk met de eindstructuur

```text
miniVaultCli/
├── lesnotities.md
├── To-do.md
├── voorbereiding/
│   └── overlegVoorbereiding.md
└── archief/
    └── overlegVoorbereidingWeek2.md
```

**Lees de bron en je twee werkresultaten opnieuw.**

<!-- Controleer de oorspronkelijke Ch1-bestanden, inclusief samenvatting en agenda. Laat studenten de bronlink vanuit beide werkbestanden gebruiken of de doelnaam in de bovenliggende map opzoeken. -->

---

## Pipe · uitvoer wordt invoer

**macOS en Linux**

```text
cat './To-do.md' | grep -F 'deadline niet vermeld'
```

**Windows PowerShell**

```text
Get-Content -LiteralPath '.\To-do.md' -Encoding UTF8 |
    Select-String -Pattern 'deadline niet vermeld' -SimpleMatch
```

**Welke opdracht leest, welke filtert?**

<!-- Toon de pijplijn kort als manier om opdrachten te combineren. Verwijs terug naar de rechtstreekse zoekvorm uit week 2. In dit voorbeeld levert Get-Content regels tekst aan Select-String. -->

---

## Pas dezelfde aanpak toe op de agenda

Je krijgt een terminal in een onbekende map. Je wilt uit je Ch1-agenda het lokaal terugvinden.

1. Welk commando vertelt waar je staat?
2. Welk bestand zoek en lees je daarna?
3. Wat toont dat je bij de juiste afspraak uitkomt?

<!-- Laat studenten antwoorden in hun eigen shell. Controleer dat ze eerst het pad bepalen en in agenda.md het feedbackoverleg met B204 terugvinden. -->

---

## Wat verandert er tegen volgende week?

Je kunt nu **vinden, lezen en gericht wijzigen** in dezelfde map.

Volgende week leg je met **Git** vast welke toestand je wilt bewaren en welke bestanden daarna veranderen.

**Welk bestand zou je als eerste in een verschiloverzicht willen herkennen?**

<!-- Keer terug naar de beginvraag. De bronregel over B204 hoort bij lesnotities.md. De extra voorbereiding en de archiefkopie zijn lokale wijzigingen die later duidelijk traceerbaar moeten zijn. -->
