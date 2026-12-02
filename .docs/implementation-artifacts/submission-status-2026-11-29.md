# Leveransestatus og kjente begrensninger – 29.11.2026

Studenten ba om å utføre de øvrige leveransepunktene og ta rapporten til slutt.
Kjernen er implementert, README/ren installasjon er kontrollert og siste
kode-/testdokumentasjon lastes opp til eksisterende GitHub-repo.
Dette notatet samler gjeldende avgrensninger uten å gjøre eldre driftsforslag
til nye obligatoriske funksjoner.

## Utført

- [Ren installasjon og README-/filkontroll](delivery-check-2026-11-29.md):
  859 Python-tester og13 demoscenarier bestod;1 forventet plattformskip.
- [PDF-, auth- og faktisk zoomkontroll](final-tests-2026-11-29.md):
  215 Python-tester/33 auth-nettleserscenarier/11 ekstra PDF-/zoomscenarier
  bestod. Disse overlapper den komplette Python-suiten og summeres ikke.
- Målrettet `node tests/browser-auth-links.cjs`:9 nye lokale Playwright-
  scenarier bestod29.11 for feil nettleser, gjenbruk, samtidighet og grensen
  599/600 sekunder. Leverandør/e-post er syntetisk, og bare testklokken styres.
- Tidligere ekte generering/lagring/gjenåpning/sletting, e-postregistrering,
  passordbytte og fysisk PC/mobil-fremdrift er dokumentert med dato og
  brukerbekreftelser. De er ikke kjørt på nytt som del av dokumentleveringen.
- Supabase-prosjektet svarte `ACTIVE_HEALTHY` i Paris29.11. En separat lesing
  av offentlig Auth-konfigurasjon ga e-postleverandør aktiv, registrering
  tillatt og automatisk e-postbekreftelse avslått. Ingen innstilling ble endret.
-9 kontroller mot den offentlige appen29.11 bestod: anonym status/no-store/
  Secure-HttpOnly-binding, avvisning av manglende parametre, ikke-utstedt
  state/testkode, gjentakelse av samme avviste URL og duplisert code for både
  bekreftelses- og gjenopprettingscallback. Ingen innloggings-/recovery-tilgang
  ble opprettet. Dette brukte bare ugyldige testverdier, ikke ekte e-postlenker.

## Teknisk avgrensning ved skoleinnlevering

| Område | Gjeldende grense og konsekvens |
| --- | --- |
| Nettutgave | Avhenger av studentens Windows-PC, internett og manuell appstart etter omstart. Sensor kan bruke selvregistrering; nøkkelfri lokal demo er alternativ. Ingen oppetidsgaranti. |
| PDF | Tekstbaserte PDF-er, høyst40 sider/10 MiB/30 000 uttatte tegn. Windows-isolasjon kreves. Ingen OCR eller tolkning av tabeller/figurer; kompleks leserekkefølge er ikke generelt garantert. Delvis dekning opplyses. |
| E-post | Bekreftelse/recovery krever samme nettleser/profil innen ti minutter. To globale og to mottakerforsøk per rullerende time deles mellom registrering/recovery, i tillegg til leverandørens ventetid. Ingen grense er nullstilt. |
| E-postakseptanse | Studenten bekreftet29.11 mottatt recovery-mail, fersk lenke til nytt-passord-skjema og avvisning av samme lenke etter utlogging. Begge brukerleverte maler bruker `{{ .ConfirmationURL }}`.9 lokale Playwright-scenarier dekker utløp/samtidighet/negative callbacks. En ekte lenkeprøve ble avvist etter660 sekunders venting kl.22:14, uten passordskjema eller innlogging. Ingen code-callback ble observert; den isolerer ikke tokenavvisning fra appens tidsgrense. Ekte provider-samtidighet/negative registreringslenker er fortsatt ikke ferdig kontrollert. Ingen passordendring ble bedt om eller rapportert. |
| Lagring/sletting | Eierkontroller og sletting av nye testfiler har datert evidens. En eldre uavklart filrest og tidligere ustabil bred provider-verifikasjon er fortsatt dokumentert i operatør-/arbeidslogger; fysisk full sletting hevdes ikke. |
| Backup/gjenoppretting | Manuelt startet kryptert appbackup og isolert import/filkontroll er verifisert. Daglig eksport er ikke valgt. Full plattform-/rolle-/live-gjenoppretting, senere slette-/budsjettavstemming og gjentakbart eksplisitt CA-oppsett gjenstår. Bevar gjeldende tilstand fremfor å erstatte den med gamle kopier. |
| Brukskontroll | Tastatur, smale visninger og faktisk Chromium-zoom200/400 % er kontrollert. Innlogget skjermleseropplesning er bevisst utelatt etter studentens valg; full WCAG og alle nettlesere/operativsystemer er ikke godkjent. |

Utprøvingen er avtalt for ikke-sensitivt testmateriale. Dokumentasjonen
hevder ikke full produksjons- eller fysisk retensjonsakseptanse.
Reservekonto overleveres bare separat privat dersom sensor trenger den.

## Hva venter på brukeren eller senere arbeid?

Den eksisterende bekreftede testkontoen er identifisert, og studenten har
utført [en avgrenset ekte gjenopprettingskontroll](auth-setup.md)29.11.
De manuelle prøvene ble startet av studenten. Senere29.11 ba studenten om
Playwright og «fortsett». En egen ekte utløpstest ble startet med én
gjenopprettingsforespørsel til den autoriserte eksisterende testkontoen,
akseptert kl.22:03:17. Studenten leverte lenkeadressen via en midlertidig lokal
testside. Playwright åpnet den etter660 ekte sekunder og observerte avvisning
uten innlogging/recovery-tilgang. Ingen code-callback ble observert, så den
nøyaktige avvisningsårsaken er ikke isolert. Se [det daterte Auth-notatet](auth-setup.md).
Ingen konto eller passord endres, og lenken skal ikke deles i chat/Git.
Testkontoens adresse avventes ikke lenger.

Verktøytilkoblingen eksponerer ikke Auth-malinnhold. Studenten fant igjen
Supabase-tilgangen og limte29.11 inn HTML fra Reset Password og Confirm signup.
Begge har lenkemålet `{{ .ConfirmationURL }}`, slik oppsettet forventer.
Dette er kontroll av brukerlevert malinnhold, ikke en uavhengig lesing av
lagret konfigurasjon. Ingen malendring var nødvendig eller ble utført.
Standardmalene i [leverandørdokumentasjonen](https://supabase.com/docs/guides/auth/auth-email-templates)
er kun sammenligningsgrunnlag.

**Rapportoppdatering02.12:** [Refleksjonsrapporten](../../.reflection-doc/refleksjonsrapport.md)
er ferdigstilt etter studentens gjennomlesing og svar «synes den ser fin ut».
Den bygger på intervjusvar og dokumenterte prosjektfakta frem til29.11.
Personlige erfaringer, KI-støttet drøfting og prosjektfakta er skilt.
Lokal rapportmal er brukt uten å gjøre den til et bekreftet fullstendig
formkrav. Studenten presiserte at alt
tilgjengelig kravmateriale er lastet opp; applikasjon/GitHub er avstemt mot
dette. [Leveransepakken og sensorens tilgangsvei](assessor-access.md) er
klargjort. Ingen nye kravfiler etterspørres for kodeleveransen.
Offentlig tilgjengelighet ble lest kontrollert29.11 kl.22:20. Nettappen
krever fortsatt at PC/app/internett er tilgjengelig ved vurdering.
Rapportarbeidet endrer ikke de daterte kode-/testresultatene ovenfor.
Siste felles status følger [leveransesjekklisten](delivery-checklist-2026-11-19.md).

Råresultater for offentlig avvisning og lesing av Auth-flagg ligger lokalt
i ignorert `test-results/delivery-check-2026-11-29/`. Ingen tokens, passord,
ekte e-postlenker eller private sensoropplysninger legges i Git.
