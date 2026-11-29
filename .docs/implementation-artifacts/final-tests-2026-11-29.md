# Avsluttende lokale tester – 29.11.2026

Utført etter «kan du gjøre testingene», mot kodeversjon `1b5474a` på Windows.
Ingen applikasjonskode eller produksjonskonfigurasjon ble endret.

## Resultater

| Kjøring | Resultat | Avgrenset dekning |
| --- | --- | --- |
| `python -m pytest tests/test_auth.py tests/test_pdf_probe.py -q` | 215 bestått, 1 hoppet over | Innlogging, bekreftelse/passordgjenoppretting, feil nettleser, utløp, replay, overlapp, feil identitet og PDF-uttak/ressursgrenser. Provideradaptere/SDK-transport er simulerte. |
| `node tests/browser-auth.cjs` | 33 bestått | Reelle lokale HTTP-ruter og nettleser med testleverandør: lenkebinding/replay, recovery, sikre feilmeldinger, tidsavbrudd, sene svar, utlogging og fokus. |
| Lokal engangskjøring `run-browser.cjs` | 11 bestått | Ekstra lysbilde-PDF, fire PDF-avvisninger, gjenoppretting etter feil, faktisk zoom på200/400 %, læringsfaner/svar/bibliotek og opprydding ved utlogging. |

Den hoppede Python-testen gjelder avvisning på en annen plattform og er
uttrykkelig hoppet over på Windows. Én eksisterende deprecation-advarsel
gjaldt Starlette TestClient/httpx. Ingen testfeil i de endelige kjøringene.
De tre radene tilsvarer259 beståtte tester/scenarier; tidligere resultater
fra21.11 er ikke talt på nytt her.

## Ekstra PDF

Det fantes bare de to allerede prøvde PDF-ene under `C:\IBE160\Oppgave`.
Et nytt, syntetisk lysbildeeksempel ble derfor laget med ReportLab:
tre liggende sider, to tekstspalter på side1, en ren bildeside2 og tekst på side3.
Alle tre sidene ble gjengitt med PDFium og visuelt kontrollert før prøven.

- 9703 byte; SHA256 `e570168ddc54c25cbe0c1668232dfb1cda562493f33890b0a3641b5a73489127`.
-330 uttatte tegn; fysiske sider1 og3 ble bevart, side2 registrert som ulesbar.
- Kjent tekst fra begge spaltene, norske tegn og side3 samsvarte med en
  separat innholdsfasit etter normalisering av blanktegn. API og grensesnitt
  viste identisk tekst. Spaltene fremkommer som løpende tekst.
- Grensesnittet varslet delvis dekning og at bilder/tabeller/figurer ikke
  tolkes. Informasjonen ved filfeltet opplyste at OCR ikke finnes.
- Skadet, ren bilde-, kryptert og41-siders PDF ble alle avvist helt med
  riktig feilkode, synlig feilmelding/fokus og uten gammel forhåndsvisning.
- Gyldig PDF fungerte igjen etter feil. PDF-delen brukte0 modellkall.

Dette er et ekstra kontrollert oppsett, ikke en ny ekte kursfil eller en
garanti for vilkårlige flerspalte-/lysbildeoppsett. Den tidligere
[ekte PDF-prøven](pdf-acceptance-2026-11-21.md) beholder sin daterte avgrensning.

## Faktisk nettleserzoom

Et separat midlertidig Chromium-profilområde og en lokal testutvidelse
brukte `chrome.tabs.setZoom`, kontrollert med `getZoom`. Dette er nettleserzoom;
sidens CSS-zoom forble1 og `visualViewport.scale` forble1.
Fremgangsmåten følger [Playwrights utvidelsesstøtte](https://playwright.dev/docs/chrome-extensions)
og [Chromes zoom-API](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom).
Brukerens Firefox-vindu og profiler ble ikke styrt.

| Nettleserzoom | Visningsbredde i CSS-piksler | Dokumentbredde | devicePixelRatio |
| --- | --- | --- | --- |
|100 % |1258 |1258 |1 |
|200 % |629 |629 |2 |
|400 % |314 |314 |4 |

Chromium158.0.8127.18 ble installert i Playwrights lokale nettlesercache for
denne prøven. Midlertidig profil med testutvidelse ble lukket etterpå.
Prosjektets avhengighets- og låsefiler er uendret.

Ved200/400 % bestod kontroll av PDF-visning, Enter på Kontrollér materiale,
fokus på resultatoverskrift, piltaster mellom læringsfaner, visning av svar,
Neste med skjult svar og åpning/tilbake fra lagret bibliotek med riktig fokus.
Ingen vannrett dokumentoverflyt i de kontrollerte tilstandene. Skjermbilder
av PDF/tekst, flashcards og bibliotek ved400 % ble visuelt kontrollert:
tekst og knapper var leselige og fokusomriss synlig. Vanlig loddrett rulling
er nødvendig. Zoomen ble satt tilbake til100 % før utlogging.

Læringsvisningen brukte én syntetisk modellrespons, og lagringen var i minnet.
Zoom/fanebytte/bibliotek brukte ingen ekstra modellrespons. Ingen ekte
KI-/e-postkall,0 eksterne nettleserforespørsler og0 JavaScript-feil i denne
engangskjøringen. Ingen offentlig appomstart eller providerendring.

## Sporbarhet og begrensninger

Rålogger, testutvidelse, engangsskript, syntetiske PDF-er, tekstfasit,
JSON-målinger og skjermbilder ligger lokalt under ignorert
`test-results/final-tests-2026-11-29/`. De eksisterende Python-/auth-suitene
er versjonerte og kan kjøres med kommandoene i tabellen fra repoets miljø.
ReportLab/PDFium/Pillow ble brukt gjennom et separat `uv --no-project`-miljø.

Testhjelperen måtte korrigeres før endelig kjøring: OCR-informasjonen står
ved filfeltet,400 % returneres som3.9999999999999996, og fullsideklipping i
Playwright ga beskårne bilder ved nettleserzoom. Endelig kontroll bruker
toleranse for flyttall og hele nettleserens visningsflate uten CSS-klipp.
Tidligere hjelpersvikt er bevart i rålogger og regnes ikke som appfeil eller
ekstra beståtte tester. Bare siste vellykkede11-scenariokjøring telles.

Faktisk e-postlevering, maler og negative lenketilfeller mot den offentlige
leverandøren er ikke prøvd på nytt. Lokale negative tester erstatter ikke
disse. Ingen ny fysisk mobiltest, ny databaseisolasjon eller full restore- og
retensjonskontroll. Innlogget skjermleseropplesning er bevisst utelatt etter
studentens beslutning21.11; full WCAG-akseptanse hevdes ikke.
