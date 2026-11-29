# Brukskontroll av innlogget arbeidsområde – 21.11.2026

## Resultat og avgrensning

54 automatiserte kontrollpunkter bestod på Windows mot kodeversjon
`3071e4e` uten endring av applikasjonskode. Testene kjørte egne lokale
testservere med syntetisk autentisering, lagring og modelladapter.
Den offentlige appen og dens kontoer, e-postkvote og modellbudsjett ble ikke brukt.
Dette er avgrenset funksjons- og visningsevidens, ikke full WCAG-akseptanse.

## Brukerbekreftet på PC før automatiseringen

Studenten svarte bekreftende på disse guidede kontrollene i den innloggede appen:

- Tab/Enter til Mine dokumenter og åpning av Synk-testen, med synlig fokus.
- Piltaster mellom læringsfaner, Tab/Enter for svar/kilde og Neste med skjult svar.
- Vis/rediger → Ny økt → tom tekst → Kontroller materiale, med feilmelding og fokus.

Studenten ba deretter agenten utføre testene. Retting til gyldig tekst nedenfor
er derfor automatisert evidens, ikke en ny brukerbekreftelse av den offentlige appen.

## Automatisert kontroll

| Kjøring | Resultat | Omfang |
| --- | --- | --- |
| `node tests/browser-sources.cjs` | 28/28 | Kilder/PDF, feil og nytt forsøk, bevaring av utkast/innstillinger, forsinkede svar, generering med syntetisk modell, læringsvisning, tastatur, 320 px og 200 % CSS-layout. |
| `node tests/browser-library.cjs` | 21/21 | Tomt bibliotek/fokus, åpning og erstatning, feil/nytt forsøk, gjenåpning/posisjoner/skjulte svar uten ny modellbruk, mobil layout og sene svar etter utlogging. |
| Lokal engangskontroll `keyboard-recovery.cjs` | 5/5 | Tom tekst og retting med tastatur, fokus/feilrolle, eksakt avsnittsvisning, to smale visninger og fravær av modellbruk/eksterne nettleserforespørsler/JavaScript-feil. |

Den fokuserte kontrollen brukte Chromium-motor 158.0.4370.33 og denne teksten:

> Aktiv gjenhenting betyr å forsøke å huske kunnskap uten å se på svaret.
>
> Korte økter med repetisjon kan fordeles over flere dager.

Fra tomt arbeidsområde ble felter/knapper nådd med Tab og aktivert med Enter.
Tom tekst viste «Materialet har ingen lesbar tekst. OCR er ikke tilgjengelig.»;
`source-error` fikk fokus og hadde `role="alert"`. Ingen forhåndsvisning ble vist.
Etter innsetting av teksten med tastaturet og ny kontroll forsvant feilen,
begge avsnittene ble bevart ordrett, og `source-preview-heading` fikk fokus.

Ved 320 px bredde og ved 640 px med CSS `zoom: 2` var dokumentets bredde
ikke større enn visningsbredden. Skjermbilder av feil, 320 px og forstørret
visning ble visuelt kontrollert: tekst og knapper brøt over flere linjer uten
synlig avkutting i disse tilstandene. CSS-zoom er ikke en faktisk prøve av
nettleserens zoomfunksjon. Fokusomriss var synlig på feilen og resultatoverskriften.

Den fokuserte kjøringen hadde 0 modellkall, 0 reserverte modellmikrodollar,
0 eksterne nettleserforespørsler og 0 JavaScript-feil. De to større suitene
brukte syntetiske modellkall; ingen av kjøringene brukte en ekte modellleverandør.

## Sporbarhet og gjenstående kontroll

Rålogger, JSON-resultat, engangsskript og skjermbilder ligger lokalt i den
ignorerte mappen `test-results/usability-logged-in-2026-11-21/`.
De to versjonerte suitene kan kjøres med kommandoene i tabellen.
Første parallelle kjørings returtekst gikk tapt i verktøyvisningen; suitene
ble derfor kjørt på nytt med lagret stdout/stderr. Tallene ovenfor gjelder
de lagrede, vellykkede kjøringene og teller ikke første forsøk dobbelt.

Studenten valgte21.11 å utelate skjermleseropplesning i innlogget arbeidsområde.
Den er uprøvd og ikke lenger en planlagt test. Faktisk nettleserzoom ble senere
kontrollert200/400 % i Chromium; se [oppfølging29.11](final-tests-2026-11-29.md).
Tidligere [Narrator-kontroll](screen-reader-check-2026-11-19.md)
gjaldt demoen. Ingen ny fysisk mobiltest, full tilgjengelighetsrevisjon eller
ny direkte kontroll av databaseisolasjon er utført her. Ingen feil som krevde
kodeendring ble funnet innenfor denne testens omfang.
