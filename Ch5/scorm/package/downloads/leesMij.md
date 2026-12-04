# Startbestanden en toegang voor Ch5

Gebruik de fictieve oefenvault `miniVaultOefening` uit Ch2 en het Git-checkpoint uit Ch3. Deze bestanden horen bij het [leerpad](../leerpad.md).

| Bestand | Gebruik |
| --- | --- |
| [`testbestandCh5.md`](testbestandCh5.md) | Kopieer in week 8 naar de vault en commit het als herstelpunt. |
| [`wegwerpmap`](wegwerpmap/) | Kopieer in week 7 apart en open de map als eigen editorproject voor de brondata-oefening. |
| [`voorbeeldSessie.md`](voorbeeldSessie.md) | Lokale oefenroute als je koppeling, lesaccount of agentmodus ontbreekt. |

## Codex CLI in de geïntegreerde terminal

Deze uitwijkroute werkt vanuit de geïntegreerde terminal van VS Code of Zed. Gebruik de goedgekeurde versie en het lesaccount. Volg de officiële installatie- en aanmeldinstructies voordat je een oefenbestand aan de agent meegeeft. [OpenAI · Codex CLI](https://learn.chatgpt.com/docs/codex/cli) · [OpenAI · Aanmelden](https://learn.chatgpt.com/docs/auth)

Controleer de map, de versie en de aanmelding:

```text
git rev-parse --show-toplevel
codex --version
codex login status
```

Voor de aparte map met brondata controleer je het pad via de terminal uit Ch2. Die map heeft geen Git-repo nodig.

Start leesgericht en houd escalatie uit tijdens de leesoefening:

```text
codex --sandbox read-only --ask-for-approval never
```

Controleer in Codex waar nodig met `/status`. Voor de ene afgesproken schrijfactie sluit je de leessessie en start je vanuit de oefenvault opnieuw met:

```text
codex --sandbox workspace-write --ask-for-approval on-request -c approvals_reviewer=user
```

Je geeft de gecontroleerde schrijfopdracht pas in die nieuwe sessie. `on-request` belooft geen bevestiging voor wijzigingen die de sandbox al toestaat. De configuratie stuurt een eventueel goedkeuringsverzoek naar jou. Controleer de actieve instellingen bij beheerde lesaccounts. Gebruik de voorbeeldsessie als een vereiste installatie, account of begrenzing ontbreekt. [OpenAI · Sandbox en goedkeuringsmodi](https://learn.chatgpt.com/docs/agent-approvals-security#common-sandbox-and-approval-combinations)
