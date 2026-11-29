# Leveransen mot sensorveiledningen – 19.11.2026

## Kilder og avgrensning

**Avklaring29.11:** Studenten presiserte at alt tilgjengelig kravmateriale
allerede er lastet opp. Oppgave-mappen ble kontrollert på nytt: emnebeskrivelse,
del1-sensorveiledning, oppgavebildet og Context engineering-PDF. Vi bruker
disse sammen med faglærertilbakemeldinger og tidligere avtalte omfangsvalg.
Kravgrunnlaget for applikasjon/GitHub er avstemt; flere kravfiler etterspørres
ikke som forutsetning for dette arbeidet. Uoppgitte rapport-/vedleggsformater
beholdes som uavklart rapportarbeid til slutt, uten å dikte opp nye krav.

Studenten viste til `C:\IBE160\Oppgave`. Mappen inneholdt:

- `Sensorveiledning IBE160 - Del 1 applikasjon og prosess.pdf`, s.1–7.
  SHA256: `a0069856666a32e2e5c886fe1c46ade1d666a99bf800bc42b9e20113adc2e509`.
- `Skjermbilde 2026-11-19 180926.png`: oppgavealternativet «AI Study Buddy».

PDF-teksten er lest; skjermbildet er visuelt inspisert. Originalene ligger
utenfor repoet. Dette er en kildebasert avstemming mot eksisterende dokumentasjon,
ikke nye funksjonstester, full kode-/hemmelighetskontroll eller karaktersetting.
PDF-en utfyller en **overordnet sensorveiledning** som ikke lå i mappen.
Den bekrefter del1/applikasjon og prosess70% og refleksjonsrapport30%, men
gir ikke fullstendige form-/innleveringskrav for del2. Rapportmalens3000–5000
ord beholdes som malens forventning, ikke et nytt bekreftet krav fra denne PDF-en.

## Konsekvens for omfanget

**Statusoppdatering21.11:** Den opprinnelige avstemmingen nedenfor er fra19.11.
Senere ble offentlig skoleutprøving aktivert20.11, mobiltilgang brukerbekreftet,
reservekonto valgt og manuell kryptert appbackup/import kontrollert.
README har en leserute for sensor og oppdatert tilgangsbeskrivelse.
Se [publisering og åpne kontroller](hosting-acceptance.md),
[backupresultater](backup-local-4-1.md) og [gjeldende leveransesjekkliste](delivery-checklist-2026-11-19.md).
Senere21.11 er én kort PDF-hovedflyt og toveis fysisk PC/mobil-fremdrift,
uavhengig utlogging og ny innlogging/bevart materiale etter appomstart
brukerbekreftet. Se de daterte rapportene for grenser. Full sluttakseptanse
er fortsatt åpen. Refleksjonsrapporten
avventer studenten etter ønsket21.11.

**Oppfølging29.11:** [Sluttkontroll av README/oppstart/filer](delivery-check-2026-11-29.md)
bestod fra en ny versjonert Windows-kopi med eget Python-/Node-miljø:
859 Python-tester og13 demoscenarier,1 forventet plattformskip. README er
rettet for mappeoversikt, siste resultater og PDF-avhengighet/oppskrift.
Filinventering og begrenset historikkmønsterkontroll bestod; dette er ikke en
full sikkerhetsaudit. Overordnede rapportkrav og refleksjonsrapport er fortsatt åpne.

Oppgavealternativet beskriver en enkel app som lager sammendrag, flashcards og
quiz fra PDF/tekst, med begreper og kilde-/sidereferanser. Innlogging kreves hvis
materiale lagres eller deles. LLM/konfidensialitet, detaljnivå, figurer/tabeller
og lokal behandling/skytjeneste er beslutningspunkter. Eksisterende valg og
begrensninger er beskrevet i [PRD](../planning-artifacts/prds/prd-G79-hansen-2026-09-26/prd.md).

Disse to kildene stiller ikke eksplisitt krav om offentlig hosting, Tailscale
eller automatisk full backup. Sensorveiledningen s.2 beskriver kloning og lokal
oppstart fra README i rent miljø, med veiledende15–20min innsats. Den avtalte
[lokale leveransen](leveranseavgrensning-2026-11-19.md) er derfor en rimelig
prioritering. Dette er vår tolkning av de tilgjengelige kildene; senere godkjente
løfter og eventuelle overordnede krav må også tas med.

**Fast demo er ikke hele appen.** Sensor vurderer kjerneflytene mot godkjent
proposal og README. Egne dokumenter, ekte generering og implementert privat
lagring må ha tydelig oppsett/tilgang og etterprøvbare resultater. Nøkkelfri demo
erstatter ikke denne funksjonaliteten eller beviser at live-kjerneflyten fungerer.

## De sju kriteriene i del1

Vektene under gjelder innenfor del1 og er veiledende. Evidensen er et startpunkt,
ikke en påstand om at alle kriterier er ferdig oppfylt.

| Kriterium | Vekt | Eksisterende grunnlag | Gjenstående leveransearbeid |
| --- | --- | --- | --- |
| Prosess og KI-styring | 30% | [Brief](../planning-artifacts/briefs/brief-G79-hansen-2026-09-26/brief.md), PRD, [arkitektur](../planning-artifacts/architecture/architecture-G79-hansen-2026-11-01/architecture-explained.md), Git-historikk og [beslutnings-/KI-notater](../../.reflection-doc/refleksjonsnotater.md). README har nå leserute fra krav til kode, kontroll og studentens korrigeringer. | Kontroller samsvar med godkjent proposal og endelig leveranse. |
| Funksjonalitet og omfang | 20% | [Kilder/PDF](source-acceptance.md), [generering](generation-acceptance.md), [innholdskontroll](content-evaluation.md), [lagring](save-acceptance.md), [bibliotek](library-acceptance.md), [fremdrift](progress-acceptance.md) og [sletting](deletion-acceptance.md). Kort PDF-flyt, toveis fysisk fremdrift, uavhengig utlogging og gjenåpning etter omstart er brukerbekreftet21.11. | Fullfør gjenværende PDF-/feilflyt og overlever sensorens reservekonto privat. Praktisk listekontroll mellom kontoer er brukerbekreftet21.11. Behold dokumenterte avgrensninger/åpne tilgangsporter. |
| Kvalitetssikring og testing | 15% | README har Python-/nettleserkommandoer; funksjonsnotatene skiller simulerte og reelle kontroller. Konkret statusfeil er rettet i `2494ce9`. | Sluttkontroll av relevante kommandoer og feilinput fra aktuell leveranseversjon. Gjenbruk eldre evidens med dato; ikke kall den en fersk full test. |
| Design og brukeropplevelse | 10% | [Instrumentert brukskontroll](usability-check-2026-11-19.md), [brukerbekreftet Narrator-demo](screen-reader-check-2026-11-19.md), [innlogget brukskontroll21.11](usability-logged-in-2026-11-21.md) og [faktisk nettleserzoom29.11](final-tests-2026-11-29.md). Tastatur/feil er brukerbekreftet;54 lokale kontrollpunkter bestod21.11, og faktisk Chromium-zoom200/400 % bestod29.11. | Andre nettlesere er ikke prøvd her. Studenten valgte21.11 å utelate innlogget skjermleseropplesning; den er uprøvd og ikke en ventende test. Full tilgjengelighetsakseptanse hevdes ikke. |
| Kodekvalitet og arkitektur | 10% | Python/FastAPI, statiske klientfiler, låste avhengigheter, arkitektur og eksisterende gjennomganger. | Kort samsvarskontroll mellom faktisk struktur, konfigurasjon og dokumentasjon; beskriv Windows-begrensningen for PDF. Ingen ny arkitektur trengs for denne avstemmingen. |
| README og kjørbarhet | 10% | [README](../../README.md), ren Windows-kopi/nytt virtuelt miljø og nøkkelfri demooppstart19.11. | Endelig README-kontroll på innleveringsversjonen, særlig live-oppsett/testdata/tilgang. Tidligere kontroll var på samme PC, ikke ny maskin/annet OS. |
| Ryddighet i repoet | 5% | `.gitignore` skiller miljø, nøkler, testresultater og lokal tilstand. Dokumentasjon og kode har egne mapper. | Endelig kontroll av versjonerte filer og hemmeligheter også i historikken; ingen slik full kontroll er gjort i denne økten. Bevar relevant prosessevidens. |

## Kort prioritert restliste

1. Fullfør gjenværende PDF-/feilflyt og innlogget tilgjengelighet
   med tillatte testdata. Innlogget tastatur/feil er kontrollert21.11;
   faktisk Chromium-zoom200/400 % og ekstra syntetisk lysbilde-/PDF-feilflyt
   bestod29.11. Lokale auth-feiltester bestod også; resterende negative
   lenketilfeller mot offentlig leverandør er åpne. HTML fra begge e-postmaler
   er levert av studenten og kontrollert29.11. Innlogget opplesning er bevisst utelatt21.11.
   Kort PDF-hovedflyt og fysisk toveis fremdrift/
   uavhengig utlogging/gjenåpning etter omstart er brukerbekreftet21.11.
   Praktisk listekontroll mellom kontoer er også brukerbekreftet21.11 og
   supplerer datert direkte API-/databaseevidens. Test gjenværende hull med
   de eksisterende sikkerhetsgrensene.
2. README har nå prosessleserute og offentlig tilgangsbeskrivelse. Selvregistrering
   er brukerbekreftet og reservekonto valgt; privat kontooverlevering gjenstår.
3. Studentens egne refleksjoner og studentinfo, og avklaring av overordnet
   veiledning/del2/innleveringsformat før rapporten sluttføres.
4. Samlet kode-/README-/test-/filkontroll29.11 er dokumentert. Den konkrete
   [leveransepakken og sensorens tilgangsvei](assessor-access.md) er klargjort
   med GitHub, selvregistrering, privat reserve ved behov og lokal demo.
   Innleveringsfristen15.12.2026 er studentens bekreftede dato.

Ingen ny funksjon, offentlig lenke eller utvidet drift følger av denne avstemmingen.
