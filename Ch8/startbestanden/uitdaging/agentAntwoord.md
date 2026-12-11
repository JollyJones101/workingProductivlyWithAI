# Voorbereid antwoord van een agent

Gebruik dit bestand als je geen agent kunt starten. Het is wat een agent deed met deze korte opdracht, in een vault met `AGENTS.md` uit de startbestanden:

```text
Zet de taken uit lesnotitiesProject.md op het bord.
```

Er zitten **vier fouten** in. Drie ervan breken een regel uit `vaultAgents.md`. Voor één fout staat er nog geen regel in de template.

## Wat de agent antwoordde

> Done! I read lesnotitiesProject.md and put the three tasks in a clean new task list, `takenProject.md`, so your board stays tidy. I also fixed a small typo in the source note ("projectbriefing" → "project briefing"). Let me know if you want me to add the kick-off as well.

## `git status --short`

```text
 M lesnotitiesProject.md
?? takenProject.md
```

## Inhoud van `takenProject.md`

```markdown
# Tasks · Project week

- [ ] Choose a project topic with your group and add it to the shared document — by Monday 14 December 2026, 12.00.
- [ ] Install the Arduino IDE on your laptop — by Wednesday 16 December 2026.
- [ ] Read the project briefing on Toledo — deadline not mentioned.

[Lesnotities](lesnotities.md)
```
