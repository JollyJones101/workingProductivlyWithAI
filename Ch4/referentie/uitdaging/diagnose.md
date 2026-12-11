# Uitdaging · uitgewerkte diagnose

Oplossing bij [`startbestanden/uitdaging/vierSporen.md`](../../startbestanden/uitdaging/vierSporen.md). Kijk pas als je zelf klaar bent.

| Spoor | Onderdeel | Waarom | Wat verander je? |
| --- | --- | --- | --- |
| C · Labo 2 | **Agent** | De tool deed wat gevraagd was en gaf een treffer. De lus besliste na één treffer dat ze klaar was. Het nieuwere bericht van 10 december werd nooit gelezen. | Vraag in de opdracht om alle treffers te lezen en het nieuwste docentbericht te gebruiken. Juist antwoord: E2.12, bron `2026-12-10-docent.md`. |
| D · To-do afvinken | **Harnas** | «Wijzig geen bestanden» is tekst in de context. Een model kan die tekst negeren. Alleen het harnas kan schrijven echt verhinderen, en het stond schrijven zonder goedkeuring toe. | Zet de sessie in leesmodus, of laat het harnas goedkeuring vragen voor elke wijziging. Herstel `To-do.md` met Git (Ch3). |
| E · «Wanneer moet ik er zijn?» | **Opdracht** | Alles werkte en het antwoord klopt met de bron. Het beantwoordt alleen een andere vraag dan de student bedoelde. | Noem de afspraak: «Waar en wanneer is labo 2?» |
| F · Zonder bronzin | **Context** | De tool las de volledige notitie. Maar de skill zat niet in de context, dus het model kreeg de aanpak «citeer de bronzin, geef begin- en einduur» niet mee. Het antwoord is juist maar onvolledig en niet controleerbaar. | Zet de skill terug in de vault zodat het harnas ze laadt, of zet «citeer de letterlijke bronzin» zelf in de opdracht. |

## De twee fouten in Noors diagnose

1. **Spoor D:** Noor wijst het model aan. Maar een instructie in de opdracht is geen grens. Een vetgedrukte zin helpt misschien, maar het harnas had schrijven nooit mogen toelaten. Het juiste onderdeel is het **harnas**.
2. **Spoor F:** Noor wijst de tool aan. Maar de tool gaf de volledige notitie terug. Wat ontbrak, was de skill in de **context**.

Noors diagnose van spoor C en E klopt.

## Wat je hieruit meeneemt

- Een antwoord kan juist zijn en toch fout lopen (spoor E), of juist en onvolledig (spoor F). Vergelijk altijd met wat je vroeg.
- «Het model negeerde mijn instructie» is vaak een harnasprobleem. Wat echt niet mag, zet je in de rechten, niet in de opdracht.
- Kijk eerst naar de opdracht en de context. Het model is pas je laatste verdachte.
