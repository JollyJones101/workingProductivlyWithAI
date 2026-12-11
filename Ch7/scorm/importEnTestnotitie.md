# Ch7 · AI als privéleraar — import- en testnotitie

## Gebouwd pakket

- Bron: `Ch7/leerpad.md` (herwerkt volgens `docs/ontwerpregels.md`)
- Pakket: `Ch7/scorm/package/`
- Zip: `Ch7/scorm/ch7AiAlsPriveLeraarScorm.zip`
- Cursus-id: `ch7AiAlsPriveLeraar`
- Titel: «AI als privéleraar: je eigen kennis versterken»

```sh
sh scorm/build.sh Ch7/scorm ch7AiAlsPriveLeraar "AI als privéleraar: je eigen kennis versterken" ch7AiAlsPriveLeraarScorm.zip
node scorm/test/run.js Ch7/scorm/package
```

## Lokale controle

Resultaat: **PASS**. De test doorloopt de 7 stappen, de bonus en de uitdaging, kiest een route, controleert dat «Volgende» pas actief wordt na elk controlepunt, dat de LMS-status pas na de uitdaging `completed` wordt, dat vrije tekst niet in `suspend_data` staat en dat hervatten werkt. Een handmatige blik in Chromium (licht thema, oefenroute) gaf geen consolefouten.

## Inhoud

- 7 stappen en een uitdaging, in de volgorde van het leerpad: studiemap, eerst de oplossing vragen (met variant op tijd), de leraar vraagt eerst, zelf rekenen, doorvragen en terug uitleggen, de leraar betrappen, de studieprompt bewaren. Uitdaging: een grote taak (voeding of schoolnetwerk) in twintig minuten.
- Route bij stap 2: met chatdienst of oefenroute. Op de oefenroute staan antwoorden B, C en D open; op de chatroute staan ze ingeklapt als reserve. Antwoord A staat op beide routes ingeklapt, omdat de student het na één keer lezen moet verbergen.
- Eén tot twee controles per stap, geen terugblikvragen. Geen procesbewijs meer: de student bewaart `studiePrompt.md` (gaat mee naar Ch8) en `uitdaging.md`.
- De uitdaging vraagt de twee fouten in antwoord F én G. Wie één taak koos, doet de andere in twee minuten. De gedeelde test beantwoordt `bucket`-items alleen in de bonus, daarom gebruiken de stappen `multi`.
- Drie SVG-schema's uit de vorige versie hergebruikt: antwoordenmachine tegenover privéleraar, spanningsdeler met belasting (in de oplossing van stap 3) en broadcast over twee switches (in de oplossing van stap 5).
- `downloads/`: `opgaven.md`, `oefenuitvoer.md`, `studiePrompt.md`, `voeding.md`, `schoolnetwerk.md`.

## Nog te doen in Toledo Ultra

1. Importeer de zip als **SCORM 1.2** en kies één SCO/leerobject.
2. Zet voltooiing op basis van de SCORM-status; er is geen score.
3. Test in een proefcursus: start, hervatten op een tussenstap, voltooien en de downloads.
4. Controleer of de gebruikte chatdienst in de opleiding is toegelaten.
5. Controleer de leesbaarheid van de ASCII-schema's op een smal scherm.

## Open punten

- Het aantal wifitoestellen in uitdaging B staat niet in de opgave; de referentie neemt 50 aan.
- De waarden van C1 en C2 rond de 7805 komen uit een typisch datablad; laat een docent ze naast het cursusmateriaal leggen.
