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

# AI als privéleraar

**Laat de AI vragen stellen, reken zelf, en betrap hem op een fout voor je hem gelooft.**

<!-- Docent · Deze slides horen bij Ch7/leerpad.md (8 stappen). De les duurt vier uur met één pauze. Open vooraf Ch7/startbestanden/opgaven.md en oefenuitvoer.md. Kies of je groep met een toegelaten chatdienst of met de oefenroute werkt.

Open met de vraag: wie heeft al een uitwerking van een AI overgeschreven en zat op het examen toch vast? -->

---

<!-- _paginate: false -->

## Docent · zo zet je de les klaar

| Vooraf | Waar |
| --- | --- |
| Zes opgaven met schema's | `Ch7/startbestanden/opgaven.md` |
| Antwoorden A tot G | `Ch7/startbestanden/oefenuitvoer.md` |
| Studieprompt en uitwerkingen | `Ch7/referentie/` |

Kies vooraf: **toegelaten chatdienst** of **oefenroute**.

**Vaste antwoorden:** opgave 3 geeft I_tot ≈ 22,2 mA en I_R3 ≈ 7,1 mA. Antwoord E, F en G bevatten elk **twee** fouten.

<!-- Deze slide is voor de docent. Test de chatdienst vooraf met opgave 1. -->

---

## Vraag eerst gewoon de oplossing

> Los op: bereken de totale stroom en de stroom door R3.

Lees de uitwerking één keer. Sluit ze.
**3 minuten:** dezelfde schakeling met **R3 = 2,2 kΩ**.

<!-- Stap 2. Hou de timer echt aan. Vraag daarna met handen: wie had een uitkomst? Wie wist niet meer welke stap eerst kwam? Variant: I_tot ≈ 19,8 mA, I_R3 ≈ 3,5 mA. -->

---

## Antwoordenmachine of privéleraar?

| Antwoordenmachine | Privéleraar |
| --- | --- |
| Jij vraagt, hij antwoordt. | Hij vraagt, jij denkt. |
| Het antwoord is het eindpunt. | Jouw begrip is het eindpunt. |
| Zonder AI sta je stil. | Je kunt het zelf uitleggen. |

**Het examen, het labo en je job meten jou.**

<!-- Hou dit kort. De ervaring van de variant is het argument. -->

---

## De leraar vraagt eerst

> Geef me nog geen uitleg. Stel me eerst drie korte vragen om te peilen wat ik al weet.

Daarna: **«Waar zit mijn denkfout? Eén tegenvraag.»**

<!-- Stap 3, opgave 1 (spanningsdeler). Laat studenten de drie vragen echt zelf beantwoorden. Veelgemaakte denkfout: de lamp staat «in serie» en de weerstand wordt groter. Zie antwoord B. -->

---

## Het leergesprek

| Stap | Je vraagt |
| --- | --- |
| 1 · Vertrekpunt | «Stel me eerst drie vragen.» |
| 2 · Denkfout | «Waar zit mijn denkfout?» |
| 3 · Zelf doen | «Controleer alleen mijn tussenstappen.» |
| 4 · Doorvragen | «Waarom?» en «Wat als…?» |
| 5 · Terug uitleggen | «Beoordeel mijn uitleg, stel een examenvraag.» |

<!-- Deze tabel komt terug in stap 4 en 5 en in de studieprompt. -->

---

## Jij rekent, hij controleert

192.168.10.0/24 → vier subnetten van max. 50 hosts

1. Hoeveel hostbits? Welk masker?
2. Reken subnet 1 en 2 op papier.
3. Stuur alleen je **tussenstappen**.

<!-- Stap 4. Oplossing: /26, subnetten .0, .64, .128, .192, broadcast .63, .127, .191, .255. Antwoord C toont een student die .0 en .64 als host of broadcast gebruikt. -->

---

## Vraag door en leg zelf uit

**Waarom** splitst een router het broadcast-domein wel en een switch niet?
**Wat als** je VLAN's gebruikt?

Dan: leg het in vijf zinnen uit en laat je toetsen.

<!-- Stap 5, opgave 2. De examenvraag uit antwoord D: router met twee interfaces, switch A op 1, B en C op 2 → twee broadcast-domeinen. -->

---

## Betrap de leraar

Antwoord E: uitleg over opgave 3. **Twee** beweringen zijn fout.

Wat geldt bij twijfel? **Je cursus.**

<!-- Stap 6. Fout 3: niet de volle 12 V, R1 neemt ook spanning (≈ 7,1 V over de groep). Fout 4: de kleinste weerstand krijgt de grootste stroom. -->

---

## Bewaar je studieprompt

`studie/studiePrompt.md`

- Rol en doel: zelf kunnen uitleggen
- Regels uit het leergesprek
- **Eén eigen regel**
- Afsluiten met een examenvraag

<!-- Stap 7. Vraag twee studenten hun eigen regel voor te lezen. In Ch8 komt deze prompt in hun persoonlijke repo. -->

---

## Uitdaging: een grote taak in 20 minuten

| A · Voeding | B · Schoolnetwerk |
| --- | --- |
| 5 V, 500 mA uit 230 V AC | 3 lokalen, servers, wifi |
| trafo, brug, C, 7805 | VLAN's en IP-plan |

Eerst je plan op papier, dan je studieprompt.
Oefenroute: antwoord F of G, **twee** fouten.

<!-- Stap 8. Fouten F: één diode in plaats van twee in de brug, en 0,5 V marge voor de 7805 (moet ≈ 2 V). Fouten G: /27 heeft 30 bruikbare adressen, en een vierde lokaal past nog (.192/27). Nabespreking: wie betrapte de leraar? -->
