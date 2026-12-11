# Ch4 — Onderdelen van een AI-systeem

Je stelt een agent twee keer dezelfde vraag. De ene keer klopt het antwoord, de andere keer klinkt het even zelfzeker maar is het fout. Je typte toch hetzelfde? In dit hoofdstuk ontleed je wat er tussen je vraag en het antwoord gebeurt, zodat je ziet waar het misloopt en wat je moet bijsturen.

**Wat je aan het eind kunt:** in een kwartier bij vier mislukte agentsessies aanwijzen welk onderdeel de fout veroorzaakte en wat je eraan verandert. Je bewaart een **foutzoeker** die je vanaf Ch5 gebruikt telkens een agent een fout antwoord geeft.

Je werkt met een voorbereide sessie. Je hebt geen account, sleutel of netwerkverbinding nodig. Elke stap heeft dezelfde opbouw: eerst de **opdracht**, dan **klaar als**, daarna de uitleg. Alleen oplossingen en hulp bij problemen zijn ingeklapt.

| Bestand | Wat vind je erin? |
| --- | --- |
| [`startbestanden/uitvoeringsspoor.md`](startbestanden/uitvoeringsspoor.md) | Een voorbereide agentsessie met lege labels |
| [`startbestanden/skills/afspraakBronControle/SKILL.md`](startbestanden/skills/afspraakBronControle/SKILL.md) | De skill die de agent in de sessie gebruikt |
| [`startbestanden/foutzoeker.md`](startbestanden/foutzoeker.md) | Je foutzoeker, om in je vault te zetten |
| [`startbestanden/uitdaging/vierSporen.md`](startbestanden/uitdaging/vierSporen.md) | Vier mislukte sessies voor de uitdaging |
| [`referentie/uitvoeringsspoor-ingevuld.md`](referentie/uitvoeringsspoor-ingevuld.md) | Het spoor met de juiste labels en het waarom |
| [`referentie/begrippen.md`](referentie/begrippen.md) | Naslag: definities, tokens, contextvenster en verdieping |

## 1. Open je vault en het spoor

**Opdracht**

1. Open `miniVaultOefening` in VS Code of Zed, zoals in [Ch2](../Ch2/leerpad.md).
2. Open de geïntegreerde terminal en typ `git status`.
3. Open [`startbestanden/uitvoeringsspoor.md`](startbestanden/uitvoeringsspoor.md) naast je vault.
4. Lees **spoor A** van stap 1 tot stap 10. Vul nog niets in.

**Klaar als:** je in één zin kunt zeggen wat de agent moest zoeken, en `git status` een schone werkmap meldt.

Het spoor herneemt de zoekvraag uit Ch2: wanneer en waar vindt het feedbackoverleg plaats? Je weet het antwoord al (woensdag 9 december 2026, 14.00–14.30 uur, B204). Zo kun je je volledig op de onderdelen concentreren in plaats van op de inhoud.

<details>
<summary>Hulp bij deze stap</summary>

- **Geen werkende Git-repo?** Geen probleem voor dit hoofdstuk. Je leest een voorbereide sessie. Maak vóór Ch5 wel een oefenrepo met [Ch3](../Ch3/leerpad.md).
- **`git status` toont gewijzigde bestanden?** Maak eerst een checkpoint zoals in Ch3, of laat ze staan als je weet wat het is.

</details>

## 2. Label de opdracht en de context

**Opdracht**

1. Vul in spoor A bij **stap 1** het label `opdracht` in.
2. Lees in **stap 2** de drie blokken die het harnas laadt. Vul het label `context` in.
3. Wijs in stap 2 het blok aan dat van jou komt. De andere twee voegde het harnas toe.

**Klaar als:** stap 1 en 2 een label hebben en je weet welk blok van jou kwam.

Zes onderdelen komen in elke agentsessie terug. Hou deze tabel open tot het einde van het hoofdstuk.

| Onderdeel | Wat het doet |
| --- | --- |
| **Model** | Voorspelt tekst. Het leest de context en levert een antwoord of een voorstel voor een actie. Het opent zelf geen bestanden. |
| **Context** | Alles wat het model in één beurt ziet: systeeminstructie, opdracht, skill, eerdere stappen en toolresultaten. |
| **Agent** | De lus die beslist wat de volgende stap is: een tool gebruiken, een resultaat lezen of antwoorden. |
| **Harnas** | Het programma rond het model. Het draait de lus, stelt de context samen, biedt tools aan en begrenst de rechten. |
| **Tool** | Eén afgebakende functie, bijvoorbeeld een bestand lezen of zoeken. De tool voert uit, het model vraagt aan. |
| **Skill** | Herbruikbare instructies die de aanpak sturen. Een skill is tekst die in de context komt. |

**Opdracht of context?** De opdracht is het ene blok dat jij typt. De context is alles wat het model in die beurt ziet, je opdracht inbegrepen. Wat niet in de context zit, bestaat niet voor het model. Een **token** is een stukje tekst, ongeveer een woorddeel. Het **contextvenster** is het maximum aantal tokens dat het model in één beurt kan lezen.

## 3. Volg de agentlus

**Opdracht**

1. Label in spoor A **stap 3 tot 8** met `model`, `agent`, `harnas`, `tool` of `toolresultaat`.
2. Label **stap 9 en 10**.
3. Open [`referentie/uitvoeringsspoor-ingevuld.md`](referentie/uitvoeringsspoor-ingevuld.md) en vergelijk spoor A stap voor stap.
4. Lees bij elk verschil het waarom in de controleversie.

**Klaar als:** je labels overeenkomen met de controleversie, of je per verschil kunt uitleggen waarom jouw label ook verdedigbaar is.

De **agentlus** herhaalt vijf handelingen tot het doel bereikt is:

1. Het harnas stelt de context samen.
2. Het model stelt een actie voor, bijvoorbeeld `read lesnotities.md`.
3. Het harnas controleert of de actie mag.
4. Een tool voert de actie uit.
5. Het resultaat komt terug in de context, en het model beslist opnieuw.

Twee paren worden vaak verward:

- **Model of agent?** Het model doet één voorstel per beurt. De agent is de lus die dat voorstel opvolgt en opnieuw laat beslissen. Zonder lus stopt het model na stap 3 met een voorstel in plaats van een antwoord.
- **Harnas of tool?** Het harnas beslist of een actie mag. De tool voert ze uit. Stap 4 bij de tool zetten is de vaakst gemaakte fout.

De skill uit stap 2 is geen tool: ze leest niets. Ze is tekst die zegt «lees eerst de bron en citeer de afspraakzin». Die aanpak zie je terug in stap 3 en 9.

## 4. Haal de bron uit de context

**Opdracht**

1. Lees **spoor B**. De agent mag nu alleen `To-do.md` lezen.
2. Label stap 1 tot 6 van spoor B.
3. Vergelijk het antwoord in stap 6 met `lesnotities.md` in je vault. Noteer wat er om 12.00 uur gebeurt en wanneer het overleg begint.
4. Schrijf onder stap 7 een beter antwoord: wat kan de agent met `To-do.md` wél zeggen, en wat blijft onbevestigd?

**Klaar als:** je antwoord de deadline van 12.00 uur correct als taak noemt en zegt dat het overleg niet bevestigd kan worden zonder `lesnotities.md`.

Het harnas deed zijn werk: het weigerde de lesnotitie, zoals ingesteld. Daardoor zat de afspraakzin niet in de context. Het model vulde die leemte op met de enige tijd die het vond. Dat is het gevaar: een fout antwoord klinkt even zeker als een juist. De vraag is dus nooit alleen «klopt dit?», maar ook «zat de bron wel in de context?».

<details>
<summary>Voorbeeld van een goed antwoord</summary>

«`To-do.md` geeft een deadline: de feedback lezen tegen woensdag 9 december 2026 om 12.00 uur. Ik kan de datum, de uren en het lokaal van het feedbackoverleg niet bevestigen, want ik kon `lesnotities.md` niet lezen.»

</details>

## 5. Bewaar je foutzoeker

Wat je in stap 3 en 4 deed, kun je bij elke agent herhalen. Je zet het om in een korte lijst die je straks bij elk verdacht antwoord afloopt.

**Opdracht**

1. Maak in `miniVaultOefening` een bestand `foutzoeker.md`.
2. Kopieer de inhoud van [`startbestanden/foutzoeker.md`](startbestanden/foutzoeker.md) erin en sla op.
3. Voeg onderaan één eigen vraag toe die jij na spoor B nuttig vindt.
4. Leg het bestand vast in de terminal:

   ```text
   git add -- foutzoeker.md
   git commit -m "Ch4: foutzoeker toevoegen"
   git status --short
   ```

**Klaar als:** `foutzoeker.md` in je vault staat en `git status --short` geen uitvoer meer geeft.

```markdown
# Foutzoeker · het antwoord van de agent klopt niet

Loop de vragen van boven naar beneden af. Stop bij het eerste «nee».

1. **Opdracht** · Staat erin welke afspraak, welk bestand en wat ik terug wil?
2. **Context** · Zat de bron in de context? Werd de skill of instructie geladen?
3. **Harnas** · Mocht de agent de bron lezen? Kon hij iets wijzigen dat niet mocht?
4. **Tool** · Wat gaf de tool echt terug: één treffer of alle treffers?
5. **Agent** · Stopte de lus voordat alle bronnen gelezen waren?
6. **Model** · Haalde het model iets door elkaar terwijl de bron er wel was?

Controleer altijd zelf: staat de geciteerde zin letterlijk in het bestand?
```

De volgorde is bewust. Een fout in de opdracht of de context kan het model niet herstellen, dus kijk je daar eerst. «Het model hallucineert» is pas je laatste verklaring.

## 6. Uitdaging: waar liep het mis?

Vier medestudenten lieten een agent iets opzoeken in hun vault. Alle vier kregen een fout of onvolledig antwoord. Jij zoekt in een kwartier uit waar het telkens misliep.

**Opdracht**

1. Zet een timer op 15 minuten.
2. Open [`startbestanden/uitdaging/vierSporen.md`](startbestanden/uitdaging/vierSporen.md).
3. Loop per spoor je `foutzoeker.md` af. Noteer bij het eerste «nee» het onderdeel en één zin over wat je zou veranderen.
4. Lees onderaan het bestand de diagnose van Noor. **Er zitten twee fouten in.** Zoek ze.

**Klaar als:** je bij elk van de vier sporen één onderdeel en één verbetering hebt, en je de twee fouten in Noors diagnose kunt aanwijzen.

**Let op:** in één spoor lijkt het model de schuldige omdat het een instructie negeert. Vraag je af welk onderdeel die instructie had moeten afdwingen.

<details>
<summary>Oplossing</summary>

| Spoor | Onderdeel | Wat verander je? |
| --- | --- | --- |
| C · Labo 2 | **Agent** (de lus stopte na één treffer) | Vraag in de opdracht om alle treffers te lezen en het nieuwste docentbericht te gebruiken. |
| D · To-do afvinken | **Harnas** (schrijfrechten zonder goedkeuring) | Zet de sessie in leesmodus of vraag goedkeuring voor elke wijziging. Een zin in de opdracht is geen grens. |
| E · «Wanneer moet ik er zijn?» | **Opdracht** (te vaag) | Noem de afspraak: labo 2. |
| F · Zonder bronzin | **Context** (de skill was niet geladen) | Laad de skill, of zet «citeer de letterlijke bronzin» in de opdracht. |

**De twee fouten van Noor:** bij spoor D wijst ze het model aan («het negeerde de instructie»), maar het harnas had schrijven nooit mogen toelaten. Bij spoor F wijst ze de tool aan, maar de tool las het bestand gewoon. De skill ontbrak in de context.

De volledige uitwerking staat in [`referentie/uitdaging/diagnose.md`](referentie/uitdaging/diagnose.md).

</details>

**Extra, als je tijd over hebt:** denk aan een keer dat een AI-tool jou een fout antwoord gaf. Loop je foutzoeker af. Bij welk onderdeel stop je? Gebruik geen persoonlijke gegevens als je het met de klas bespreekt.

In [Ch5](../Ch5/leerpad.md) koppel je Codex zelf aan je editor. Hou `foutzoeker.md` open wanneer je de eerste antwoorden controleert.

<details>
<summary>Hulp bij problemen</summary>

| Situatie | Wat doe je? |
| --- | --- |
| Je twijfelt tussen model en agent | Het model levert één voorstel per beurt. De agent is de lus die het opvolgt. |
| Je twijfelt tussen harnas en tool | Het harnas bepaalt wat mag. De tool voert één concrete actie uit binnen die regels. |
| Je twijfelt tussen skill en tool | Een skill is tekst met instructies. Een tool voert een actie uit. |
| Spoor B geeft een ander antwoord dan je verwachtte | Kijk welke bestanden de agent mocht lezen. In `To-do.md` staat een taakdeadline, geen afspraak. |
| `git commit` meldt «nothing to commit» | Je hebt `foutzoeker.md` niet opgeslagen of niet in `miniVaultOefening` gezet. |
| Je wilt de sessie live openen | Dat hoeft niet. Alle stappen staan uitgeschreven. In Ch5 draai je zelf een sessie. |

</details>

## Voor de docent

De docent toont het spoor stap voor stap met de [Marp-slides](cursus/slides.md). Studenten vullen de labels mee in en vergelijken pas daarna met de controleversie. Meer achtergrond over tokens, het contextvenster en de agentlus staat in [`referentie/begrippen.md`](referentie/begrippen.md).

| Verstreken tijd | Stappen |
| --- | --- |
| 0–30 min | Stap 1 · Vault en spoor openen, spoor A lezen |
| 30–70 min | Stap 2 · Opdracht en context, de zes onderdelen |
| 70–120 min | Stap 3 · De agentlus labelen en vergelijken |
| 120–135 min | Pauze |
| 135–175 min | Stap 4 · Spoor B en een beter antwoord |
| 175–195 min | Stap 5 · Foutzoeker bewaren en vastleggen |
| 195–240 min | Stap 6 · Uitdaging (15 min) en nabespreking |
