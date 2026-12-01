export default {
  meta: {
    title: 'Stanislav Kosytskyy — Tuotelähtöinen web-kehittäjä | React, Next.js & Automaatio',
    description:
      'Suomessa toimiva tuotelähtöinen web-kehittäjä. React, Next.js, TypeScript, PostgreSQL, tekninen SEO, saavutettavuus, Three.js ja käytännön liiketoiminta-automaatio.',
    ogLocale: 'fi_FI',
  },
  skipLink: 'Siirry pääsisältöön',
  nav: {
    projects: 'Projektit',
    capabilities: 'Osaaminen',
    background: 'Tausta',
    contact: 'Yhteys',
  },
  header: {
    subtitle: 'Web-kehittäjä & tuoterakentaja',
    location: 'Tuusula / Helsinki · Suomi',
    menuOpen: 'Avaa valikko',
    menuClose: 'Sulje valikko',
    langLabel: 'Kielivalinta',
  },
  hero: {
    availability: 'Käytettävissä työsuhteeseen tai projektityöhön Suomessa (aloitus vahvistuksen mukaan)',
    eyebrow: 'TUOTELÄHTÖINEN WEB-KEHITTÄJÄ · SUOMI',
    greeting: 'Stanislav Kosytskyy',
    headline: 'Rakennan nopeita verkkosivuja ja tuotteita todellisista asiakasvirroista.',
    lead:
      'Yhdistän modernin frontend- ja full-stack-kehityksen (React, Next.js, TypeScript, HTML/CSS, PostgreSQL) käytännön kokemukseen suomalaisesta asiakastyöstä, hinnoittelusta ja palveluliiketoiminnasta. Ensin selkeä rakenne, hakulöydettävyys ja mobiilinopeus — vasta sitten harkittu liike ja 3D.',
    ctaPrimary: 'Tutustu projektitöihin',
    ctaSecondary: 'Ota yhteyttä',
    cvFiLabel: 'Lataa CV (FI)',
    cvEnLabel: 'Download CV (EN)',
    panelLabel: 'ARKKITEHTUURINEN NÄKYMÄ · THREE.JS',
    panelTitle: 'Suorituskyky edellä, tilavuus tarkoituksella',
    panelTogglePause: 'Pysäytä 3D',
    panelTogglePlay: 'Käynnistä 3D',
    panelFallbackHint: 'Kevyt vektoriverkko (aktiivinen 3D latautuu työpöydällä)',
    highlights: [
      ['YRITYSHAUTOMO 2026', 'Helsinki Incubators', 'SUOJA & SUOJA Hub: offline-first PWA, salattu holvi ja Next.js + PostgreSQL -tiimialusta'],
      ['KAUPALLINEN TUOTE', 'Muuttobotti / Autochemix', '289 committia, deterministinen hintalaskuri, Cloudflare D1 ja rajattu AI-inventaario'],
      ['3D & SUORITUSKYKY', 'Tuuma Next & Three.js', 'Millimetripohjainen 3D-leikkaus ja WebGL2-kierros, joka käynnistyy vain ruudun lähellä'],
    ],
  },
  projectsSection: {
    number: '01',
    eyebrow: 'VALITUT TAPAUSTUTKIMUKSET',
    title: 'Todistettu toteutus: ongelmasta julkaistuun järjestelmään.',
    intro:
      'Jokainen alla oleva projekti erottelee selkeästi oman henkilökohtaisen osuuteni, yhteistyön tai AI-avusteisen toteutuksen sekä todennetun tilan. Yksityisistä hautomoprojekteista esitetään vain puhdistettu arkkitehtuurikuvaus.',
    filters: {
      all: 'Kaikki (5)',
      fullstack: 'Web & Full-Stack',
      product: 'Tuote & Offline',
      creative: '3D & Luova koodi',
    },
    labels: {
      problem: 'Ongelma',
      solution: 'Ratkaisu',
      contribution: 'Oma osuuteni',
      tech: 'Teknologiat',
      results: 'Todennetut tulokset',
      status: 'Projektin tila',
      confidentiality: 'Luottamuksellisuusrajaus',
      inspect: 'Avaa tapaustutkimus',
      close: 'Sulje',
      privateRepo: 'Yksityinen repositorio — arkkitehtuurikatselmus pyydettäessä',
      schematicBadge: 'Puhdistettu arkkitehtuurikaavio',
    },
    caseStudies: [
      {
        id: 'suoja',
        index: '01',
        category: 'product',
        featured: true,
        title: 'SUOJA — Offline-first varautumissovellus',
        subtitle: 'University of Helsinki / Helsinki Incubators -hautomo­ympäristö',
        status: 'Aktiivinen PoC (v0.3.12 · TRL 3)',
        summary:
          'Yksityisyyttä suojaava, täysin ilman tiliä ja verkkoyhteyttä toimiva kotitalouden 72 tunnin varautumissovellus Suomeen (PWA ja Android WebView).',
        problem:
          'Kotitalouden varautumistiedot — perheenjäsenet, lasten tiedot, lääkitysmuistutukset ja tärkeät yhteystiedot — ovat arkaluonteisia, eikä kriisitilanteessa voida luottaa pilvipalveluun tai verkkoyhteyteen.',
        solution:
          'Rakensin selaimessa ja Android WebView -paketissa toimivan offline-first sovelluksen, jossa deterministinen paikallinen sääntökone (suoja-fi-preparedness-core) laskee selitettävät suositukset ja tiedot suojataan selaimen Web Crypto AES-256-GCM -holvilla (PBKDF2-SHA-256).',
        contribution:
          'Perustaja ja pääkehittäjä: suunnittelin tuotekonseptin, PWA-kuoren, deterministisen sääntökoneen, paikallisen salauskerroksen, 7 kielen käyttöliittymän, Android WebView -paketoinnin ja regressiotestit. Yhteistyö- ja rinnakkaisperustajan tarkistusvirta konfiguroitiin hautomo­vaiheessa.',
        technologies: ['JavaScript', 'HTML / CSS', 'PWA & Service Worker', 'Web Crypto (AES-256-GCM)', 'Android WebView (Java)', 'Node.js-testit'],
        results:
          'Riippumaton regressiotestisarja (tests/poc-flow.test.mjs) varmistaa deterministiset suositukset, 0 selväkielistä kotitaloustietoa tallennustilassa, offline-välimuistin toiminnan sekä 0 sijainti- tai verkkopyyntöä. Ei esitetä vielä viranomaishälytys- tai E2E-synkronointituotteena.',
        confidentialityNote:
          'Lähdekoodi ja sisäiset hautomodokumentit ovat luottamuksellisia. Julkisessa portfoliossa esitetään vain varmennettu ylätason arkkitehtuuri ilman yksityisiä kuvakaappauksia.',
        visualType: 'schematic-suoja',
        links: [],
      },
      {
        id: 'suoja-hub',
        index: '02',
        category: 'fullstack',
        featured: false,
        title: 'SUOJA Hub — Next.js-yhteistyö- ja projektialusta',
        subtitle: 'Sisäinen kehitys-, mentori- ja virstanpylväsalusta',
        status: 'Aktiivinen sisäinen prototyyppi (v0.1.0)',
        summary:
          'Full-stack Next.js- ja PostgreSQL-sovellus SUOJA-projektin tiimin, rinnakkaisperustajan ja hautomo­mentorien työnkulkujen koordinointiin.',
        problem:
          'Hautomovaiheen tiimityöskentely, mentorien katselmointitehtävät, virstanpylväät, tapaamiset ja dokumenttipäivitykset hajosivat erillisiin tiedostoihin ja viesteihin ilman selkeää roolikohtaista näkyvyyttä.',
        solution:
          'Toteutin Next.js App Router -sovelluksen, jossa on roolipohjainen pääsynhallinta (founder, cofounder, mentor, viewer), kutsutokenit, tietokantamigraatiot, tapaamiskalenteri, tiimichat, mentoripaketit ja audit-loki.',
        contribution:
          'Ainoa kehittäjä ja arkkitehti: suunnittelin ja toteutin 5 SQL-migraatiota (0001–0005), sessio- ja rooliautentikoinnin, Zod-validoidut REST API -reitit, Neon PostgreSQL / SQLite -tietokantakerroksen sekä käyttöliittymäkomponentit.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL (Neon)', 'SQLite', 'Tailwind CSS v4', 'Zod', 'SQL-migraatiot'],
        results:
          'Toimiva täyspino-prototyyppi, joka tukee kaksoistietokantamallia (tuotannossa PostgreSQL, paikallisesti SQLite), automatisoitua työnkulkutestiä (test:workflow), tyyppitarkistusta ja linttausta.',
        confidentialityNote:
          'Yksityinen repositorio. Tekninen rakenne ja roolimalli esitellään yleistetysti ilman arkaluonteista projektidataa.',
        visualType: 'schematic-hub',
        links: [],
      },
      {
        id: 'muuttobotti',
        index: '03',
        category: 'fullstack',
        featured: false,
        title: 'Muuttobotti — Kaupallinen hinnoittelu- ja varausalusta',
        subtitle: 'Autochemix Oy · Suomi / Englanti / Ukraina / Venäjä',
        status: 'Julkinen koodipohja (289 committia · domain tauolla auditointihetkellä)',
        summary:
          'Monikielinen muuttopalvelualusta, jossa selitettävä hintalaskuri, varauskanta ja rajattu tekoälyavustaja kääntävät asiakkaan arjen selkeäksi varaukseksi.',
        problem:
          'Muuttopalveluissa pelkkä "Pyydä tarjous" -lomake turhauttaa asiakkaita: ostaja haluaa heti tietää hintahaarukan, tarvittavan auton ja tiimikoon ennen ajanvarausta.',
        solution:
          'Erotin liiketoimintasäännöt ja kielimallin selkeästi: deterministinen TypeScript-laskuri hoitaa hinnan ja kapasiteetin, kun taas POST /api/inventory jäsentää vapaan tavaraluettelon OpenAI Responses API:n tiukalla JSON-skeemalla ja lähdelainauksen validoinnilla.',
        contribution:
          'Ainoa tekijä (289 committia): määrittelin vaatimukset Autochemix Oy:n oikeasta asiakastyöstä, rakensin Next.js / React -käyttöliittymän, Drizzle ORM / Cloudflare D1 -tietokannan, sähköposti-ilmoitukset, SEO/FAQ-rakenteen ja API-testit.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Drizzle ORM', 'Cloudflare Workers & D1', 'OpenAI Responses API', 'Framer Motion'],
        results:
          '28 läpäistyä sopimus- ja käsittelijätestiä; 32 synteettistä 4-kielistä arviointitapausta, joista 31/32 täsmäsi kategoria- ja määrätasolla; varaukset tallentuvat D1-kantaan riippumatta sähköpostipalvelun tilasta.',
        visualType: 'image',
        image: 'projects/muuttobotti.webp',
        imageWidth: 1200,
        imageHeight: 675,
        imageAlt: 'Muuttobotti-verkkopalvelun käyttöliittymänäkymä',
        links: [
          { label: 'GitHub-repositorio', href: 'https://github.com/Gek2or/muuttobotti-finland', kind: 'repo' },
        ],
      },
      {
        id: 'arki',
        index: '04',
        category: 'product',
        featured: false,
        title: 'ARKI — Nordic 2.0 Result Hub',
        subtitle: 'Kotitalouden viikkosuunnittelun tuotekonsepti',
        status: 'Varmennettu tuotekonsepti ja testialusta',
        summary:
          'Yhdistää arjen ateriat, ostoskorit, kampanjat, pakkauskoot ja kauppamatkan todellisen kustannuksen yhteen reaktiiviseen näkymään.',
        problem:
          'Arjen ruokasuunnittelu hajoaa useaan välilehteen ja puolikkaisiin ostoslistoihin: yksittäisen aterian muutos rikkoo helposti koko ostoskorin ja hinta-arvion.',
        solution:
          'Suunnittelin ohjatun aloituksen ja Result Hub -arkkitehtuurin, jossa yhden aterian vaihtaminen laskee automaattisesti uudelleen riippuvat tuotteet, pakkausmäärät, demokampanjat ja kauppareissun kokonaiskustannuksen.',
        contribution:
          'Ainoa luoja: vastasin tuotekonseptista, määrittelin laskentasäännöt eri näyttöjen välillä sekä rakensin julkisen varmennus- ja import-työtilan (12 committia).',
        technologies: ['Tuotearkkitehtuuri', 'Deterministinen laskenta', 'Responsiivinen Nordic UX', 'Selainregressiotestit', 'GitHub Actions'],
        results:
          'Dokumentoidut varmennussarjat alkuperäisessä projektissa: 228 tausta-/projektitarkistusta, 66/66 asiakasydintestiä, 9/9 build- ja HTTP-tarkistusta, 109/109 selainregressiota ja 140/140 responsiivisuus-/kielitarkistusta. Ei väitetä julkiseksi tuotantokaupaksi.',
        visualType: 'schematic-arki',
        links: [
          { label: 'GitHub-repositorio', href: 'https://github.com/Gek2or/ARKI', kind: 'repo' },
        ],
      },
      {
        id: 'tuuma-next',
        index: '05',
        category: 'creative',
        featured: false,
        title: 'Tuuma Next — Digital Living 3D-konsepti',
        subtitle: 'Itsenäinen suomenkielinen asumispalveludemo (Three.js / WebGL2)',
        status: 'Live-demo verkossa',
        summary:
          'Yhteisestä millimetrimittakaavan lähdemallista (lib/architecture.ts) piirtyvät 2D-pohjapiirrokset, 3D-leikkaukset ja reaaliaikainen WebGL2-sisäkierros.',
        problem:
          'Perinteiset asuntokohteiden staattiset panoraamakuvat eivät anna luotettavaa kuvaa tilaratkaisuista eivätkä pysy synkassa pohjapiirrosten kanssa, ja raskaat 3D-upotukset hidastavat mobiililatausta.',
        solution:
          'Yhden totuuden tilamalli luo A3 1:50 SVG/PDF -pohjat, kalustetun/tyhjän 3D-dollhouse-näkymän sekä WebGL2-sisäkierroksen, jonka renderöinti käynnistyy vasta näkymän lähellä ja pysähtyy ruudun ulkopuolella ilman ulkoisia HDRI-latauksia.',
        contribution:
          'Tuoteomistajuus, arkkitehtuurirajat, visuaalinen QA, vanhentuneiden panoraamakuvien poisto ja live-julkaisu (14 suoraa committiani + 22 AI-avusteista Codex-committia — läpinäkyvästi merkitty AI-avusteiseksi toteutukseksi oman ohjaukseni alla).',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js (R3F / Drei)', 'WebGL2', 'Framer Motion', 'SVG/PDF-pohjat'],
        results:
          'Toimiva live-demo verkossa kattaen 5 rakennustyyppiä ja 3 esimerkkiasuntoa (C09, E15, F20), dynaaminen WebGL2-sammutus ruudun ulkopuolella ja siisti 2D-varanäkymä. Itsenäinen konseptidemo (ei Tuuma Kodit Oy:n virallinen sivu).',
        visualType: 'image',
        image: 'projects/tuuma-3d.webp',
        imageWidth: 852,
        imageHeight: 994,
        imageAlt: 'Tuuma Next F20-asunnon kaksitasoinen kalustettu 3D-leikkausmalli',
        links: [
          { label: 'Avaa live-demo', href: 'https://tuuma-next-concept.stasgek.chatgpt.site/', kind: 'live' },
          { label: 'GitHub-repositorio', href: 'https://github.com/Gek2or/tuuma-next-concept', kind: 'repo' },
        ],
      },
    ],
    experiments: {
      eyebrow: 'LISÄKSI: PELIT, 3D & MOBIILIPROTOTYYPIT',
      title: 'Teknisiä kokeiluja ja erikoistöitä',
      intro: 'Projektit, jotka syventävät reaaliaikaista grafiikkaa, tilanhallintaa, suorituskykyä ja natiivijulkaisua.',
      items: [
        {
          id: 'ascii-rain',
          title: 'ASCII//RAIN',
          tag: 'Godot 4.7 · WebGL',
          status: 'Julkaistu selainalfa (v0.19.1-alpha)',
          summary: 'Toimintapeli koodilla renderöidyllä ASCII-kaupungilla, 3D-hahmolla, taistelumekaniikalla ja tilaäänellä.',
          contribution: 'Tekijä: koko pelirakenne, custom ASCII -renderöijä, kentät ja selaimen GitHub Pages -julkaisu.',
          technologies: ['GDScript', 'GDShader', 'Python', 'Web-export'],
          image: 'projects/ascii-rain.webp',
          imageWidth: 1000,
          imageHeight: 562,
          imageAlt: 'ASCII//RAIN-toimintapelin kuvakaappaus pelin sisältä',
          links: [
            { label: 'Pelaa selaimessa', href: 'https://gek2or.github.io/ascii-rain/', kind: 'live' },
            { label: 'GitHub', href: 'https://github.com/Gek2or/ascii-rain', kind: 'repo' },
          ],
        },
        {
          id: 'donetsk-2011',
          title: 'Donetsk 2011',
          tag: 'Unreal Engine 5.8 · C++ · Blender',
          status: 'Yksityinen 3D-rekonstruktiotutkimus',
          summary: 'Lähteisiin ja arvioihin perustuva historiallinen kaupunkikorttelin rekonstruktio (280×660 m) Python-GIS-työkaluilla ja Unreal Engine 5.8:lla.',
          contribution: 'Tekijä (69 committia): GIS-aineiston käsittely, Blender-mallinnus, lähdedokumentointi ja UE5-toteutus.',
          technologies: ['Unreal Engine 5.8', 'C++', 'Python', 'Blender'],
          links: [],
        },
        {
          id: 'cargo-kingdom',
          title: 'Cargo Kingdom',
          tag: 'Godot 4.7 · Android',
          status: 'Yksityinen mobiilipeli (v27 · 182 committia)',
          summary: 'Muutto- ja logistiikka-aiheinen pulmapeli kampanjalla, proseduraalisilla kohtauksilla, Android arm64 -paketoinnilla ja automaattisella UX-testauksella.',
          contribution: 'Tekijä (182 committia): pelimekaniikat, responsiiviset Android-näkymät ja automatisoidut kaskaditestit.',
          technologies: ['GDScript', 'Python', 'JavaScript', 'Android arm64'],
          links: [],
        },
        {
          id: 'pricelayer',
          title: 'Pricelayer',
          tag: 'Kotlin · Android',
          status: 'Yksityinen työkaluprototyyppi',
          summary: 'Kevyt Kotlin-pohjainen Android-apuri saavutettavuusdiagnostiikan ja yksityisten GitHub Releases -julkaisujen automatisointiin.',
          contribution: 'Tekijä (18 committia): Kotlin-toteutus, JVM 17 -build-putki ja CI-julkaisu.',
          technologies: ['Kotlin', 'Android SDK', 'GitHub Actions'],
          links: [],
        },
      ],
    },
  },
  capabilitiesSection: {
    number: '02',
    eyebrow: 'TEKNINEN OSAAMINEN',
    title: 'Rakennustapa, jossa nopeus ja ylläpidettävyys kulkevat yhdessä.',
    intro:
      'En listaa teknologioita ilman näyttöä. Alla olevat kokonaisuudet vastaavat suoraan asioihin, joita olen rakentanut ja varmistanut omissa projekteissani.',
    pillars: [
      {
        index: '01',
        title: 'Moderni Frontend & Tuotekäyttöliittymät',
        summary: 'React 19, Next.js 16 (App Router), TypeScript, JavaScript, HTML5 ja CSS/Tailwind.',
        proof: 'Toteutettu Suoja Hub-, Muuttobotti- ja Tuuma Next -projekteissa selkeillä komponenttirajoilla ja monikielisellä tilanhallinnalla.',
        tags: ['React 19', 'Next.js', 'TypeScript', 'CSS / Tailwind'],
      },
      {
        index: '02',
        title: 'Suorituskyky, SEO & Saavutettavuus',
        summary: 'Core Web Vitals (LCP, CLS), koodin pilkkominen, semanttinen HTML, näppäimistönavigointi ja reduced-motion-tuki.',
        proof: 'Tuuma Nextissä WebGL2 käynnistyy vasta näkymän lähellä; tämä portfolio optimoitiin Lighthouse 95–100 -tasolle itsepalvelufonttein.',
        tags: ['Core Web Vitals', 'Tekninen SEO', 'WCAG AA', 'LCP / CLS'],
      },
      {
        index: '03',
        title: 'Tietokannat, API-rajapinnat & Turva',
        summary: 'PostgreSQL (Neon), SQLite, Drizzle ORM, Cloudflare D1, Zod-validointi, RBAC ja Web Crypto AES-256-GCM.',
        proof: 'SUOJA Hub käyttää 5 SQL-migraatiota ja roolirajattuja API-reittejä; SUOJA suojaa paikallisen holvin ilman palvelintallennusta.',
        tags: ['PostgreSQL', 'REST APIs', 'Zod', 'Web Crypto'],
      },
      {
        index: '04',
        title: 'Harkittu liike, GSAP & Three.js',
        summary: 'GSAP ScrollTrigger -koreografia ja Three.js / WebGL2-kokemukset silloin, kun tila tai vuorovaikutus tuo todellista arvoa.',
        proof: 'Näyttökoossa rajoitettu ja saavutettava 3D-toteutus ilman turhaa suorituskykyveroa mobiilikäyttäjille.',
        tags: ['GSAP', 'Three.js', 'WebGL2', 'Reduced Motion'],
      },
      {
        index: '05',
        title: 'Automaatio & Kurinalainen AI-kehitys',
        summary: 'Liiketoimintalogiikan automatisointi, rajatut LLM-rajapinnat sekä Claude Coden / Codexin käyttö versionhallitussa työvirrassa.',
        proof: 'Tekoäly jäsentää syötteitä tiukalla JSON-skeemalla ja lainaustarkistuksella; laskenta ja lopputarkistus pysyvät koodissa ja ihmisellä.',
        tags: ['Claude Code', 'OpenAI API', 'GitHub Actions', 'QA & Testit'],
      },
    ],
    workflowTitle: 'Viisi askelta ideasta julkaisuun',
    workflow: [
      { step: '01', title: 'Asiakkaan tilanne ensin', detail: 'Selvitän mitä käyttäjä tai tiimi yrittää saada aikaan ja missä tieto katkeaa.' },
      { step: '02', title: 'Säännöt & skeemat näkyviksi', detail: 'Lukitsen datamallit, hinnoittelulogiikan ja käyttöoikeudet ennen käyttöliittymäkiillotusta.' },
      { step: '03', title: 'Kevyt & nopea toteutus', detail: 'Rakennan modulaarisen koodin, joka latautuu nopeasti mobiilissa ja hakukoneille.' },
      { step: '04', title: 'Automaattinen & manuaalinen QA', detail: 'Tarkistan reunatapaukset, 360px-mobiilin, konsolivirheet ja saavutettavuuden.' },
      { step: '05', title: 'Hallittu julkaisu', detail: 'Pienet commitit, varmistetut buildit ja selkeä dokumentaatio seuraavalle tekijälle.' },
    ],
  },
  backgroundSection: {
    number: '03',
    eyebrow: 'TAUSTA & TYÖKOKEMUS',
    title: 'Liiketoimintaosaaminen tekee koodista osuvampaa.',
    intro:
      'Ennen puhdasta ohjelmistokehitykseen keskittymistä olen rakentanut ja johtanut oikeaa asiakaspalvelu- ja logistiikkatoimintaa Suomessa. Se näkyy suoraan siinä, miten selkeitä lomakkeista, hinnoittelusta ja viestinnästä tulee.',
    timeline: [
      {
        period: '2026',
        role: 'Perustaja & pääkehittäjä (hautomovaihe)',
        org: 'SUOJA · University of Helsinki / Helsinki Incubators',
        summary: 'Offline-first varautumissovelluksen ja sen Next.js + PostgreSQL -pohjaisen yhteistyöalustan suunnittelu ja kehitys Resilience & Security Incubator -haussa.',
        highlight: 'Yhdistää yksityisyyden, deterministisen päätöksenteon ja tiimityökalut.',
      },
      {
        period: '2024 – Nykyhetki',
        role: 'Yrittäjä & operatiivinen vastuu · tuotekehittäjä',
        org: 'Autochemix Oy / Muuttobotti (yhtiö perustettu 5/2025)',
        summary: 'Liiketoiminnan suunnittelu alkoi 2024; Autochemix Oy perustettiin toukokuussa 2025. Vastuu suomenkielisestä asiakashankinnasta, tarjouksista, hinnoittelusta, tiimi- ja ajoneuvologistiikasta, PRH-hallinnosta ja verkkopalvelun rakentamisesta.',
        highlight: 'Suora ymmärrys suomalaisten pk-asiakkaiden ostopolusta ja kitkapisteistä.',
      },
      {
        period: '2020 – 2022',
        role: 'ICT-opinnot (ohjelmistokehitys)',
        org: 'Taitotalo, Suomi',
        summary: 'Tieto- ja viestintätekniikan opinnot painottuen ohjelmistokehitykseen, peliohjelmistoihin, käytännön projektityöhön ja digitaaliseen tuotantoon.',
        highlight: 'Tekninen perusta koodaukselle, arkkitehtuurille ja reaaliaikaisille sovelluksille.',
      },
    ],
    advantageTitle: 'Mitä tämä tarkoittaa asiakassivustoja ja -sovelluksia rakentavalle tiimille?',
    advantageText:
      'Pystyn keskustelemaan suoraan asiakkaan kanssa, muuttamaan epämääräisen liiketoimintatarpeen selkeiksi vaatimuksiksi ja varmistamaan, että valmis sivu tai työkalu todella helpottaa arkea eikä jää kauniiksi kuoreksi.',
    languagesTitle: 'Työskentelykielet',
    languagesList: [
      ['Suomi', 'Asiakastyö, projektiviestintä ja rekrytointi'],
      ['Englanti', 'Tekninen dokumentaatio, koodi ja tiimityö'],
      ['Ukraina', 'Äidinkielen tasoinen / sujuva tuotantotuki'],
      ['Venäjä', 'Sujuva asiakas- ja sisäisen viestinnän tuki'],
    ],
  },
  contactSection: {
    number: '04',
    eyebrow: 'YHTEYS & SAATAVUUS',
    title: 'Keskustellaan verkkosivuista, sovelluksista tai yhteistyöstä.',
    intro:
      'Toimin Tuusulasta käsin koko Suomessa etänä sekä joustavasti paikan päällä pääkaupunkiseudun asiakastapaamisissa.',
    availabilityTitle: 'Käytettävyys',
    availabilityText:
      'Avoin kokoaikaiselle työsuhteelle, osa-aikatyölle tai laskutettavalle projektityölle — aikataulut sovittavissa nykyisten velvoitteiden vahvistamisen jälkeen.',
    emailLabel: 'Sähköposti',
    copyEmail: 'Kopioi osoite',
    copiedEmail: 'Kopioitu leikepöydälle',
    phoneLabel: 'Puhelin',
    githubLabel: 'GitHub',
    locationLabel: 'Sijainti',
    locationValue: 'Tuusula / Helsinki & etätyö Suomessa',
    cvTitle: 'Ansioluettelot (ATS-yhteensopiva PDF)',
    cvFiTitle: 'Lataa suomenkielinen CV',
    cvFiMeta: 'Stanislav_Kosytskyy_CV_FI.pdf',
    cvEnTitle: 'Download English CV',
    cvEnMeta: 'Stanislav_Kosytskyy_CV_EN.pdf',
  },
  footer: {
    copyright: '© 2026 Stanislav Kosytskyy',
    note: 'Rakennettu Reactilla, Vitellä, GSAP:lla ja Three.js:llä — suorituskyky ja saavutettavuus edellä.',
    backToTop: 'Takaisin ylös',
  },
}
