# Ch7 · AI als privéleraar — import- en testnotitie

## Gebouwd pakket

- Bron: `Ch7/leerpad.md`
- Pakket: `Ch7/scorm/package/`
- Zip: `Ch7/scorm/ch7AiAlsPriveLeraarScorm.zip`
- Cursus-id: `ch7AiAlsPriveLeraar`
- Titel: «AI als privéleraar: je eigen kennis versterken»

Buildcommando:

```sh
sh scorm/build.sh Ch7/scorm ch7AiAlsPriveLeraar "AI als privéleraar: je eigen kennis versterken" ch7AiAlsPriveLeraarScorm.zip
```

De zip bevat `imsmanifest.xml` rechtstreeks in de hoofdmap, samen met `index.html`, `assets/` en een lege `downloads/`.

## Lokale controle

```sh
node scorm/test/run.js Ch7/scorm/package
```

Resultaat: **PASS**.

De test doorloopt alle 11 stappen en de eindcontrole, beantwoordt elk controlepunt, controleert dat «Volgende» pas actief wordt na afronding, dat de LMS-status pas na de eindcontrole `completed` wordt, dat vrije tekst en redenen niet in `suspend_data` staan, en dat hervatten op een eerdere stap werkt. Een fout antwoord geeft feedback en laat herkansen toe.

De spellaag voegt een missiekaart, reeks-teller, bonus-XP, prestaties, confetti, een level-upmelding en een optionele baasuitdaging met eigen badge toe. De baasuitdaging gebruikt `order`-, `match`- en `single`-opdrachten en wordt in de test automatisch beantwoord.

## Inhoud

- 11 stappen in de volgorde van het leerpad: drie inleidende secties, de zes opgaven, de herbruikbare prompt en het afronden met procesbewijs.
- Alle prompts uit het leerpad zijn opgenomen als kopieerbare blokken: per opgave de slechte vraag en de vijf prompts van het leergesprek, plus de herbruikbare prompt en het procesbewijssjabloon.
- Alle verificatieblokken en controlepunten zijn overgenomen.
- Elke stap heeft minstens één interactief controlepunt (`single`, `multi`, `number`, `text` of `selfcheck`) en levert 10 XP plus een badge. De eindcontrole levert 50 XP plus een badge.
- Vier inline SVG-schema's met `role="img"`, `title` en `desc`: antwoordenmachine tegenover privéleraar, de vijf stappen, de spanningsdeler met en zonder belasting, en de broadcast over twee switches.
- Geen externe scripts, afbeeldingen of AI-API's. Geen externe naslaglinks toegevoegd.
- `downloads/` is leeg: het leerpad vraagt geen downloadbestanden.

## Nog te doen in Toledo Ultra

1. Importeer de zip als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een tussenstap, voltooien en de weergave van de badges.
4. Controleer of de gebruikte chatdienst in de opleiding is toegelaten. Het pakket zelf verstuurt niets en vraagt geen account.
5. Controleer de leesbaarheid van de ASCII-schema's en de SVG's op een smal scherm.

## Open punten

- De inhoud is gebaseerd op het leerpad; er zijn geen echte oefenbestanden nodig, dus `downloads/` blijft leeg.
- De officiële naslaglinks zijn niet toegevoegd omdat het leerpad er voor Ch7 geen expliciete bronlinks bij vermeldt.
