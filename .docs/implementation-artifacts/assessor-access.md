# StudyBuddy – tilgang og kort prøve for sensor

Oppdatert02.12.2026 (rapportstatus). Skoleutgave av G79-hansen i IBE160.

Leveransen skjer via GitHub. Start i [README](../../README.md) for kode,
lokal kjøring og prosessdokumentasjon. Nettappen har egen selvregistrering;
sensor kan opprette sin egen konto uten innloggingsopplysninger fra repoet.

## Leveransepakken

- **Repo:** [IBE160-2026/G79-hansen](https://github.com/IBE160-2026/G79-hansen),
  med applikasjon, låste avhengigheter, konfigurasjonseksempler og tester.
- **Inngang:** [README](../../README.md) inneholder installasjon, lokal demo,
  nettapp og leserute fra krav til kode og kontrollresultater.
- **Prosess og kvalitet:** `.docs/`, `.logs/` og faktiske refleksjonsnotater
  dokumenterer planlegging, KI-bruk, beslutninger, tester og begrensninger.
- **Refleksjonsrapport:** [Ferdig rapport](../../.reflection-doc/refleksjonsrapport.md),
  gjennomlest og godkjent av studenten 02.12.2026. KI-støtte og prosjektgrunnlagets
  dato er oppgitt i rapporten.

Dette følger det tilgjengelige kravgrunnlaget, studentens valg om GitHub-
levering og [kravavstemmingen](sensor-guidance-check-2026-11-19.md).
Del1-veiledningen beskriver kloning av kursrepoet og vurdering av siste commit
før fristen. Studentens oppgitte fristdato er15.12.2026; klokkeslett og
fullstendige rapport-/vedleggsformater er ikke bekreftet i de tilgjengelige
filene. Ingen ekstra leveranseformat er lagt til som et antatt krav.

## Åpne appen

[Åpne StudyBuddy](https://fredriklaptop.tail55f8dd.ts.net:10000/account)
i en vanlig nettleser på PC eller mobil. Tailscale er ikke nødvendig hos sensor.
Nettutgaven er avhengig av at studentens Windows-PC, internett og app kjører.
Etter PC-omstart må studenten starte appen manuelt.

Den lokale nøkkelfrie demoen kan brukes hvis nettutgaven er utilgjengelig.
Følg [oppstartsinstruksen i README](../../README.md#start-demoen-uten-nøkler).
Demoen viser faste eksempler; egne dokumenter behandles i den innloggede nettutgaven.

## Logg inn

Bruk skjemaet **Opprett konto** og bekreft den vanlige brukerkontoen via e-post.
Åpne lenken innen ti minutter i samme nettleser/profil som registreringen startet i.
Registrering og glemt passord deler en grense på to e-postforsøk totalt og to
per mottaker per rullerende time; forsøk kan telle også når utsending mislykkes.
Tidligere forsøk beholdes og teller fortsatt. Leverandørens egen ventetid for
samme adresse gjelder i tillegg; studenten utfører eventuelle nye e-postforsøk.

En eksisterende bekreftet vanlig testkonto er valgt som reserve.
Innloggingsopplysningene overleveres separat og privat av studenten.
Ingen konto- eller prosjektadministratorrolle hos Supabase er nødvendig.

## Prøv hovedflyten

1. Åpne **Eget materiale**. Velg innlimt tekst, tekstfil eller **PDF med tekst**.
   For PDF vises **Velg fil** når kildetypen er valgt. Bruk en kort kilde du
   har lov til å dele, uten sensitive opplysninger.
2. Velg **Kontroller materiale**. Kontroller teksten og avsnitts-/sidetallene.
   Maksimum er40 PDF-sider,30 000 uttatte tegn og10 MiB. Bilder, tabeller og
   figurer tolkes ikke; skannede dokumenter uten tekst støttes ikke.
3. Trykk **Lag læringsmateriale** én gang. Se Sammendrag, Begreper, Flashcards
   og Quiz. Vis ett svar og kontroller det mot kildehenvisningen.
4. Gi materialet en gjenkjennelig testtittel og velg **Lagre**. Flytt til et
   annet kort/spørsmål og vent på **Fremdriften er lagret**.
5. Velg **Vis/rediger → Ny økt**, deretter **Mine dokumenter**, og åpne testen.
   Posisjonen skal være bevart og svarene skjult. Gjenåpning krever ikke ny generering.
6. Slett eventuelt bare materialet du opprettet for prøven. Logg ut og last
   siden på nytt; privat innhold skal være borte og ny innlogging kreves.

Generering bruker serverens avgrensede testbudsjett. Modellens svar må
kontrolleres mot kilden. Se [dokumenterte resultater og åpne grenser](hosting-acceptance.md)
og [samlet leveransestatus/begrensninger29.11](submission-status-2026-11-29.md).

## Overleveringsstatus

Selvregistrering og den valgte reservekontoen er dokumentert i
[tilgangsplanen](hosting-plan-4-1.md). Selvregistrering er hovedveien for
GitHub-innleveringen. Hvis reservekonto trengs, overleverer studenten dens
innloggingsopplysninger separat i en privat kanal. Disse legges ikke i README,
repoet, GitHub-issues eller andre repo-vedlegg. Denne veiledningen inneholder
ingen passord; ingen melding er sendt til sensor som del av klargjøringen.

## Studentens praktiske oppfølging ved vurdering

1. Sørg for at den avtalte versjonen ligger på GitHub før innleveringsfristen.
   README er sensorens første inngang; prosesshistorikken beholdes.
2. Hold PC-en tilkoblet strøm og internett, med nettappen kjørende, når sensor
   skal prøve nettutgaven. Sørg for at hvilemodus ikke avbryter denne perioden.
   Etter omstart må appen startes med den dokumenterte driftsoppskriften.
3. Selvregistrering er hovedveien. Dersom e-postgrensen eller levering stopper
   registrering, kan den allerede valgte reservekontoen overleveres separat
   privat ved behov. Sensor trenger en vanlig appkonto.
4. Ved driftsavbrudd kan sensor følge den nøkkelfrie demooppskriften i README
   og lese daterte resultater for den fulle innloggede funksjonaliteten.

**Lest kontroll29.11 kl.22:20:** Offentlig `/health`, `/account` og `/workspace`
svarte200 med vanlig HTTPS-validering. Anonym Auth-status viste tilgjengelig
innlogging, ingen innlogget bruker og `no-store`; backend lyttet bare på
loopback8000. Ingen nye kontoer/e-poster eller driftsendringer i denne kontrollen.
Dette er en kontroll fra studentens PC. Tidligere fysisk mobilnettprøve er
brukerbekreftet; sensorens egen GitHub-/appkonto og fremtidige vurderingstidspunkt
er ikke uavhengig prøvd. Ingen privat overlevering eller kontakt med sensor er utført.

Separat lesekontroll29.11 viste HTTPS/Funnel aktiv på10000. Gjeldende
hvilemodus ved inaktivitet var avslått på strøm og15 minutter på batteri.
PC-en må derfor holdes tilkoblet strøm og tilgjengelig ved vurderingen.
Disse innstillingene ble bare lest, ikke endret.
