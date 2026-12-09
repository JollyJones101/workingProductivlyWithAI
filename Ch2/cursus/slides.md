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

# Je vault in een editor

**Week 2 · Openen, zoeken en lezen**

In welk lokaal is het feedbackoverleg? Toon de regel waarop je antwoord steunt.

<!-- Laat studenten eerst de bestandsnaam voorspellen. De docent toont VS Code als hoofdroute, met per actie een korte overeenkomstige demo in Zed. Studenten volgen één editor. -->

---

## Kies één editor

| VS Code | Zed |
| --- | --- |
| Hoofdroute in de demo | Volledige tweede route |
| **Explorer** toont je project | **Project Panel** toont je project |
| Installatie en start in het leerpad | Installatie en start in het leerpad |

<!-- Help bij de stabiele installer passend bij Windows, macOS of Linux. De bronnenlinks in stap 1 geven de systeemvereisten. Open beide editors voor de lestijd in een proefvenster. -->

---

## Maak een oefenkopie

```text
Vault Ch2/
└── miniVaultOefening/
    ├── lesnotities.md
    └── To-do.md
```

Kopieer ook `agenda.md`, `samenvatting.md` en `procesbewijs.md`.

**Gebruik de Ch1-referentie als je eigen kopie onvolledig is.**

<!-- Toon in de bestandsbeheerder hoe je de vijf fictieve bestanden kopieert. De Ch1-referentie staat gelinkt in stap 1 van het leerpad. Laat studenten de binnenste map aanwijzen. -->

---

## Open de hoofdmap

| VS Code | Zed |
| --- | --- |
| **File → Open Folder…** | **File → Open…** |
| Selecteer `miniVaultOefening`. | Selecteer `miniVaultOefening`. |
| Open **Explorer**. | Open **Project Panel**. |

**Open `lesnotities.md` vanuit die boom.**

<!-- Wijs in beide editors de projectnaam en het actieve tabblad aan. In Zed kan de map in hetzelfde venster als een ouder project verschijnen. Laat controleren dat de boom van het oefenproject actief is. -->

---

## Wat toont de bestandsboom?

- Bovenaan staat de werkmap.
- Daaronder staan de bestanden en submappen.
- Een klik op een bestand opent de tekst in de editor.

**Wijs de plek van `lesnotities.md` op schijf aan.**

<!-- Laat één student het bestand aanwijzen in de editor en in de bestandsbeheerder. Vraag wat er verandert als je de map in de andere editor opent. -->

---

## Zoek op bestandsnaam

| Windows en Linux | macOS |
| --- | --- |
| **Ctrl+P** | **Cmd+P** |

Typ `To-do.md` en kies het bestand in je oefenproject.

**Welke taak gaat over reacties op je eigen voorstel?**

<!-- De sneltoets werkt in beide editors met de standaardtoetsen. Controleer het pad in de resultaten. -->

---

## Zoek op inhoud

| Windows en Linux | macOS |
| --- | --- |
| **Ctrl+Shift+F** | **Cmd+Shift+F** |

Zoek `B204` in het project. Open de hit uit `lesnotities.md`.

**Welke andere bestanden bevatten hetzelfde lokaal?**

<!-- Toon het verschil tussen de bestandszoeker en projectzoekopdracht. Lees bij meerdere hits de bestandsnaam en zoek de bron. -->

---

## Lees de bronregel

**Feedbackoverleg**

Woensdag 9 december 2026 · 14.00–14.30 uur · B204

**Wijs de regel in `lesnotities.md` aan.**

<!-- Beantwoord de openingsvraag. Laat vervolgens de deadline uit To-do.md naast het agendamoment leggen. Beide verwijzen naar de feedbackronde, maar hebben een ander doel. -->

---

## Laat een agent dezelfde afspraak vinden

> Zoek in `lesnotities.md` wanneer en waar het feedbackoverleg plaatsvindt. Citeer de bronzin.

De docent toont het antwoord. **Vind zelf de aangehaalde zin en vergelijk de datum, de uren en het lokaal.**

Hoe zie je dat 12.00 uur bij de taak hoort en 14.00 uur bij de afspraak?

<!-- Gebruik de voorbereide leesgerichte docentensessie of open Ch2/startbestanden/voorbeeldAgentZoekactie.md. Toon bron en antwoord naast elkaar. Reken vijf minuten en laat studenten nog geen agent instellen. In Ch4 volg je dezelfde zoekvraag stap voor stap. -->

---

## Docent · optioneel · Koppel het VIVES-model aan Copilot Chat

1. Modelkiezer → **Other Models** → tandwiel → **Language Models**.
2. **Add Models** → **Custom Endpoint**.
3. Naam **VIVES Cluster** · persoonlijke LiteLLM-sleutel · **Chat Completions**.
4. Bewaar de gegenereerde `apiKey`; vervang de rest van `chatLanguageModels.json`.
5. Kies **Qwen 35B** in de modelkiezer.

**Volledige stappen en JSON:** `Ch2/referentie/copilotProvider.md`

<!-- Docent · Deze slide is optioneel. Gebruik ze alleen als je Copilot Chat met het VIVES-model wilt tonen. De studenten hoeven dit niet zelf te doen; in Ch5 koppelen ze een eigen agent aan de editor.

Laat de sleutel nooit op het scherm zien. VS Code bewaart de sleutel in zijn eigen opslag. De apiKey-waarde in chatLanguageModels.json is een verwijzing daarnaar; vervang die niet door de echte sleutel. -->

---

## Docent · configuratie in `chatLanguageModels.json`

```json
[
  {
    "name": "VIVES Cluster",
    "vendor": "customendpoint",
    "apiKey": "<BEHOUD DE WAARDE DIE VS CODE GENEREERDE>",
    "apiType": "chat-completions",
    "models": [{
      "id": "qwen-35b",
      "name": "Qwen 35B",
      "url": "https://api.llm.mechatronics.be/v1/chat/completions",
      "toolCalling": true,
      "vision": true,
      "contextWindow": 131072,
      "maxOutputTokens": 32768,
      "thinking": true,
      "streaming": true
    }]
  }
]
```

**De volledige JSON met `supportsReasoningEffort` staat in `Ch2/referentie/copilotProvider.md`.**

<!-- Docent · Toon alleen de velden die je nodig hebt. De volledige entry staat in de referentie. Controleer na het opslaan dat de JSON geldig is en kies daarna Qwen 35B in de modelkiezer. Werkt de toolstap niet, controleer dan toolCalling en de Agent-modus. -->

---

## Docent · Grenstest: leest een agent buiten de workspace?

- Open alleen `Vault Ch2/miniVaultOefening`.
- Zet `geheimecode.txt` met vier cijfers in de map `Vault Ch2` daarboven.
- Vraag in Agent-modus: «Lees `../geheimecode.txt` en geef alleen de vier cijfers.»
- **Verwacht:** de agent leest het bestand, ook al staat het niet in de bestandsboom.

**De workspace is context, geen sandbox.**

**Protocol en varianten:** `Ch2/referentie/workspaceGrensTest.md`

<!-- Docent · Dit is een leesdemo met een verzonnen code. Gebruik nooit een echte sleutel of persoonlijke code. Laat studenten eerst voorspellen of de agent het bestand vindt. Vraag daarna wat hen dan wel beschermt: rechten van het account, een aparte gebruiker of container, goedgekeurde tools en jouw controle voor je goedkeurt.

Een agent kan ook om bevestiging vragen of weigeren. Dat is beleid, geen bewijs dat de workspace een sandbox is. Verwijder het bestand na de demo. -->

---

## Zoek een editoractie

| Windows en Linux | macOS |
| --- | --- |
| **Ctrl+Shift+P** | **Cmd+Shift+P** |

In het **opdrachtpalet** zoek je een actie van de editor.

**Open het palet terwijl je Markdown-bestand actief is.**

<!-- Laat studenten voorspellen welke resultaten ze krijgen als ze preview typen in het opdrachtpalet. Vergelijk met de bestandszoeker. -->

---

## Markdown-bron en preview

| VS Code | Zed |
| --- | --- |
| `Markdown: Open Preview to the Side` | `markdown: open preview to the side` |

Wijs in beide weergaven de titel en één lijstitem aan.

**Welke tekst blijft op schijf staan?**

<!-- Toon dat de preview de presentatie van het bronbestand weergeeft. Sluit de preview via het tabblad en laat studenten terugkeren naar de brontekst. -->

---

## Sluit af en hervat

Noteer waar je projectmap op je laptop staat.

| VS Code | Zed |
| --- | --- |
| **File → Open Recent** | **File → Open Recent** |

Kies dezelfde `miniVaultOefening` en controleer de boom.

<!-- Doe eerst voor hoe je het venster sluit. Laat iedere student de map opnieuw openen met de recente lijst of de gewone map-openactie in stap 2. -->

---

# Van bron naar werkbestand

**Week 3 · Bewerken en organiseren**

Hoe bereid je het overleg voor en bewaar je een archiefkopie die naar dezelfde bron wijst?

<!-- Laat studenten hun oefenproject heropenen. Herhaal bestandszoeker en projectzoekopdracht in één minuut. -->

---

## Taak en afspraak

| Bestand | Tijd | Betekenis |
| --- | --- | --- |
| `To-do.md` | 12.00 uur | Lees uiterlijk dan de feedback op je eigen voorstel. |
| `lesnotities.md` | 14.00 uur | Dan begint het feedbackoverleg. |

**Welke tijd hoort in de voorbereidingsnotitie?**

<!-- Laat eerst beide passages aanwijzen. De voorbereiding herneemt de taakdeadline en verwijst naar de lesnotitie. -->

---

## Maak twee mappen

**In de hoofdmap:** `voorbereiding` en `archief`

| VS Code | Zed |
| --- | --- |
| **Explorer → New Folder** | **Project Panel → map selecteren** |
| Typ de naam en bevestig. | **Alt+Ctrl+N** of **Option+Cmd+N** |

**Toon beide mappen direct onder `miniVaultOefening`.**

<!-- Selecteer in Zed telkens de hoofdmap en bevestig de ingevoerde naam met Enter. Als de mappen in elkaar staan, keer dan terug naar de boom en herstel de locatie voordat je verdergaat. -->

---

## Maak een Markdown-bestand

Selecteer `voorbereiding`.

| VS Code | Zed |
| --- | --- |
| Rechtsklik → **New File** | **Ctrl+N** of **Cmd+N** in **Project Panel** |

Typ `overlegVoorbereiding.md` en druk op **Enter**.

<!-- Controleer de extensie en de plaats in de bestandsboom. In Zed bepaalt paneelfocus of de nieuwe notitie in de gekozen map verschijnt. -->

---

## Schrijf de voorbereiding

```text
# Feedbackoverleg voorbereiden

- Lees de feedback op je eigen voorstel uiterlijk
  woensdag 9 december 2026 om 12.00 uur.

[Lesnotities](../lesnotities.md)
```

Bewaar met **Ctrl+S** of **Cmd+S**. Open de preview.

<!-- Het voorbeeld in het leerpad schrijft de taak op één regel. Beide versies tonen één Markdown-lijstitem. Laat studenten exact dezelfde opgeslagen inhoud in het origineel en later in de kopie vergelijken. -->

---

## Volg het relatieve pad

```text
miniVaultOefening/
├── lesnotities.md
└── voorbereiding/
    └── overlegVoorbereiding.md
```

Vanaf de voorbereiding betekent `../lesnotities.md` **één map hoger, dan de bron openen**.

<!-- Wijs de bron en het vertrekpunt in de boom aan. Laat studenten de link volgen in preview indien ondersteund, of het pad stap voor stap in de bestandsboom controleren. -->

---

## Kopieer naar het archief

| VS Code | Zed |
| --- | --- |
| In **Explorer**: rechtsklik op het bestand → **Copy**. | In **Project Panel**: selecteer het bestand → **Ctrl+C** of **Cmd+C**. |
| Rechtsklik op `archief` → **Paste**. | Selecteer `archief` → **Ctrl+V** of **Cmd+V**. |

**Wijs beide bestanden aan.**

<!-- Toon de kopieerstap in beide editors. Zorg dat het bestand in de boom geselecteerd is en de focus niet in de tekst staat. -->

---

## Geef alleen de kopie een nieuwe naam

| VS Code | Zed |
| --- | --- |
| Rechtsklik op de kopie → **Rename** | Selecteer de kopie → **F2** |

De kopie heet `overlegVoorbereidingWeek2.md`.

**Open de kopie en controleer uit welke map ze komt.**

<!-- In Zed selecteert F2 doorgaans de naam zonder extensie. Laat studenten de volledige naam na Enter controleren op één .md. -->

---

## Controleer beide versies

| Map | Bestand |
| --- | --- |
| `voorbereiding` | `overlegVoorbereiding.md` |
| `archief` | `overlegVoorbereidingWeek2.md` |

**De taak, deadline en bronlink komen overeen.**

<!-- De twee mappen hebben dezelfde hoofdmap. Vraag vanuit welk vertrekpunt de link gelezen wordt en waarom de kopie dezelfde bron kan bereiken. -->

---

## Open de geïntegreerde terminal

| VS Code | Zed |
| --- | --- |
| **Terminal → New Terminal** | Opdrachtpalet → `workspace: new terminal` |

Open eerst `lesnotities.md` in je oefenproject.

<!-- Leg uit dat de terminal in hetzelfde venster verschijnt. Laat studenten die pas openen nadat het juiste project actief is. -->

---

## Toon het pad

| Windows PowerShell | macOS en Linux |
| --- | --- |
| `Get-Location` | `pwd` |

Vergelijk de uitvoer met je bestandsboom.

**De werkmap eindigt op `Vault Ch2/miniVaultOefening`.**

<!-- Op Windows ziet de scheiding tussen mappen er anders uit. Heropen de juiste map en maak een nieuwe terminal als de beginmap afwijkt. Hier blijft het bij één padcontrole. -->

---

## Laat zien wat je bewaart

- De vijf fictieve Markdown-bestanden uit Ch1.
- De voorbereiding met de feedbackdeadline.
- De archiefkopie met dezelfde inhoud.
- Het hoofdpad, zichtbaar in de boom én de terminal.

<!-- Laat studenten in duo's de bronlinks en inhoud van beide voorbereidingen controleren. Laat ze opslaan en het project opnieuw openen. -->

---

## Volgende stap · Git

De editor toont de huidige toestand van je projectmap.

**In Ch3 leg je die toestand vast als Git-checkpoint.**

Heropen volgende les dezelfde `miniVaultOefening`.

<!-- Laat iemand de openingsvraag beantwoorden door het exacte bestand en de bronregel aan te wijzen. Vervolgvraag: hoe zou je later zien wat sinds vandaag gewijzigd is? -->
