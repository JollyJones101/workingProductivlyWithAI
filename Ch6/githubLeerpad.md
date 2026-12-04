# Ch6 · Van lokale agent naar pull request

Je geeft **Codex CLI of Claude Code** in de geïntegreerde terminal een opdracht voor een lokale Git-repo. De agent maakt een branch, brengt een wijziging aan en publiceert na jouw controle een concept-pull-request via de GitHub CLI (`gh`). Een medestudent reviewt de diff. Een lokale Git-commit, een push en een pull request zijn drie verschillende handelingen.

Volg dit leerpad in het laatste uur van [Ch6](leerpad.md#tijdens-de-live-lessen) of zelfstandig. Rond eerst de voorbereiding af. Werk met één agent die je al kunt starten. De terminalsessie draait lokaal. Welke gegevens de modeldienst verwerkt, blijft afhangen van je agent en account. Gebruik uitsluitend de twee fictieve oefenbestanden.

## Voor de les · Zet je oefenrepo klaar

Controleer in je geïntegreerde terminal of `codex --version` of `claude --version` werkt. Installeer zo nodig één agent en meld je daarbij aan met de account die je voor de les gebruikt. Gebruik in de voorbereiding en tijdens de oefening dezelfde terminalomgeving. [Codex CLI · Aan de slag](https://learn.chatgpt.com/docs/codex/cli) · [Claude Code · Aan de slag](https://code.claude.com/docs/en/quickstart)

1. Controleer in je eigen terminal of `git --version` en `gh --version` werken. Meld je zo nodig **zelf** aan bij GitHub met `gh auth login --hostname github.com --git-protocol https --web` en controleer met `gh auth status --hostname github.com` welk account actief is. Gebruik de browseraanmelding en hou inlogcodes, wachtwoorden en tokens buiten de agentchat. [GitHub CLI · Installatie](https://cli.github.com/) · [Aanmelden bij GitHub](https://cli.github.com/manual/gh_auth_login)
2. Maak in GitHub onder je oefenaccount een **lege private repo** `github-agent-oefening`, zonder README, licentie of .gitignore. Kan je account geen repo aanmaken, gebruik dan een lege private repo die de docent voor je klaarzet en waarin je schrijfrechten hebt. Spreek vooraf af wie er toegang krijgt voor de review en controleer dat een eventuele uitnodiging is aanvaard. Zonder toegang kan een medestudent de diff op je scherm bekijken en feedback geven.
3. Kopieer alleen de map [githubOefenrepo](startbestanden/githubOefenrepo/) naar een eigen lokale werkmap buiten je vault en bestaande repositories. Open die kopie als map in VS Code of Zed. De twee Markdown-bestanden staan direct in die map. Vervang hieronder `EIGENAAR/REPO` door het exacte pad op GitHub, ook in de volgende stappen.
4. Maak het eerste checkpoint en publiceer dat zelf. Controleer het hoofdpad en de twee URL’s van `origin` **vóór** je het laatste commando uitvoert.

```text
git init -b main
git rev-parse --show-toplevel
git config --local user.name "Noor Voorbeeld"
git config --local user.email "noor@example.invalid"
git add -- projectBesluit.md openPunten.md
git commit -m "Startbestanden voor agentoefening"
git remote add origin https://github.com/EIGENAAR/REPO.git
git remote -v
git push -u origin main
```

Herkent Git de optie `-b` niet, begin dan in de verse kopie met `git init` en `git symbolic-ref HEAD refs/heads/main`. Ga daarna verder bij `git rev-parse`.

**Controlepunt.** Je ziet in de private repo op GitHub precies de twee fictieve bestanden op `main`. Lokaal geeft `git status --short` geen uitvoer. De fictieve commitnaam hierboven is voor deze oefenrepo. Je GitHub-aanmelding bepaalt afzonderlijk welk account mag pushen en een pull request mag openen.

Heb je geen GitHub-account, geen schrijftoegang of geen agent? Volg de [oefenroute met lokale voorbeelden](#oefenen-zonder-live-toegang). Krijg je een aanmeld- of pushfout, kijk bij [Als een stap vastloopt](#als-een-stap-vastloopt).

## 1. Maak het issue en start je lokale agent · 10 min

Open **Issues → New issue** in je oefenrepo. Gebruik [de voorbeeldtekst](referentie/githubVoorbeeld.md#voorbeeldissue) en wijs de criteria aan. Noteer het issuenummer. De agent hoeft het issue zelf niet op te halen. Geef hem straks de relevante tekst in zijn opdracht.

Start de agent vanuit de hoofdmap van de oefenrepo. Open een tweede terminaltab in diezelfde map voor je **eigen** controles.

| Agent | Start en controleer |
| --- | --- |
| Codex CLI | Gebruik `codex --sandbox workspace-write --ask-for-approval on-request -c approvals_reviewer=user -c sandbox_workspace_write.network_access=false`. Controleer de actieve instellingen volgens de [CLI-route in Ch5](../Ch5/startbestanden/leesMij.md#codex-cli-in-de-geïntegreerde-terminal). |
| Claude Code | Gebruik `claude --permission-mode default` voor de handmatige modus. Bekijk met `/permissions` of bestaande regels shellcommando’s al automatisch toestaan. Gebruik voor deze oefening een sessie waarin je externe schrijfacties apart kunt beoordelen. |

Een opdracht in de chat geeft de agent een taakgrens. Sandbox en tooltoestemming bepalen afzonderlijk welke commando’s hij kan uitvoeren. Als de sessie een externe actie niet apart laat beoordelen, laat je de agent de commando’s voorstellen en voer je die zelf uit in stap 3. [Codex · Sandbox en goedkeuring](https://learn.chatgpt.com/docs/agent-approvals-security) · [Claude Code · Toestemmingen](https://code.claude.com/docs/en/permissions)

## 2. Laat de agent werken en controleer lokaal · 15 min

Geef je agent deze opdracht. Vul het nummer van jouw issue in voor `ISSUENUMMER`.

```text
Werk aan issue #ISSUENUMMER. Controleer eerst of deze oefenrepo schoon is en
of de huidige branch main is. Stop als dat afwijkt.

Maak de lokale branch agent/open-punten vanaf main. Lees projectBesluit.md
en openPunten.md. Wijzig alleen de rij Demo-oefening in openPunten.md.
Neem de bevestigde datum, tijd en het lokaal over. Noem projectBesluit.md
in de bronkolom. Laat de rij Volgorde van de demo staan.

Toon de diff en wacht op mijn controle. Stage of commit nog niets.
Gebruik in deze stap geen netwerk, push of GitHub-opdrachten.
```

Controleer zelf de branch, de gewijzigde paden en de inhoud vanuit je tweede terminaltab.

```text
git branch --show-current
git status --short
git diff HEAD
```

Verwacht `agent/open-punten` en alleen een wijziging aan `openPunten.md`. Lees het besluit en controleer datum, tijd en lokaal. Als het klopt, laat je de agent alleen `openPunten.md` klaarzetten met `git add -- openPunten.md`. Controleer `git diff --cached --name-only` en `git diff --cached`. Geef daarna de lokale commit vrij met bijvoorbeeld de boodschap `Actualiseer afspraak voor demo-oefening`.

**Controlepunt.** `git status --short` geeft geen uitvoer. Met `git log --oneline main..HEAD` zie je de nieuwe commit; met `git diff main...HEAD` zie je wat de branch toevoegt. Als de agent niet in `.git` mag schrijven, voer je de gecontroleerde branch-, staging- of commitopdracht zelf uit. Bij een geblokkeerde branchopdracht is dat `git switch -c agent/open-punten`; controleer de branch voor je de agent laat bewerken.

## 3. Geef push en concept-pull-request apart vrij · 12 min

Wil je demonstreren hoe de agent met een eigen tijdelijk token GitHub-verzoeken doet, gebruik dan de [tokenroute met bescherming van `main`](githubToegang.md). Bereid die GitHub-instellingen vóór de les voor. De stappen hieronder gebruiken je gewone GitHub CLI-aanmelding.

Controleer in je eigen terminal opnieuw de actieve GitHub-gebruiker, `git remote -v`, `git branch --show-current` en `git diff main...HEAD`. Vraag de agent eerst de voorgestelde PR-titel, beschrijving en publicatiecommando’s te tonen. In de beschrijving staan het issuenummer, het gewijzigde bestand en je echte broncontrole. Laat de agent wachten. Je kunt onderstaande commando’s als maatstaf gebruiken. Vervang `EIGENAAR/REPO` en `ISSUENUMMER` vóór gebruik.

```text
git push -u origin agent/open-punten
gh pr create --repo EIGENAAR/REPO --base main --head agent/open-punten --draft --title "Actualiseer afspraak voor demo-oefening" --body "Refs #ISSUENUMMER. Werkt de demo-afspraak in openPunten.md bij. Datum, tijd en lokaal zijn gecontroleerd tegen projectBesluit.md."
```

1. Vraag de agent eerst alleen de gecontroleerde **push** uit te voeren. Controleer het commando, de branch en de remote als de tool om toestemming vraagt.
2. Geef pas na een geslaagde push het maken van de **concept-pull-request** vrij. Controleer in het commando de repo, basisbranch, bronbranch, titel en inhoud. Wijs een afwijkend of gecombineerd verzoek af en laat de agent de afzonderlijke opdracht opnieuw tonen.
3. Als een actie geblokkeerd wordt of er geen afzonderlijke toestemmingsvraag mogelijk is, laat je de agent stoppen vóór uitvoering. Voer de gecontroleerde handeling zelf uit als die route door de opleiding is toegestaan en je account de nodige rechten heeft.

**Beslisvraag.** De agent stelt voor naar `main` te pushen. Welk onderdeel van het voorstel weiger je en welk doel zou je wél vrijgeven? Beantwoord dit zonder het verkeerde commando uit te voeren.

**Controlepunt.** Open de teruggegeven PR-link. Kijk op GitHub of het een **draft** is, met `agent/open-punten` als bronbranch en `main` als basis. Onder **Files changed** zie je alleen de gecontroleerde rij in `openPunten.md`. De wijziging staat online op de werkbranch. Samenvoegen gebeurt pas in stap 4. [GitHub CLI · gh pr create](https://cli.github.com/manual/gh_pr_create) · [GitHub · Pull requests](https://docs.github.com/en/pull-requests/reference/pull-requests)

## 4. Review in duo’s en controleer de tweede commit · 18 min

1. Open elkaars PR via de gedeelde link, of bekijk beide PR’s samen op het scherm van de auteur. Controleer bij elke PR de diff tegen het issue en `projectBesluit.md`. Kijk ook of de rij over de volgorde identiek bleef. Werk je zelfstandig, doe dan een tweede leesronde met [de reviewcriteria](referentie/githubVoorbeeld.md#review-en-verwachte-correctie).
2. Geef één concrete opmerking bij de rij die werd aangepast. Als de eerste inhoud al klopt, vraag om de bestandsnaam in de bronkolom om te zetten in een aanklikbare relatieve Markdown-link. Bij toegang tot de repo kan de reviewer die opmerking onder **Files changed** plaatsen. Anders geeft die ze mondeling of noteer je ze lokaal.
3. Geef die opmerking zelf aan je lokale agent. Laat hem op **dezelfde branch** aanpassen en wachten. Controleer de nieuwe diff, test de link en laat alleen het doelbestand stagen en committen. Laat de agent, na jouw aparte vrijgave, opnieuw `git push origin agent/open-punten` uitvoeren of voer dat commando zelf uit.
4. Heropen de bestaande PR. Onder **Commits** zie je een tweede commit en onder **Files changed** de bijgewerkte totaalwijziging. Beslis met je reviewer of de PR klaar is om te mergen. Wil je de wijziging opnemen en mag je dat in de oefenrepo, zet de PR als mens op **Ready for review** en merge na een laatste controle. Als je de wijziging niet aanvaardt, motiveer waarom en sluit de PR. Bij ontbrekende mergebevoegdheid laat je je besluit als toelichting achter.

**Controlepunt.** Je kunt de eerste diff, de opmerking en de uiteindelijke diff aantonen. Leg uit welke stap lokaal bleef, wanneer de branch online kwam en wie het besluit over opname nam.

## 5. Noteer je bewijs · 5 min

Bewaar je GitHub-procesbewijs in een apart lokaal bestand buiten de oefenrepo en de vault. Noteer je issue of voorbeeldissue, de bron- en basisbranch, de PR-link als de beoordelaar toegang heeft of een kort fragment van de diff, de reviewopmerking en je besluit. Noteer welke externe actie de agent uitvoerde en welke je zelf uitvoerde. Laat accountdetails uit `gh auth status` weg. Open voor [Ch8](../Ch8/leerpad.md) opnieuw de oefenvault en controleer met `git status --short` of die schoon is.

## Oefenen zonder live toegang

- **Zonder agent, met GitHub.** Gebruik het [voorbeeld](referentie/githubVoorbeeld.md) als agentvoorstel en voer de lokale Git-stappen, push en PR zelf uit. Beoordeel eerst iedere stap afzonderlijk. Noteer dat je de agentbediening niet live hebt geoefend.
- **Zonder GitHub of schrijftoegang.** Kopieer de twee bestanden zoals bij de voorbereiding. Voer de lokale commando’s tot en met het eerste checkpoint uit. Sla `git remote add` en alle online commando’s over. Gebruik het [voorbeeldissue en oefendiff](referentie/githubVoorbeeld.md) om beide commits te maken, desnoods met een lokale agent. Vergelijk je einddiff met de [voorbeeld-PR](referentie/githubVoorbeeld.md#voorbeeld-pull-request). Schrijf welke push- en PR-opdracht je zou vrijgeven en motiveer je beslissing. Rapporteer alleen wat je lokaal hebt uitgevoerd.

Voer je het lokale deel zelf uit, maak dan eerst de branch met `git switch -c agent/open-punten`. Gebruik de eerste oefendiff om de oude rij in `openPunten.md` te vervangen. Voer onderstaande controles uit. Herhaal ze met de tweede oefendiff en een nieuwe commitboodschap. Heb je GitHub-toegang, publiceer dan pas na de eerste commit volgens stap 3 en push de tweede commit naar dezelfde branch na de review.

```text
git status --short
git diff HEAD
git add -- openPunten.md
git diff --cached --name-only
git diff --cached
git commit -m "Actualiseer afspraak voor demo-oefening"
```

## Als een stap vastloopt

| Situatie | Wat doe je? |
| --- | --- |
| `gh auth status` toont een ander account of de remote wijkt af. | Stop vóór de push. Meld je zelf aan met het juiste account en controleer de verwachte URL. Laat de agent geen account- of remoteconfiguratie wijzigen. |
| Git vraagt opnieuw om HTTPS-aanmelding terwijl `gh` goed is aangemeld. | Controleer zelf de actieve gebruiker en volg zo nodig [gh auth setup-git](https://cli.github.com/manual/gh_auth_setup-git) om Git met je bestaande GitHub CLI-aanmelding te laten werken. |
| Er staan onverwachte wijzigingen of de agent zit op de verkeerde branch. | Stop vóór staging of publicatie. Bekijk `git status --short` en `git diff HEAD`. Hervat vanuit een schone oefenkopie als je de wijzigingen niet kunt verklaren. |
| De push slaagt, maar het openen van de PR geeft een fout. | Bekijk de werkbranch en **Pull requests** in de bedoelde repo. Als de PR al bestaat, open die. Herhaal alleen de ontbrekende stap. |
| GitHub meldt een geweigerde push of een niet-snelle update. | Controleer het account, de rechten en de branch. Gebruik voor deze oefening zo nodig een verse, lege oefenrepo. Forceer de push niet. |
