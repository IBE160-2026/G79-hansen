# Refleksjonsrapport – StudyBuddy

**Fredrik Fladmark Hansen · G79-hansen · IBE160 · 02.12.2026**

**Skrevet med KI-støtte, gjennomlest og godkjent av meg 02.12.2026.** Egne erfaringer bygger på mine svar i samtalen, mens prosjektbeskrivelsen bygger på dokumentasjonen i repoet. KI har bearbeidet språket og foreslått den faglige drøftingen. Personvernvurderingen i punkt 5.3 ble også formulert med KI og godkjent av meg. Den lokale rapportmalen er brukt som disposisjon; den er ikke bekreftet som et fullstendig formkrav fra emnet.

## 1. Gruppeinformasjon og utgangspunkt

Jeg har arbeidet alene med StudyBuddy i emnet IBE160 Programmering med KI ved Høgskolen i Molde. Prosjektet ligger i GitHub-repoet G79-hansen. Oppgaven går ut på å lage en studiehjelper som kan bruke opplastet materiale til å lage sammendrag, begrepsforklaringer, flashcards og quiz.

Jeg valgte denne oppgaven fordi jeg hadde veldig lite erfaring før vi begynte, og var usikker på hvor vanskelig utviklingen kom til å bli. Underveis har jeg tenkt at jeg kanskje kunne valgt noe vanskeligere. Det skyldes særlig at jeg undervurderte hvor god KI er til å programmere og forstå hva jeg ønsker. Jeg valgte likevel å fortsette med StudyBuddy. At oppgaven virket enkel i starten, betydde heller ikke at alle delene rundt innlogging, lagring og testing ble enkle.

## 2. Utviklingsprosessen

### 2.1 Mål og ferdig funksjonalitet

Målet med StudyBuddy er å gjøre eget kursmateriale lettere å få oversikt over og øve på. Brukeren kan lime inn tekst eller laste opp en tekstfil eller tekstbasert PDF. Deretter lager appen de fire læringsdelene. Brukeren kan velge språk og hvor detaljert sammendraget skal være. Henvisninger til avsnitt eller PDF-sider gjør det mulig å gå tilbake til grunnlaget for et svar.

En innlogget bruker kan velge å lagre materialet i et privat bibliotek, åpne det igjen og fortsette med flashcards og quiz. Svarene er skjult til brukeren velger å vise dem. Fremdrift kan følge den lagrede økten mellom enheter. Det er også mulig å slette lagret materiale. Ny økt tømmer arbeidsområdet uten å slette biblioteket.

Appen har tydelige begrensninger. Den tolker ikke skannede sider, figurer eller tabeller som bilder. Delvis lesbare PDF-er skal gi informasjon om manglende tekstdekning. Henvisningene gjør kontroll enklere, men garanterer ikke at KI har tolket innholdet riktig.

Det finnes også en lokal demo med faste eksempeldata og svar. Den kan startes uten konto eller API-nøkler. Demoen viser brukerflyten, mens behandling av eget materiale i fullversjonen krever eksterne tjenester. Forskjellen er forklart i [README](../README.md).

### 2.2 Arbeidsmåte og egen rolle

KI har bidratt til planlegging, programmering, testing og dokumentasjon. BMAD ble brukt som rammeverk for blant annet product brief, kravdokument, arkitektur og oppdeling i utviklingsoppgaver. Git og GitHub ble brukt til å bevare kode og endringshistorikk. Prosessdokumenter og sesjonslogger gjør det mulig å finne bakgrunnen for valg og rettinger.

Min rolle har særlig vært å beskrive ønsket funksjonalitet, ta valg om veien videre og prøve appen. Jeg har også gjort manuelle handlinger som krevde min deltakelse, blant annet i nettleseren og med e-postlenker. Jeg opplevde at KI ga god veiledning til slike trinn. I testene jeg selv gjennomførte, opplevde jeg at appen fungerte. Dette beskriver min erfaring med de aktuelle testene, ikke en garanti for at alle mulige situasjoner er dekket.

Jeg kan forklare hva appen gjør og hva brukeren kan bruke den til. Jeg kan derimot lite om selve koden, og den er vanskeligere for meg å forklare. Det er derfor viktig å skille mellom mine funksjonelle kontroller og de tekniske kontrollene som KI har gjennomført. En teknisk rapport fra agenten betyr ikke automatisk at jeg selv har forstått eller kontrollert alle detaljene.

### 2.3 Teknologi og utviklingsfaser

Appen bruker Python og FastAPI på serversiden, med HTML, CSS og JavaScript i nettleseren. OpenAI brukes til å generere læringsmateriale. Supabase brukes til innlogging, database og privat fillagring. Playwright brukes i automatiserte nettlesertester. Dette er en beskrivelse av løsningen som ble bygget, ikke en påstand om at jeg behersker alle teknologiene selv.

Arbeidet gikk fra planlegging og en fast demo til generering fra tekst og PDF. Deretter kom innlogging, privat bibliotek, lagring, fremdrift og sletting. Det ble også arbeidet med publisering, sikkerhetskopiering og veiledning til sensor. Etter hvert ble det tydelig at støttefunksjonene og kontrollarbeidet tok mye plass sammenlignet med den opprinnelige ideen.

Til slutt ble README, oppstart og leveransefiler kontrollert fra en ren versjonert kopi. Nettutgaven ble også gjort tilgjengelig over HTTPS fra min PC. Den er avhengig av at PC-en, appen og internettforbindelsen er tilgjengelige. Derfor er den lokale demoen en nyttig alternativ inngang, selv om den ikke erstatter fullversjonens modell- og lagringsfunksjoner.

### 2.4 Avgrensning av arbeidet

En viktig beslutning fra min side var å stoppe en periode med svært omfattende testing og gjøre testingen enklere. Jeg opplevde at arbeidet tok for lang tid i forhold til tidsfristen og tiden jeg kunne bruke på oppgaven. Bruksbegrensninger i KI-verktøyet gjorde også at jeg måtte vente før jeg kunne fortsette.

Jeg omtalte først dette som at kontekstvinduet ble brukt opp. Ved oppfølging presiserte jeg at problemet var ventingen, og at jeg ikke tror KI mistet oversikten. Rapporten skiller derfor mellom min opplevelse av bruksgrensene og eventuelle tekniske begrensninger i hvor mye kontekst modellen kan behandle.

[Faglærerens tilbakemelding på PRD-en](../.docs/planning-artifacts/prds/prd-G79-hansen-2026-09-26/tilbakemelding-prd.md) pekte også på at prosjektet var blitt omfattende for én person og én enkel idé. Tilbakemeldingen gjaldt blant annet omfang, brukerbehov og sammenblanding av krav og tekniske detaljer. Den var ikke en beskjed om å fjerne bestemte sikkerhetstester. Den dokumenterte [avgrensningen 19. november](../.docs/implementation-artifacts/leveranseavgrensning-2026-11-19.md) prioriterte en fungerende skoleleveranse og mindre videre utvidelse. Offentlig publisering ble senere valgt og gjennomført.

## 3. Utfordringer og løsninger

### 3.1 Pålitelig læringsinnhold og PDF-er

Et sentralt teknisk problem er at et svar kan se riktig ut uten å være godt støttet av materialet. Systemet kontrollerer derfor både inndata og strukturen i modellsvaret. Kildehenvisninger skal peke til gyldige steder, og utilstrekkelig materiale skal skilles fra en teknisk feil. Slike kontroller kan finne ugyldige svarformater og henvisninger, men vurderer ikke alene om en forklaring er faglig riktig.

Det ble derfor laget en egen innholdsevaluering med tre forskjellige dokumenter. Fem sentrale begreper per dokument ble valgt før genereringen, og kravet var dekning av minst fire. Den dokumenterte vurderingen fant fem av fem i hvert dokument. Dette er et avgrenset, positivt resultat. Det betyr ikke at alle fremtidige svar blir riktige, eller at jeg personlig har gjennomgått alle vurderingspunktene. Opplegg og resultater finnes i [innholdsevalueringen](../.docs/implementation-artifacts/content-evaluation.md).

PDF-er ga en annen utfordring: synlig innhold i et dokument er ikke alltid det samme som tekst programmet klarer å hente ut. Leserekkefølge og tabeller kan bli forenklet, og sider med bare bilder gir ingen vanlig tekst. Løsningen ble å begrense støtten til tekstbaserte PDF-er og opplyse om delvis dekning. I den manuelle prøven med «Context engineering.pdf» bekreftet jeg opplasting og visning av læringsdelene. Det dokumenterer den konkrete brukerflyten, ikke generell støtte for alle PDF-oppsett. Se [PDF-kontrollen](../.docs/implementation-artifacts/pdf-acceptance-2026-11-21.md).

### 3.2 Innlogging og e-postlenker

Innlogging gjorde appen mer nyttig, men førte også til flere situasjoner som måtte håndteres. Ved passordgjenoppretting fikk jeg blant annet melding om at en lenke var ugyldig eller utløpt. Det måtte avklares hvilken lenke som var nyest, hvilken nettleser den ble åpnet i, og om den allerede var brukt. Senere bekreftet jeg at en ny lenke viste skjemaet for å velge passord, og at gjenbruk etter utlogging ble avvist.

KI bidro med veiledning og automatiserte tester. Lokale nettlesertester kontrollerte blant annet feil nettleserkontekst, gjenbruk og utløpsgrensen med en styrt testklokke. En separat prøve med en ekte lenke ga avvisning etter venting, men isolerte ikke den nøyaktige årsaken. Det ville derfor vært misvisende å bruke den som bevis for at én bestemt tidskontroll virket. Resultatene og begrensningene er samlet i [leveransestatusen](../.docs/implementation-artifacts/submission-status-2026-11-29.md).

Denne delen viser hvorfor «det fungerer» trenger en nærmere forklaring. En vellykket brukerflyt, en lokal simulering og en prøve mot en ekstern tjeneste gir forskjellig informasjon. De bør dokumenteres hver for seg.

### 3.3 En konkret feil og kontroll av rettingen

En brukskontroll fant at statuslinjen kunne vise informasjon om flashcard nummer to etter at brukeren hadde byttet til quizens første spørsmål. Selve quizinnholdet og statusen var dermed ikke enige. Jeg ba om at feilen skulle rettes. KI endret oppdateringen av statusen, og etterfølgende demotester kontrollerte flyten.

Dette er et konkret eksempel på hva jeg kunne styre uten å skrive rettingen selv: Jeg kunne ta stilling til den observerte oppførselen og be om en endring. Den tekniske forklaringen og kontrollen av koden ble utført med KI. [Brukskontrollen](../.docs/implementation-artifacts/usability-check-2026-11-19.md) viser både funnet og oppfølgingen.

Samtidig var ikke alle uklare observasjoner en bekreftet feil. Ved sletting la jeg først ikke merke til en bekreftelse, men sa senere at jeg kunne ha oversett den. Det skal ikke beskrives som en etablert programfeil eller en retting som ikke fant sted. Presis dokumentasjon er også å beholde usikkerhet når den ikke er avklart.

## 4. Kritisk vurdering av KI sin påvirkning

### 4.1 Hva KI gjorde mulig

Det viktigste jeg har lært, er mer om hva KI faktisk kan gjøre, og hvor mye den kan forstå av prompting. Jeg forventet mindre av programmeringsevnen og forståelsen av ønskene mine enn det jeg opplevde i prosjektet. Med lite erfaring kunne jeg beskrive ønsket funksjonalitet og få hjelp til å omsette den til en app.

Jeg opplevde også at KI testet svært grundig. Hjelpen var ikke begrenset til å foreslå kode; den omfattet oppstart, feilsøking, testopplegg og veiledning til handlinger jeg måtte gjøre selv. Samtidig finnes det ingen måling av hvor mange timer jeg sparte. Jeg kan derfor si at KI gjorde arbeidet mer tilgjengelig for meg, men ikke gi et presist tall for effektiviseringen.

Det positive sluttresultatet for meg er at de ønskede funksjonene kom med. Jeg er fornøyd med at vi fikk til dette. Vurderingen bygger særlig på funksjonene jeg har prøvd og sett, og må holdes atskilt fra en full vurdering av kodekvaliteten.

### 4.2 Når grundighet blir en belastning

Den omfattende testingen hadde også en kostnad. Lange test- og dokumentasjonsrunder tok tid og brukte av tilgangen min til KI-verktøyet. Jeg måtte vente når bruksgrensen var nådd. Dermed kunne en arbeidsform som skulle skape trygghet, også gjøre det vanskeligere å komme videre innen tiden jeg hadde tilgjengelig.

Min beslutning om å forenkle testingen var derfor en reell styring av prosjektet. Det var nødvendig å vurdere hva en skoleoppgave trengte, og hvilke utvidelser som kunne vente. Samtidig følger det ikke av dette at alle tester var unødvendige. Innlogging og private dokumenter krever andre kontroller enn små endringer i tekst eller utseende. Erfaringen viser et behov for å knytte kontrollarbeidet til konkrete krav og risikoer.

### 4.3 Funksjonell forståelse og kodeforståelse

Jeg har fått en fungerende app, men det betyr ikke at jeg har lært å programmere hele løsningen selv. Jeg kan forklare brukerfunksjonene, mens selve koden fortsatt er vanskelig for meg. Dette er en viktig begrensning ved læringsutbyttet mitt og ved hvor selvstendig jeg kan vedlikeholde prosjektet.

Mange beståtte tester kan gi informasjon om bestemte egenskaper. De erstatter ikke forståelse av hva som er testet, eller hvorfor en løsning er valgt. For en nybegynner kan en detaljert KI-forklaring dessuten være vanskelig å vurdere kritisk. I dette prosjektet er derfor sporbare endringer, avgrensede påstander og tydelige testbegrensninger viktige for at andre skal kunne vurdere arbeidet.

### 4.4 Hvordan prosjektet kunne vært uten KI

Med min begrensede erfaring er det rimelig å anta at den samme løsningen ville vært vanskeligere å lage uten KI. Det er likevel en vurdering i ettertid, ikke en sammenligning med et faktisk prosjekt jeg gjennomførte uten hjelp. Jeg vet ikke nøyaktig hvor langt jeg ville kommet, eller om resultatet ville blitt bedre eller dårligere.

Samlet opplever jeg KI-bidraget som positivt fordi ønsket funksjonalitet ble realisert og jeg fikk nyttig veiledning. Samtidig har prosjektet vist at rask tilgang til kode ikke automatisk gir tilsvarende kodeforståelse. Begge deler må være med når jeg vurderer hva jeg har fått ut av arbeidet.

## 5. Etiske implikasjoner

### 5.1 Ansvar for resultatet og bruk av kilder

Selv om KI har skrevet mye av koden, er det jeg som leverer prosjektet og beskriver hva det kan gjøre. Det er derfor ikke tilstrekkelig å vise til at KI sa at noe fungerte. Påstander må knyttes til observerte resultater, og begrensninger må komme frem. Min begrensede kodeforståelse gjør det særlig viktig å være åpen om hvilken kontroll jeg faktisk har gjort.

Også læringsinnholdet trenger en ansvarlig presentasjon. En bruker kan stole på et kort og tydelig svar selv om det er feil. Kildehenvisninger gir en mulighet til kontroll, men brukeren trenger fortsatt originalmaterialet. Prosjektet dokumenterer funksjonalitet og et begrenset kvalitetsutvalg. Det dokumenterer ikke at bruk av appen forbedrer karakterer eller læring.

Opplastede tekster kan dessuten tilhøre andre enn brukeren. Tilgang til en privat konto avklarer ikke i seg selv spørsmål om hvilke dokumenter man bør dele eller hvordan materialet kan brukes videre. Den dokumenterte innholdsevalueringen brukte syntetisk materiale uten personopplysninger. Det gir et kontrollerbart testgrunnlag, men erstatter ikke vurderingen som må gjøres ved bruk av andre kilder.

### 5.2 Åpenhet om KI-bidrag

Denne rapporten må være tydelig på KI-bruken både i appen og i utviklingsprosessen. Appen genererer innhold med en språkmodell. Utviklingen har også i stor grad brukt KI til kode, tester og dokumentasjon. Rapportutkastet er skrevet med samme type støtte, basert på mine svar og prosjektets lagrede spor.

Hvis dette ikke ble opplyst, kunne leseren få et feil inntrykk av min selvstendige programmeringskompetanse. Derfor beskriver jeg både egen deltakelse og begrensningene mine. Rå testresultater, prosessdokumenter og mine manuelle bekreftelser har forskjellige roller som dokumentasjon. De bør ikke presenteres som om alt er min egen tekniske gjennomgang.

### 5.3 Privat konto og behandling hos eksterne tjenester

Da personvern ble tatt opp i refleksjonssamtalen, tenkte jeg først på at dokumentene var knyttet til brukerens egen konto. Forklaringen jeg fikk, skilte mellom privat tilgang inne i appen og behandling hos eksterne tjenester. Appen sender kildetekst til OpenAI ved generering, og Supabase brukes til lagring når brukeren velger Lagre. At andre appbrukere ikke skal få tilgang, betyr dermed ikke at innholdet bare behandles på brukerens egen maskin.

Jeg har sluttet meg til følgende vurdering, som ble formulert med KI: Jeg mener brukeren bør få tydelig informasjon om at teksten sendes til OpenAI når læringsmaterialet genereres, og hva som lagres når man velger Lagre. Dokumentene er knyttet til brukerens egen konto, men eksterne tjenester behandler innholdet. Brukeren bør derfor kunne ta et informert valg om hvilket materiale som lastes opp.

Det er også viktig å være presis om sletting. En vellykket sletting i brukergrensesnittet er ikke alene bevis for fysisk sletting i alle lagringssteder eller sikkerhetskopier. Leveransedokumentasjonen har fortsatt åpne begrensninger på dette området. Rapporten hevder derfor ikke at løsningen er ferdig godkjent for sensitivt materiale.

### 5.4 Læring og mulig påvirkning på arbeidslivet

Min erfaring viser at KI kan gjøre en programmeringsoppgave tilgjengelig for en person med lite erfaring. Samtidig kan det bli stor forskjell mellom det man klarer å produsere med hjelp, og det man kan forklare eller endre på egen hånd. I mitt tilfelle er funksjonsforståelsen bedre enn kodeforståelsen. Det er relevant når læringsutbyttet skal vurderes.

En mulig konsekvens for arbeidslivet er at kravforståelse, kontroll og kommunikasjon blir viktigere når mer kode kan genereres. Dette er en faglig drøfting, ikke et målt resultat fra prosjektet eller en sikker prognose om hvilke jobber som vil forsvinne. Prosjektet gir heller ikke grunnlag for å trekke bestemte konklusjoner om mitt fremtidige yrkesvalg. Det viser først og fremst at utviklingsverktøy kan gi stor gjennomføringskraft, mens forståelse og ansvar fortsatt må vurderes særskilt.

## 6. Teknologiske implikasjoner

### 6.1 Kvalitet, etterprøvbarhet og vedlikehold

For å kunne vurdere et KI-utviklet system trengs mer enn et fungerende skjermbilde. Kode, krav, tester og dokumentasjon må henge sammen. I StudyBuddy finnes det en forklaring av arkitekturen, låste avhengigheter og oppstartsbeskrivelse. Det gjør prosjektet lettere å undersøke og starte igjen, men betyr ikke at vedlikehold blir enkelt for meg uten mer kodeforståelse.

Ved [ren installasjon 29. november](../.docs/implementation-artifacts/delivery-check-2026-11-29.md) bestod 859 Python-tester, med én forventet plattformtest hoppet over. I tillegg bestod 13 demoscenarier i nettleseren. Installasjonen brukte en ny versjonert kopi på samme Windows-PC. Dette er nyttig dokumentasjon av oppstart og regresjon, men beviser ikke kjøring på alle maskiner eller operativsystemer. Overlappende testutvalg skal heller ikke summeres som om de var uavhengige tester.

KI-forslag må vurderes mot formålet med oppgaven. PRD-tilbakemeldingen viser at et dokument kan ha detaljerte og testbare krav, samtidig som det blir for omfattende og vanskelig å bruke. Tilsvarende kan mer kode og flere kontrollmekanismer gi mer å vedlikeholde. En løsning bør derfor vurderes ut fra om den dekker brukerbehovet på en forståelig måte, ikke bare ut fra mengden som er produsert.

### 6.2 Drift og gjenværende grenser

Nettutgaven avhenger av studentens PC og har ingen oppetidsgaranti. Sikkerhetskopiering er prøvd med kryptert appbackup og isolert import, men full gjenoppretting av hele leverandørmiljøet er ikke ferdig kontrollert. Det finnes også gjenstående avgrensninger rundt ekte e-postsituasjoner og lagring. Disse er samlet i leveransestatusen og skal ikke skjules av at hovedflyten fungerer.

Tastaturbruk, smale visninger og faktisk nettleserzoom er kontrollert. Videre innlogget skjermleseropplesning ble bevisst utelatt etter mitt valg. Det betyr at prosjektet ikke kan omtales som fullstendig tilgjengelighetsgodkjent. Slike avgrensninger gjør det mulig å levere en avgrenset skoleoppgave uten å fremstille den som et ferdig driftsmiljø for alle brukere.

## 7. Konklusjon og egen læring

Jeg er mest fornøyd med at alle funksjonene vi ønsket, har kommet med. Appen kan bruke eget materiale til de fire læringsdelene, og lagring og gjenåpning gjør det mulig å fortsette senere. Min opplevelse er at appen fungerte i testene jeg selv gjennomførte. Samtidig gir rapporten eksempler på en konkret feil som ble rettet, og på kontroller som fortsatt har begrensninger.

Den viktigste personlige lærdommen er at KI er i stand til mer enn jeg trodde da jeg valgte oppgaven. Jeg har fått bedre forståelse av hva den kan gjøre og hva den forstår av prompting. Jeg har også erfart at KI kan gi nyttig veiledning når jeg selv må utføre deler av arbeidet.

En annen lærdom er at omfattende testing også trenger en grense. Jeg måtte gripe inn da arbeidet tok for mye tid, og bruksbegrensningene førte til venting. Erfaringen gir grunnlag for et råd om å avtale et tydelig omfang og knytte videre tester til konkrete behov. Det betyr ikke å hoppe over kontroller av private data eller innlogging.

Jeg har foreløpig ikke et klart svar på hva jeg ville gjort annerledes hvis jeg startet på nytt. Jeg har heller ikke pekt ut én bestemt del som den mest krevende. Jeg tror kanskje jeg kunne valgt en vanskeligere oppgave, men det er ikke det samme som at jeg ville valgt bort StudyBuddy. Jeg er fornøyd med resultatet, samtidig som jeg er klar over at jeg trenger mer kodeforståelse for å kunne forklare og vedlikeholde hele løsningen selv.

## 8. Dokumentasjon og kildegrunnlag

Mine svar og relevante promptutdrag er bevart i [refleksjonsnotatene](refleksjonsnotater.md). De er grunnlaget for de personlige erfaringene i rapporten. KI har formulert og strukturert teksten. Jeg har lest gjennom og godkjent rapporten 02.12.2026.

Prosjektfakta kan etterprøves gjennom de lenkede dokumentene i rapporten, med disse hovedinngangene:

- [GitHub-repoet G79-hansen](https://github.com/IBE160-2026/G79-hansen) og [README](../README.md): kode, oppstart, bruk og leserute til prosessen.
- [Product brief](../.docs/planning-artifacts/briefs/brief-G79-hansen-2026-09-26/brief.md) og [PRD](../.docs/planning-artifacts/prds/prd-G79-hansen-2026-09-26/prd.md): mål og kravgrunnlag, med datert tilbakemelding og senere avgrensning.
- [Arkitekturforklaring](../.docs/planning-artifacts/architecture/architecture-G79-hansen-2026-11-01/architecture-explained.md): oppbygningen av løsningen.
- [Gjeldende leveransestatus](../.docs/implementation-artifacts/submission-status-2026-11-29.md): daterte resultater og kjente begrensninger.
- [Lokal rapportmal](reflection-report-template.md): disposisjon og veiledende lengde. Emnebeskrivelsen og tilgjengelig sensorveiledning er gjennomgått i [leveransekontrollen](../.docs/implementation-artifacts/delivery-check-2026-11-29.md); malen alene bekrefter ikke alle formelle rapportkrav.

Rapportens prosjekt- og testgrunnlag omfatter dokumenterte hendelser frem til 29. november 2026. Den skiller mellom mine erfaringer, KI-støttet drøfting og resultater fra avgrensede tekniske kontroller. Rapporten ble ferdigstilt etter min gjennomlesing 2. desember 2026.
