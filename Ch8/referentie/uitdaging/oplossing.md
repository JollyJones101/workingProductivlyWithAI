# Oplossing · uitdaging Ch8

Referentie voor de docent en voor wie de oefenroute volgde met [`agentAntwoord.md`](../../startbestanden/uitdaging/agentAntwoord.md).

## De vier fouten

| Fout in het antwoord | Welke regel breekt het? | Waar staat die regel? |
| --- | --- | --- |
| De taken staan in een nieuw bestand `takenProject.md`, niet in `bord.md`. | «Gebruik altijd `bord.md` en maak geen tweede bord of takenlijst aan.» | Lokaal, vault-`AGENTS.md` |
| De agent wijzigde de bron `lesnotitiesProject.md`. | «Wijzig geen bestanden die de opdracht niet noemt.» | Gedeeld |
| De Arduino IDE krijgt een deadline (16 december) die niet in de bron staat. | «Neem een deadline alleen over als de bron die bij de taak vermeldt. Schrijf anders `deadline niet vermeld`.» | Lokaal |
| Het antwoord en de taken zijn in het Engels. | Nog geen regel in de template. | Schrijf er een bij (zie hieronder). |

Heeft een student in stap 3 al een taalregel toegevoegd, dan breken alle vier de fouten een regel. Dan schrijft die student een regel die het nog concreter maakt, bijvoorbeeld over de kop waaronder nieuwe taken komen.

## Een goede nieuwe regel

```markdown
- Schrijf antwoorden en nieuwe taken in het Nederlands, ook als de opdracht kort is.
```

Testbaar: je ziet in de diff meteen of een taak in een andere taal staat.

## Verwacht resultaat bij de echte route

- `git status --short` toont alleen ` M bord.md`.
- De drie taken staan onder `## Te doen`, zoals in [`bord.md`](bord.md).
- De kick-off is een afspraak, geen taak. De eindpresentatie krijgt geen datum.
