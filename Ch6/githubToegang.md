# Ch6 · Tijdelijk GitHub-token en bescherming van main

Een lokaal gestarte agent kan zelf GitHub-verzoeken doen via `gh`. Gebruik voor deze oefening een tijdelijk **fine-grained personal access token** (PAT) voor de oefenrepo. Het token geeft toegang tot de repo. GitHub bepaalt met branchregels wat er met `main` mag gebeuren. Een instructie in je prompt kan die serverregel niet vervangen.

Volg dit als verdieping bij [de publicatiestap](githubLeerpad.md#3-geef-push-en-concept-pull-request-apart-vrij--12-min). De docent zet de branchbescherming vooraf klaar als studenten zelf geen beheerrechten hebben.

## 1. Bescherm main op GitHub

Zet de twee startbestanden eerst op `main` zoals in het leerpad. Open daarna in de oefenrepo **Settings → Branches** en voeg een branch protection rule toe voor exact `main`.

1. Zet **Require a pull request before merging** aan. Vereis in duo’s één goedkeurende review van iemand met de nodige repo-rechten. Een mondelinge review telt niet als verplichte GitHub-goedkeuring.
2. Zet **Do not allow bypassing the above settings** aan, zodat de regel ook voor de repo-eigenaar geldt. Laat force-pushes en verwijderen van `main` uitgeschakeld. Bewaar de regel en controleer in GitHub dat die op `main` van toepassing is.
3. De agent mag nog steeds een werkbranch pushen en een pull request openen **met `main` als doel**. Een rechtstreekse push **naar `main`** wordt door GitHub geweigerd. Laat studenten de regel aanwijzen en de geslaagde push naar de werkbranch tonen. Laat ze geen foutieve push uitvoeren om de regel te testen.

Op GitHub Free is deze branchbescherming beschikbaar voor publieke repo’s. Gebruik voor private oefenrepo’s een plan dat branchbescherming ondersteunt, of laat de docent de beschermde route demonstreren. Als de opleiding een publieke oefenrepo toestaat, zet er uitsluitend fictieve gegevens in. Zonder actieve branchbescherming oefen je de tokenroute lokaal of kijk je mee met de demo. [GitHub · Beschikbaarheid en werking](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) · [GitHub · Regel aanmaken](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)

**Als ook mergen uitsluitend voor mensen is.** Een PAT gebruikt de GitHub-identiteit die het token aanmaakte. Als die identiteit een goedgekeurde PR mag mergen, kan haar token dat in principe ook. In een organisatie kun je de agent een eigen identiteit geven, bijvoorbeeld via een GitHub App-installatietoken, en op `main` een actieve ruleset instellen met **Restrict updates**. Geef alleen de menselijke maintainerrol of het maintainerteam een uitzondering **For pull requests only**. Neem de agentidentiteit niet op in die lijst. Laat de afzonderlijke regel die een goedgekeurde PR vereist ook gelden. Test deze opstelling met de beoogde rollen vóór je ze gebruikt. [GitHub · Restrict updates](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets#restrict-updates) · [GitHub · Uitzondering alleen via PR](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

## 2. Maak een token met beperkte rechten

Ga in je eigen GitHub-profiel naar **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

| Instelling | Waarde voor de oefening |
| --- | --- |
| Resource owner | De eigenaar van de oefenrepo. Gebruik bij voorkeur je eigen oefenrepo. |
| Repository access | **Only select repositories** → alleen de oefenrepo. |
| Expiration | Kies de kortste passende geldigheid. Trek het token na de oefening in. |
| Repository permissions | **Contents · Read and write** voor Git-pushes. **Pull requests · Read and write** voor het openen van de PR. |

De eigenaar maakt het issue zelf aan in de browser. Voor deze route hoeft het token geen beheer- of workflowrechten te krijgen. Organisatietokens kunnen goedkeuring vereisen. Fine-grained PATs ondersteunen sommige vormen van externe samenwerking niet. Gebruik dan de door de docent ingestelde oefenroute. [GitHub · Fine-grained PAT aanmaken](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token) · [GitHub · Rechten voor het openen van een PR](https://docs.github.com/en/rest/pulls/pulls#create-a-pull-request)

## 3. Geef het token alleen aan de publicatiesessie

Rond het lokale edit- en commitwerk af vóór je het token laadt. Open voor de publicatiestap een aparte terminal in de oefenrepo. Voer het token zelf in met onzichtbare invoer. Plak het uitsluitend bij die invoer, nooit in de agentchat, een bestand, de remote-URL of een commando met het token als argument.

**Bash op macOS, Linux of Windows met Git Bash**

```bash
read -r -s -p 'GitHub-oefentoken: ' GH_TOKEN
printf '\n'
export GH_TOKEN
```

**PowerShell 7.2 of nieuwer**

```powershell
$env:GH_TOKEN = Read-Host -MaskInput 'GitHub-oefentoken'
```

Start Codex CLI of Claude Code daarna vanuit diezelfde terminal met de [toestemmingsinstellingen uit het leerpad](githubLeerpad.md#1-maak-het-issue-en-start-je-lokale-agent--10-min). `gh` gebruikt `GH_TOKEN` met voorrang op bewaarde GitHub CLI-inloggegevens. Een proces dat de variabele meekrijgt kan het token ook uitlezen. Beperk daarom de rechten, de levensduur en de sessie waarin het beschikbaar is. Laat de agent de tokenwaarde niet opvragen of tonen. [GitHub CLI · GH_TOKEN](https://cli.github.com/manual/gh_help_environment)

Controleer de sessie eerst met een **leesverzoek** naar de bedoelde repo. Vervang `EIGENAAR/REPO` door je oefenrepo. Vraag de agent eerst alleen te controleren of de variabele beschikbaar is, met als uitvoer uitsluitend ja of nee. Als ze ontbreekt, stop dan de tokenroute in de agent. Gebruik je eigen terminal als toegestane uitwijkroute. Laat de agent geen bestaande accountgegevens gebruiken om een geweigerde actie opnieuw te proberen.

```text
gh api repos/EIGENAAR/REPO --jq .full_name
```

Als de uitkomst overeenkomt met de bedoelde repo, kan de agent na je afzonderlijke vrijgave deze twee handelingen uitvoeren. Het eerste commando gebruikt voor deze HTTPS-push de GitHub CLI als Git-credentialhelper. Vervang ook `ISSUENUMMER` door het nummer uit het leerpad.

```text
git -c 'credential.helper=' -c 'credential.helper=!gh auth git-credential' push -u origin agent/open-punten
gh pr create --repo EIGENAAR/REPO --base main --head agent/open-punten --draft --title "Actualiseer afspraak voor demo-oefening" --body "Refs #ISSUENUMMER. De afspraak is gecontroleerd tegen projectBesluit.md."
```

Gebruik bij de tweede push opnieuw dezelfde twee `-c`-opties. Beide commando’s gebruiken het token zonder het in de opdrachttekst op te nemen. Stop als de repo, branch of toegangsmodus afwijkt. Een werkend token verleent geen netwerktoestemming in de agent. De aparte vrijgave uit het leerpad blijft gelden. [GitHub CLI · Git-credentialhelper](https://cli.github.com/manual/gh_auth_setup-git) · [GitHub CLI · Concept-PR openen](https://cli.github.com/manual/gh_pr_create)

Sluit de agentsessie na je laatste push. Voer in Bash `unset GH_TOKEN` uit of in PowerShell `Remove-Item Env:GH_TOKEN`, sluit de aparte terminal en trek het oefentoken in via GitHub. Als het token per ongeluk zichtbaar werd, trek het onmiddellijk in.
