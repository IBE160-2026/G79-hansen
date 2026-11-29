# Sluttkontroll av README, oppstart og filer – 29.11.2026

Utført etter studentens «ok start på 1». Omfanget er README, lokal
kjørbarhet, tilgjengelige oppgavekrav og versjonerte leveransefiler.
Refleksjonsrapporten er fortsatt et utkast etter studentens ønske.

## Konklusjon

Den nøkkelfrie demoen kan installeres og startes fra en ren versjonert kopi
på samme Windows-PC, uten private konfigurasjonsfiler eller delte miljøer.
859 Python-tester og13 demoscenarier i nettleser bestod. README er oppdatert
med mappeoversikt, siste testresultater og riktig PDF-avhengighet/oppskrift.
Kontrollen gjør ikke refleksjonsrapporten eller hele innleveringen ferdig.

## Kravgrunnlag og samsvar

Kilder: `C:\IBE160\Oppgave\IBE160.txt`, oppgavebildet
`Skjermbilde 2026-11-19 180926.png` og sensorveiledningen for del1, særlig
s.2 og5–6. Oppgavebildet er visuelt kontrollert på nytt; PDF-uttaket fra21.11
og [eksisterende kravavstemming](sensor-guidance-check-2026-11-19.md) er gjenbrukt.
Brief/PRD, faglærerens tilbakemeldinger og avtalt omfang19.11 er sammenholdt
med README. Ingen nye vurderingskriterier eller karakteranslag er lagt til.

| Område i del1 | Kontroll og resultat |
| --- | --- |
| Prosess og KI-styring | README gir leserute fra brief/PRD, avgrensning og studentens korrigering til kode, tester og daterte resultater. Arbeidslogger/refleksjonsgrunnlag finnes. Dette er sporbarhetskontroll, ikke vurdering av studentens egen refleksjon. |
| Funksjonalitet og omfang | Oppgavens tekst/PDF, sammendrag, begreper, flashcards, quiz og kilde-/sidereferanser samsvarer med beskrevet app. Innlogging/private data, språk/detaljvalg og begrensningene for OCR/tabeller/figurer er forklart. Fast demo og separat konfigurert full app skilles tydelig; tidligere ekte hovedflyter er datert, ikke utgitt som nye providerprøver. |
| Testing | Full Python-suite i ny installasjon:859 bestått/1 forventet skip. Ny demoprøve:13 scenarier. Tidligere lokale PDF/auth/zoomresultater29.11 er lenket separat. |
| Brukeropplevelse | Demoens smale visninger, feilflyt og tastatur inngår i de13 scenariene. Faktisk innlogget Chromium-zoom200/400 % er dokumentert tidligere29.11; ikke kjørt igjen her. Skjermleser er bevisst utelatt fra videre innlogget testing. |
| Arkitektur | `app/api`, `contracts`, `services`, `adapters`, `static` og Supabase-migrasjoner samsvarer med beskrevet FastAPI/HTML/JS/Supabase-løsning. Windows-kravet for PDF og separat live-konfigurasjon er oppgitt. Dette er en struktur-/konfigurasjonskontroll, ikke en ny full kodegjennomgang. |
| README og kjørbarhet | Python3.13.7, uv, låsefiler, Node/npm for nettlesertester, demooppstart/alternativ port, konfigurasjonseksempler og sensortilgang finnes. Ren installasjon og oppstart bestod; mappeoversikt og PDF-tekst er korrigert. |
| Ryddighet |517 filer var versjonert ved start. Ingen miljøer/avhengighetsmapper, rå testresultater, private `.env`-/runtime-/backupfiler var versjonert. Bare konfigurasjonseksemplene er med. Begrenset nøkkelmønsterkontroll av Git-historikken ga0 treff, se avgrensning nedenfor. |

Fullstendig overordnet sensorveiledning og form-/vedleggskrav til rapporten
ligger fortsatt ikke i oppgavemappen. Kursbeskrivelsen bekrefter kode/prosess70 %
og refleksjon30 %, men gir ikke alene alle rapportkrav. Den eksisterende
rapportmalen er derfor ikke verifisert som endelig innleveringskrav.

## Ren installasjon og oppstart

En Git-arkivkopi av `c6cd327a368fc752d3230e2d4c96b59248fdbc2f` ble pakket ut
i en ny mappe under ignorert `test-results/delivery-check-2026-11-29/`.
Den hadde verken `.venv`, `node_modules`, `.env` eller `.env.hosted`.
Eksporterte appvariabler og en eventuell aktiv venv ble fjernet bare fra
testbarnets miljø. Ingen private verdier ble lest ut eller skrevet i resultatet.

- `uv sync --locked` opprettet et nytt miljø med låste avhengigheter.
- `uv run --no-env-file pytest -q`:859 bestått,1 forventet plattformskip,
  1 eksisterende Starlette TestClient/httpx-advarsel,171,53 sekunder.
- `npm ci` installerte egne låste avhengigheter i kopien; npm rapporterte
  0 sårbarheter for disse pakkene på kjøretidspunktet. Dette er ikke en
  full avhengighets- eller sikkerhetsrevisjon.
- Playwright Chromium ble gjort tilgjengelig fra eksisterende nettlesercache.
- README-kommandoen `uv run --no-env-file uvicorn app.main:app --host 127.0.0.1 --port 8001`
  startet demoen. Port8000 og den eksisterende appen ble ikke stoppet.
- `/health`, `/`, `/account`, `/workspace` og `/docs` svarte som forventet.
  Innlogging var utilgjengelig og ingen var autentisert i demooppsettet.
  Demo-API-et leverte alle fire faste læringsdeler.
- `node tests/browser-demo.cjs`, med `DEMO_BASE_URL` mot denne testserveren:
  13 scenarier bestod/21 faste demogenereringsforespørsler. Ingen modellkall.
- De oppdaterte PDF-CLI-kommandoene ble også prøvd fra kopien med `--locked`:
  Python3.13.7, hjelpevisning, syntetisk PDF og akseptert kontroll med
  fysiske sider1/3 og ulesbare sider2/4. uv ignorerte en avvikende aktiv venv
  i denne separate kommandoprøven; prosjektets nye miljø ble brukt.

Testserveren og dens egne barn ble avsluttet etterpå. Kopien er en ny
installasjon på samme PC, ikke en annen fysisk maskin eller et annet OS.
README-rettingene etter kopieringen gjelder dokumentasjon; appkode og låsefiler
er uendret. Ingen betalt KI, ekte e-post, providerendring eller produksjonsomstart.

## Lenker, offentlig inngang og filer

91 lokale lenker i README/sensorveiledning/sjekkliste/kravoversikt ble
kontrollert før dette notatet ble lagt til, uten manglende filer.
Nye lenker kontrolleres ved ferdigstilling. Lenker videre til prosess,
arkitektur og krav er dermed tilgjengelige fra README.

Den oppgitte offentlige HTTPS-adressen svarte200 på `/health` og `/account`
under denne kontrollen. Dette er kun en anonym tilgjengelighetsprøve;
den verifiserer ikke ny konto eller providerens e-postflyt. Sensor har egen
registrering og lokal demo som alternativ. PC/app/internett må være på.

Nøkkelmønsterkontrollen leste1246 unike tilgjengelige Git-blobber, totalt
23 982 869 byte, fra lokal `git rev-list --objects --all`. Den søkte etter
sterke OpenAI-/Supabase-secret-/AWS-nøkkelmønstre, private nøkkeloverskrifter
og JWT-er med service_role.0 treff; ingen potensielle verdier ble skrevet ut.
Dette er en begrenset mønsterkontroll og filinventering, ikke bevis for at alle
mulige hemmeligheter er fraværende. Slettede/ikke-tilgjengelige eksterne refs
og uversjonerte private filer er ikke undersøkt som del av historikkprøven.

## Rettelser og gjenstående leveransearbeid

README har nå status/testlenker29.11, kort oversikt over kode/dokumentasjon,
arkitekturlenke og korrigert PDF-oppskrift: `pypdf` er en kjerneavhengighet,
ikke en manglende valgfri komponent. Ingen funksjoner er lagt til.

Punkt1 om README/oppstart/filer er fullført innenfor denne avgrensningen.
Videre arbeid er opplasting av siste dokumentasjon, avklaring av fullstendige
rapportkrav og ferdigstilling av refleksjonsrapporten. Negative offentlige
e-postlenke-/maltilfeller og tidligere tekniske drifts-/retensjonsgrenser er
fortsatt åpne i [sjekklisten](delivery-checklist-2026-11-19.md).

Rålogger, arkiv, ren kopi og JSON-kontroller ligger lokalt i ignorert
`test-results/delivery-check-2026-11-29/`. Ingen private sensoropplysninger er
lagt i Git. Refleksjonsrapportutkastet er urørt.
