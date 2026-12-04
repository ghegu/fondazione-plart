/* ==========================================================================
   FONDAZIONE PLART — VERIFIED BILINGUAL MUSEUM DATASET (IT / EN)
   36 unique official photographs from fondazioneplart.it — ZERO duplicates.
   ========================================================================== */

window.PLART_DATA = {
  ui: {
    it: {
      skipLink: "Vai al contenuto principale",
      nav: {
        press: "Area stampa",
        auditLink: "Dossier restyling",
        addressShort: "Napoli · Via Martucci 48 | Torino · Via Cigna 112",
        foundation: "La Fondazione",
        foundationSub: [
          { label: "Sede Napoli e Location Eventi", href: "#fondazione", tab: "spazi", desc: "1.000 mq a Chiaia e sala conferenze da 100 posti" },
          { label: "Sede di Torino — Plartwo", href: "#fondazione", tab: "torino", desc: "Via Francesco Cigna 112 · Barriera di Milano (3.000 mq)" },
          { label: "Consiglio di Amministrazione e Comitato Scientifico", href: "#fondazione", tab: "cda", desc: "Governance, fondatori e comitato scientifico" },
          { label: "Rete Scientifica e Collaborazioni", href: "#fondazione", tab: "rete", desc: "PHEA, CNR, atenei, accademie e musei internazionali" }
        ],
        collection: "Collezione",
        collectionSub: [
          { label: "Percorso Visivo nel Museo", href: "#percorso-visivo", desc: "Galleria orizzontale attraverso sale, teche e installazioni" },
          { label: "Atlante dei Polimeri (1855–Oggi)", href: "#atlante", desc: "Bois durci, celluloide, bachelite, acrilici e poliuretano" },
          { label: "Opere e Nuclei Principali (12 opere)", href: "#opere", desc: "Design Radicale, Plastiche Storiche, Arte e Design Anonimo" }
        ],
        program: "Programma",
        vision: "Plart Vision",
        visit: "Visita",
        education: "Didattica",
        research: "Ricerca",
        ctaVisit: "Pianifica la visita",
        searchLabel: "Cerca nel museo",
        menuLabel: "Apri il menu di navigazione",
        closeLabel: "Chiudi"
      },
      status: {
        openNow: "Aperto oggi",
        closedNow: "Chiuso ora",
        closedDay: "Chiuso (Dom–Lun)"
      },
      hero: {
        title: "Plastica, Arte, Ricerca.",
        lead: "Il primo museo europeo dedicato alla storia dei polimeri, al design radicale e alla conservazione scientifica della materia contemporanea. Oltre 2.000 opere dal 1855 a oggi tra Napoli e il polo culturale di Torino.",
        ctaPrimary: "Orari e biglietti",
        ctaSecondary: "Esplora la collezione",
        locationTag: "Via G. Martucci 48, Napoli · Via F. Cigna 112, Torino",
        anniversaryBadge: "18° Anniversario · 2008–2026",
        highlights: [
          {
            id: "before",
            tag: "In corso · Ott–Dic 2026",
            title: "BEFORE — 18 anni di Fondazione Plart",
            detail: "Trilogia di incontri diretti da Claudio Gambardella sulle radici del design italiano.",
            href: "#programma"
          },
          {
            id: "vision",
            tag: "Galleria Immersiva · 100 mq",
            title: "Plart Vision — Il secolo della plastica",
            detail: "Proiezioni HD, teche olografiche e racconto interattivo sulla sostenibilità.",
            href: "#plart-vision"
          },
          {
            id: "collezione",
            tag: "Permanente · 2.000+ opere",
            title: "Collezione Storica & Design Radicale",
            detail: "Dalla bachelite e dal sax Grafton ai prototipi Gufram e a Tony Cragg.",
            href: "#collezione"
          }
        ]
      },
      program: {
        title: "Programma e Mostre",
        subtitle: "Esposizioni temporanee, dialoghi sul design, restauri aperti al pubblico e rassegne internazionali dal 2008 al 2026.",
        filters: {
          all: "Tutto il programma",
          "2026": "Stagione 2026",
          mostra: "Mostre",
          restauro: "Restauri & Ricerca",
          archivio: "Archivio storico"
        },
        readSheet: "Scheda completa",
        curatorLabel: "Curatela / Direzione",
        partnersLabel: "Partner e Patrocini",
        venueLabel: "Sede",
        panoHint: "Passa o clicca su una mostra per espanderla"
      },
      vision: {
        title: "Plart Vision",
        subtitle: "Il secolo della plastica in 100 metri quadrati di proiezioni ad alta definizione, suono multidirezionale, teche olografiche e catalogo digitale interattivo.",
        credit: "Galleria multimediale permanente realizzata con Capware Lab e il sostegno della Regione Campania.",
        ctaTicket: "Biglietto cumulativo €10"
      },
      collection: {
        title: "La Collezione Permanente",
        subtitle: "Frutto di decenni di ricerca di Maria Pia Incutti e Salvatore Paliotto, la raccolta mette in dialogo il design anonimo del quotidiano con i capolavori del Radical Design e dell'arte contemporanea.",
        quote: "«La collezione consente di stabilire rapporti e relazioni fruttuose, dal punto di vista storico-critico, fra ambiti apparentemente distanti: l'artigianato e l'arte da un lato, la produzione industriale dall'altro.»",
        quoteAuthor: "Renato De Fusco, storico dell'architettura e del design (2014)",
        stripTitle: "Dentro il Museo — Percorso Visivo",
        stripHint: "Scorri lateralmente per attraversare teche storiche, installazioni e icone del design.",
        atlasTitle: "Atlante Cronologico dei Polimeri",
        atlasHint: "Seleziona un materiale per scoprire formula, storia industriale e manufatti conservati in museo.",
        worksTitle: "Opere e Nuclei Principali",
        filters: {
          all: "Tutte le sezioni (12)",
          radicale: "Design Radicale",
          storiche: "Plastiche Storiche",
          contemporanea: "Arte Contemporanea",
          anonimo: "Design Anonimo"
        },
        openWork: "Scheda opera",
        recognitions: [
          { year: "2009", org: "Regione Campania", desc: "Riconosciuto Museo di Interesse Regionale per il valore scientifico e culturale della raccolta." },
          { year: "2010", org: "Triennale di Milano", desc: "Inserito nella rete nazionale dei Giacimenti del Design Italiano — Museo del Design." },
          { year: "2020", org: "Ministero della Cultura (MiC)", desc: "Incluso nei Luoghi del Contemporaneo della Direzione Generale Creatività Contemporanea." }
        ]
      },
      visit: {
        title: "Visita il Museo",
        subtitle: "Orari, tariffe, convenzioni e collegamenti per raggiungere la sede museale di Napoli e il polo di Torino.",
        hoursTitle: "Orari di apertura — Napoli",
        calcTitle: "Calcolatore biglietti e convenzioni",
        calcNote: "I biglietti si acquistano direttamente in biglietteria al momento della visita. La prenotazione è richiesta solo per gruppi superiori a 10 persone o scolaresche.",
        routeLabel: "Percorso scelto",
        tierLabel: "Tipologia visitatore",
        convLabel: "Convenzione / Pass",
        qtyLabel: "Numero visitatori",
        totalLabel: "Stima in biglietteria",
        guideTitle: "Guida Digitale del Museo",
        guideDesc: "Esplora le tappe principali del percorso prima, durante e dopo la visita direttamente dal web.",
        gettingThereTitle: "Sedi e Come Arrivare",
        faqTitle: "Domande frequenti"
      },
      education: {
        title: "Didattica, Scuole e Workshop",
        subtitle: "Percorsi educativi interattivi per scuole di ogni ordine e grado, tirocini universitari e laboratori creativi dedicati al design, alla chimica dei polimeri e all'economia circolare.",
        ctaBook: "Prenota laboratorio o visita scolastica",
        tabs: {
          scuole: "Scuole",
          universita: "Università e Tirocini",
          famiglie: "Famiglie",
          workshop: "Archivio Workshop"
        }
      },
      research: {
        title: "Centro di Ricerca e Laboratorio di Restauro",
        subtitle: "La plastica sembra indistruttibile, ma i polimeri storici sono tra i materiali più fragili dell'arte contemporanea. Dal 2008 il laboratorio del Plart sviluppa protocolli scientifici per la diagnostica e la conservazione.",
        protocolTitle: "Protocollo di conservazione in 4 fasi",
        caseTitle: "Caso studio recente · Aprile 2024",
        caseHeading: "Il restauro di «Crown Jewels» (1981) di Tony Cragg",
        caseBody: "Intervento conservativo multidisciplinare realizzato in convenzione con l'Accademia di Belle Arti di Verona, diagnostica dell'Associazione Yococu, supporto tecnologico di Capware Lab e dialogo diretto con lo Studio Tony Cragg. Supervisione di Alice Hansen e Pina Di Pasqua, coordinamento di Carlotta Fasser, esecuzione di Costanza Benini.",
        caseContact: "Responsabile Conservazione e Collezione Permanente (Napoli): Iole Profeta — i.profeta@plart.it"
      },
      foundation: {
        title: "La Fondazione e gli Spazi",
        subtitle: "Nata a Napoli nel 2008 come hub per la creatività sostenibile, Fondazione Plart unisce conservazione museale, governance scientifica, rete internazionale e due sedi tra Napoli e Torino.",
        tabs: {
          spazi: "Sede Napoli & Location Eventi",
          torino: "Sede Torino — Plartwo",
          cda: "Consiglio di Amministrazione",
          comitato: "Comitato Scientifico",
          rete: "Rete Scientifica e Collaborazioni"
        },
        ctaSpace: "Richiedi disponibilità spazi"
      },
      newsletter: {
        title: "Resta aggiornato sul programma Plart",
        desc: "Mostre temporanee, restauri aperti, workshop e conferenze sul design contemporaneo tra Napoli e Torino.",
        emailLabel: "Indirizzo email",
        nameLabel: "Nome e cognome",
        privacyLabel: "Ho letto l'informativa privacy e acconsento a ricevere comunicazioni culturali da Fondazione Plart.",
        submit: "Iscriviti alla newsletter",
        success: "Iscrizione registrata. Riceverai i prossimi inviti alle inaugurazioni e agli incontri della Fondazione.",
        errEmail: "Inserisci un indirizzo email valido (es. nome@dominio.it).",
        errPrivacy: "Spunta la casella privacy per completare l'iscrizione."
      },
      footer: {
        museoTitle: "Sede di Napoli — Museo Plart",
        torinoTitle: "Sede di Torino — Plartwo",
        torinoDesc: "Via Francesco Cigna 112, 10155 Torino (Barriera di Milano) · Polo culturale di 3.000 mq e laboratorio di rigenerazione urbana.",
        visionTitle: "Plart Vision",
        visionDesc: "Galleria multimediale permanente su «Il secolo della plastica» · Via G. Martucci 48 (interno museo, Napoli).",
        contactsTitle: "Contatti e Uffici",
        legalTitle: "Informazioni",
        pressArea: "Area stampa & Press kit",
        regulation: "Regolamento di visita",
        privacy: "Privacy e Cookie Policy",
        auditDossier: "Dossier Audit & Proposta Restyling",
        rights: "© 2026 Fondazione Plart · Tutti i diritti riservati"
      },
      search: {
        placeholder: "Cerca opere, polimeri, mostre, sedi (Napoli/Torino) o informazioni di visita...",
        empty: "Digita una parola chiave (es. Gufram, Grafton, Valentine, Bachelite, Torino, BEFORE, biglietti).",
        noResults: "Nessun risultato trovato. Prova con «bachelite», «Cactus», «Torino», «sax» o «orari»."
      },
      forms: {
        bookingTitle: "Prenotazione gruppi, scuole o laboratori",
        spaceTitle: "Richiesta affitto spazi e sala conferenze",
        send: "Invia richiesta",
        successMsg: "Richiesta ricevuta correttamente. La segreteria di Fondazione Plart (info@plart.it) ti risponderà entro 2 giorni lavorativi.",
        errRequired: "Compila tutti i campi obbligatori per inviare la richiesta."
      }
    },
    en: {
      skipLink: "Skip to main content",
      nav: {
        press: "Press Area",
        auditLink: "Redesign Dossier",
        addressShort: "Naples · Via Martucci 48 | Turin · Via Cigna 112",
        foundation: "Foundation",
        foundationSub: [
          { label: "Naples Venue & Event Spaces", href: "#fondazione", tab: "spazi", desc: "1,000 sqm in Chiaia and 100-seat conference hall" },
          { label: "Turin Venue — Plartwo", href: "#fondazione", tab: "torino", desc: "Via Francesco Cigna 112 · Barriera di Milano (3,000 sqm)" },
          { label: "Board of Directors & Scientific Committee", href: "#fondazione", tab: "cda", desc: "Governance, founders, and international advisory board" },
          { label: "Scientific Network & Collaborations", href: "#fondazione", tab: "rete", desc: "PHEA, CNR, universities, academies & partner museums" }
        ],
        collection: "Collection",
        collectionSub: [
          { label: "Inside the Museum — Visual Journey", href: "#percorso-visivo", desc: "Horizontal gallery across halls, vitrines, and installations" },
          { label: "Polymer Atlas (1855–Today)", href: "#atlante", desc: "Bois durci, celluloid, Bakelite, acrylics & polyurethane" },
          { label: "Key Works & Holdings (12 pieces)", href: "#opere", desc: "Radical Design, Historic Plastics, Contemporary & Anonymous" }
        ],
        program: "What's On",
        vision: "Plart Vision",
        visit: "Visit",
        education: "Education",
        research: "Research",
        ctaVisit: "Plan your visit",
        searchLabel: "Search the museum",
        menuLabel: "Open navigation menu",
        closeLabel: "Close"
      },
      status: {
        openNow: "Open today",
        closedNow: "Closed now",
        closedDay: "Closed (Sun–Mon)"
      },
      hero: {
        title: "Plastics, Art, Research.",
        lead: "Europe's pioneering museum dedicated to polymer history, Italian Radical Design, and scientific conservation of contemporary synthetic heritage. Over 2,000 works from 1855 to today across Naples and Turin.",
        ctaPrimary: "Hours & Tickets",
        ctaSecondary: "Explore Collection",
        locationTag: "Via G. Martucci 48, Naples · Via F. Cigna 112, Turin",
        anniversaryBadge: "18th Anniversary · 2008–2026",
        highlights: [
          {
            id: "before",
            tag: "Now On · Oct–Dec 2026",
            title: "BEFORE — 18 Years of Fondazione Plart",
            detail: "A trilogy of design talks curated by Claudio Gambardella on Italian design lineages.",
            href: "#programma"
          },
          {
            id: "vision",
            tag: "Immersive Gallery · 100 sqm",
            title: "Plart Vision — The Plastic Century",
            detail: "HD projections, holographic vitrines, and interactive sustainability storytelling.",
            href: "#plart-vision"
          },
          {
            id: "collezione",
            tag: "Permanent · 2,000+ works",
            title: "Historic Plastics & Radical Design",
            detail: "From Bakelite and the Grafton saxophone to Gufram prototypes and Tony Cragg.",
            href: "#collezione"
          }
        ]
      },
      program: {
        title: "Program & Exhibitions",
        subtitle: "Temporary exhibitions, design dialogues, public conservation projects, and international conferences from 2008 to 2026.",
        filters: {
          all: "All programs",
          "2026": "2026 Season",
          mostra: "Exhibitions",
          restauro: "Conservation",
          archivio: "Archive"
        },
        readSheet: "Full curatorial sheet",
        curatorLabel: "Curated / Directed by",
        partnersLabel: "Partners & Patronage",
        venueLabel: "Venue",
        panoHint: "Hover or select an exhibition slice to expand"
      },
      vision: {
        title: "Plart Vision",
        subtitle: "The Century of Plastics inside 100 square meters of high-definition projections, directional spatial audio, holographic display cases, and an interactive digital catalog.",
        credit: "Permanent multimedia gallery produced with Capware Lab and supported by Regione Campania.",
        ctaTicket: "Combined ticket €10"
      },
      collection: {
        title: "The Permanent Collection",
        subtitle: "Built through decades of international scouting by Maria Pia Incutti and Salvatore Paliotto, pairing everyday anonymous design with icons of Radical Design and contemporary art.",
        quote: "“The collection builds fruitful historical and critical relationships between seemingly distant realms: craftsmanship and art on one side, industrial production on the other.”",
        quoteAuthor: "Renato De Fusco, historian of architecture and design (2014)",
        stripTitle: "Inside the Museum — Visual Journey",
        stripHint: "Glide sideways through historic vitrines, sculptural design, and site-specific installations.",
        atlasTitle: "Chronological Polymer Atlas",
        atlasHint: "Select a material to inspect its chemistry, industrial breakthrough, and collection highlights.",
        worksTitle: "Key Works & Holdings",
        filters: {
          all: "All sections (12)",
          radicale: "Radical Design",
          storiche: "Historic Plastics",
          contemporanea: "Contemporary Art",
          anonimo: "Anonymous Design"
        },
        openWork: "Artwork dossier",
        recognitions: [
          { year: "2009", org: "Regione Campania", desc: "Officially designated Museum of Regional Interest for the scientific value of its holdings." },
          { year: "2010", org: "Triennale Milano", desc: "Inducted into the Giacimenti del Design Italiano national network — Design Museum." },
          { year: "2020", org: "Italian Ministry of Culture (MiC)", desc: "Featured in Luoghi del Contemporaneo by the Directorate-General for Contemporary Creativity." }
        ]
      },
      visit: {
        title: "Plan Your Visit",
        subtitle: "Opening hours, ticket discounts, and directions for both our Naples museum and our Turin venue.",
        hoursTitle: "Opening Hours — Naples",
        calcTitle: "Ticket & Discount Estimator",
        calcNote: "Tickets are purchased on site upon arrival at Via G. Martucci 48. Advance reservation is required only for groups over 10 visitors or school classes.",
        routeLabel: "Experience",
        tierLabel: "Visitor category",
        convLabel: "Membership / Pass",
        qtyLabel: "Number of visitors",
        totalLabel: "Estimated ticket total",
        guideTitle: "Digital Museum Guide",
        guideDesc: "Preview the main stops of the exhibition directly in the browser.",
        gettingThereTitle: "Venues & Getting Here",
        faqTitle: "Frequently Asked Questions"
      },
      education: {
        title: "Education, Schools & Workshops",
        subtitle: "Interactive educational pathways for schools of all levels, university internships, and hands-on workshops exploring design, polymer science, and circular sustainability.",
        ctaBook: "Book a school visit or workshop",
        tabs: {
          scuole: "Schools",
          universita: "Universities & Internships",
          famiglie: "Families",
          workshop: "Workshop Archive"
        }
      },
      research: {
        title: "Research Center & Conservation Lab",
        subtitle: "Plastics appear indestructible, yet historical polymers are among the most fragile materials in contemporary art. Since 2008, Plart's lab pioneers scientific diagnostics and conservation protocols.",
        protocolTitle: "4-Phase Conservation Protocol",
        caseTitle: "Featured Case Study · April 2024",
        caseHeading: "Conservation of Tony Cragg's «Crown Jewels» (1981)",
        caseBody: "Multidisciplinary restoration carried out in agreement with the Academy of Fine Arts of Verona, diagnostics by Associazione Yococu, technical support by Capware Lab, and direct dialogue with Studio Tony Cragg. Supervised by Alice Hansen and Pina Di Pasqua, coordinated by Prof. Carlotta Fasser, executed by Costanza Benini.",
        caseContact: "Head of Conservation & Permanent Collection (Naples): Iole Profeta — i.profeta@plart.it"
      },
      foundation: {
        title: "The Foundation & Venues",
        subtitle: "Founded in Naples in 2008 as a hub for sustainable creativity, Fondazione Plart unites museum preservation, scientific governance, international partnerships, and venues in Naples and Turin.",
        tabs: {
          spazi: "Naples Venue & Event Rental",
          torino: "Turin Venue — Plartwo",
          cda: "Board of Directors",
          comitato: "Scientific Committee",
          rete: "Scientific Network & Partners"
        },
        ctaSpace: "Inquire about venue rental"
      },
      newsletter: {
        title: "Stay close to Plart's program",
        desc: "Temporary exhibitions, conservation open days, design talks, and workshops across Naples and Turin.",
        emailLabel: "Email address",
        nameLabel: "Full name",
        privacyLabel: "I have read the privacy notice and agree to receive cultural updates from Fondazione Plart.",
        submit: "Subscribe to newsletter",
        success: "Subscription confirmed. You will receive invitations to upcoming Fondazione Plart openings and talks.",
        errEmail: "Enter a valid email address (e.g. name@domain.com).",
        errPrivacy: "Please check the privacy box to complete your subscription."
      },
      footer: {
        museoTitle: "Naples Venue — Museo Plart",
        torinoTitle: "Turin Venue — Plartwo",
        torinoDesc: "Via Francesco Cigna 112, 10155 Turin (Barriera di Milano) · 3,000 sqm industrial regeneration and cultural hub.",
        visionTitle: "Plart Vision",
        visionDesc: "Permanent multimedia gallery on «The Plastic Century» · Via G. Martucci 48 (inside Naples museum).",
        contactsTitle: "Contacts & Departments",
        legalTitle: "Information",
        pressArea: "Press Area & Media Kit",
        regulation: "Visitor Guidelines",
        privacy: "Privacy & Cookie Policy",
        auditDossier: "UX Audit & Redesign Proposal",
        rights: "© 2026 Fondazione Plart · All rights reserved"
      },
      search: {
        placeholder: "Search artworks, polymers, exhibitions, venues (Naples/Turin), or visitor info...",
        empty: "Try typing a keyword (e.g. Gufram, Grafton, Valentine, Bakelite, Turin, BEFORE, tickets).",
        noResults: "No matching records found. Try «Bakelite», «Cactus», «Turin», «sax», or «hours»."
      },
      forms: {
        bookingTitle: "Group, School & Workshop Reservation",
        spaceTitle: "Venue & Conference Hall Inquiry",
        send: "Send inquiry",
        successMsg: "Inquiry received. Fondazione Plart's office (info@plart.it) will reply within 2 business days.",
        errRequired: "Please complete all required fields before submitting."
      }
    }
  },

  /* 8 Exhibitions — 8 UNIQUE Images */
  exhibitions: [
    {
      id: "before-2026",
      year: "2026",
      categories: ["2026", "mostra"],
      panoramic: true,
      dateIt: "Ottobre – Dicembre 2026",
      dateEn: "October – December 2026",
      statusIt: "In corso · 18° Anniversario",
      statusEn: "Now On · 18th Anniversary",
      venue: "Museo Plart, Napoli",
      titleIt: "BEFORE — Trilogia sul design italiano",
      titleEn: "BEFORE — Trilogy on Italian Design",
      curator: "Claudio Gambardella",
      partners: "Fondazione Plart · 18° Anniversario (2008–2026)",
      image: "assets/images/ex-before.jpg",
      altIt: "Seduta scultorea in polimero termoformato bianco, simbolo della ricerca sul design italiano di Fondazione Plart",
      altEn: "Sculptural white thermoformed polymer ribbon chair symbolizing Italian design research at Fondazione Plart",
      summaryIt: "Rassegna per i 18 anni della Fondazione: tre dialoghi sul passaggio generazionale tra grandi maestri e progettisti contemporanei — Anna Gili su Alessandro Mendini, Raffaella Mangiarotti su Marco Zanuso e Francesco Trabucco, Lorenzo Damiani su Achille Castiglioni.",
      summaryEn: "Celebrating 18 years of Fondazione Plart: a trilogy of dialogues tracing generational lineages between Italian design masters and contemporary authors — Anna Gili on Alessandro Mendini, Raffaella Mangiarotti on Marco Zanuso and Francesco Trabucco, and Lorenzo Damiani on Achille Castiglioni."
    },
    {
      id: "rivita-2026",
      year: "2026",
      categories: ["2026", "mostra"],
      panoramic: true,
      dateIt: "29 Gennaio – 30 Aprile 2026",
      dateEn: "29 January – 30 April 2026",
      statusIt: "Mostra 2026 · Prorogata",
      statusEn: "2026 Exhibition · Extended",
      venue: "Museo Plart, Napoli",
      titleIt: "RI…VITA. Il design di altri mondi",
      titleEn: "RI…VITA. Design from Other Worlds",
      curator: "Claudio Gambardella",
      partners: "Collezione Maria Bruno · Fondazione Plart",
      image: "assets/images/ex-rivita.jpg",
      altIt: "Allestimento espositivo alla Fondazione Plart dedicato al dialogo tra artigianato naturale e materia polimerica",
      altEn: "Exhibition installation at Fondazione Plart exploring the dialogue between historical craft and polymers",
      summaryIt: "Un cortocircuito visivo tra 24 sculture lignee della Val Gardena del XVII secolo (collezione Maria Bruno) e 24 manufatti in plastica della collezione permanente del Plart, rivelando il legame profondo tra mano dell'artigiano e matrice industriale.",
      summaryEn: "A conceptual pairing of 24 seventeenth-century Val Gardena wooden sculptures (Maria Bruno collection) with 24 plastic artifacts from Plart's permanent collection, revealing unexpected kinship between historical craftsmanship and industrial molding."
    },
    {
      id: "metamorphosis-2026",
      year: "2026",
      categories: ["2026", "mostra"],
      panoramic: true,
      dateIt: "Dal 19 Maggio 2026",
      dateEn: "From 19 May 2026",
      statusIt: "Mostra 2026",
      statusEn: "2026 Exhibition",
      venue: "Museo Plart, Napoli",
      titleIt: "METAMORPHOSIS",
      titleEn: "METAMORPHOSIS",
      curator: "Corso di Design del Prodotto e dell'Arredo — ABANA",
      partners: "Accademia di Belle Arti di Napoli · Fondazione Plart",
      image: "assets/images/ex-metamorphosis.jpg",
      altIt: "Prototipo sperimentale e modello progettuale realizzato dagli studenti nei laboratori della Fondazione Plart",
      altEn: "Experimental student prototype and architectural model built during design labs at Fondazione Plart",
      summaryIt: "In collaborazione con l'Accademia di Belle Arti di Napoli, un percorso attraverso i prototipi e le mutazioni progettuali degli studenti: dall'idea utopica alla realizzazione materica nel contemporaneo.",
      summaryEn: "Produced with the Academy of Fine Arts of Naples, showcasing student prototypes and conceptual evolutions from utopian research to material fabrication."
    },
    {
      id: "ai-design-2024",
      year: "2024–2025",
      categories: ["mostra", "archivio"],
      panoramic: true,
      dateIt: "28 Novembre 2024 – 1° Marzo 2025",
      dateEn: "28 November 2024 – 1 March 2025",
      statusIt: "Mostra PNRR · UE",
      statusEn: "EU NextGen Exhibition",
      venue: "Museo Plart, Napoli",
      titleIt: "A.I. DESIGN: Intelligenza Artificiale Creativa e Design Generativo",
      titleEn: "A.I. DESIGN: Creative AI & Generative Design",
      curator: "Direzione artistica Anna Fresa · Mario Coppola («Sedimenti», a cura di Luigi Nicolais) e Mario Capasso («Who am A.I.?»)",
      partners: "Unione Europea NextGenerationEU (PNRR), Regione Campania, Comune di Napoli, DICEA, ADI Campania, ABANA, Banca Patrimoni Sella, AET Group",
      image: "assets/images/ex-aidesign.jpg",
      altIt: "Allestimento della mostra A.I. Design e Sedimenti nelle sale voltate illuminate di blu del Museo Plart",
      altEn: "Installation view of A.I. Design and Sedimenti inside the blue-lit vaulted gallery of Museo Plart",
      summaryIt: "Progetto d'avanguardia sul dialogo tra creatività umana e algoritmi generativi: oggetti ecocompatibili progettati con IA e installazioni virtuali immersive dedicate al design del futuro.",
      summaryEn: "An avant-garde project exploring human creativity and generative algorithms through eco-compatible objects and immersive digital environments."
    },
    {
      id: "crown-jewels-2024",
      year: "2024",
      categories: ["restauro", "archivio"],
      panoramic: false,
      dateIt: "Aprile 2024",
      dateEn: "April 2024",
      statusIt: "Restauro & Riallestimento",
      statusEn: "Conservation & Reinstallation",
      venue: "Museo Plart, Napoli",
      titleIt: "Restauri Aperti: Poliuretani & «Crown Jewels» di Tony Cragg",
      titleEn: "Open Conservation: Polyurethanes & Tony Cragg's «Crown Jewels»",
      curator: "Alice Hansen (restauro), Pina Di Pasqua (curatela), Iole Profeta, Carlotta Fasser, Costanza Benini",
      partners: "Accademia di Belle Arti di Verona · Associazione Yococu · Capware Lab · Studio Tony Cragg",
      image: "assets/images/ex-restauro-pratone.jpg",
      altIt: "Intervento di restauro micro-invasivo con spatola e pigmenti su polimero espanso storico del laboratorio Plart",
      altEn: "Close-up conservation spatula consolidation on historic expanded polyurethane in Plart's lab",
      summaryIt: "Protocolli conservativi d'avanguardia sui polimeri del Novecento: dal consolidamento delle schiume poliuretaniche Gufram fino al restauro scientifico e al riallestimento di «Crown Jewels» (1981) di Tony Cragg.",
      summaryEn: "Pioneering conservation of 20th-century polymers: from consolidating Gufram polyurethane foams to the 2024 scientific restoration and reinstallation of Tony Cragg's «Crown Jewels» (1981)."
    },
    {
      id: "fuoconellamente-2023",
      year: "2023",
      categories: ["mostra", "archivio"],
      panoramic: false,
      dateIt: "16 Novembre – 18 Dicembre 2023",
      dateEn: "16 November – 18 December 2023",
      statusIt: "Sala della Celluloide",
      statusEn: "Celluloid Hall",
      venue: "Sala della Celluloide, Museo Plart, Napoli",
      titleIt: "Felix Policastro — 45 piatti in ceramica per fuoconellamente",
      titleEn: "Felix Policastro — 45 Ceramic Plates for fuoconellamente",
      curator: "Angela Tecce",
      partners: "Fornace Falcone · Fondazione Plart",
      image: "assets/images/ex-policastro.jpg",
      altIt: "Uno dei 45 piatti in ceramica realizzati da Felix Policastro per la personale nella Sala della Celluloide",
      altEn: "Ceramic plate by Felix Policastro exhibited in the Celluloid Hall at Fondazione Plart",
      summaryIt: "Ospitata nella Sala della Celluloide riportata alla sua lunghezza originaria, la personale ha unito terracotta, pigmenti a fuoco e gli alfabeti visivi dell'artista in dialogo con la collezione.",
      summaryEn: "Staged in the Celluloid Hall restored to its full length, uniting traditional terracotta and fired pigments with Policastro's graphic alphabets."
    },
    {
      id: "phea-2022",
      year: "2022",
      categories: ["restauro", "archivio"],
      panoramic: false,
      dateIt: "17 – 19 Ottobre 2022",
      dateEn: "17 – 19 October 2022",
      statusIt: "Congresso Internazionale",
      statusEn: "International Congress",
      venue: "Accademia di Belle Arti di Napoli & Fondazione Plart",
      titleIt: "6th Plastics Heritage Congress — PHEA",
      titleEn: "6th Plastics Heritage Congress — PHEA",
      curator: "Plastics Heritage European Association (PHEA) & Fondazione Plart",
      partners: "HTW Berlin, NICAS, Science Museum London, V&A, Brussels Design Museum, NOVA Lisbon, Kartell Museo, MADRE",
      image: "assets/images/ex-phea.jpg",
      altIt: "I ricercatori e conservatori internazionali riuniti a Napoli per il 6th Plastics Heritage Congress",
      altEn: "International researchers and conservators at the 6th Plastics Heritage Congress in Naples",
      summaryIt: "La sesta edizione del congresso mondiale sulla storia e la conservazione del patrimonio in plastica ha portato a Napoli ricercatori, restauratori e direttori di musei da tutta Europa.",
      summaryEn: "The 6th international congress on the history and preservation of plastic heritage convened conservators, scientists, and museum directors from across Europe in Naples."
    },
    {
      id: "munari-2018",
      year: "2018–2019",
      categories: ["mostra", "archivio"],
      panoramic: false,
      dateIt: "Archivio Storico · 2018–2019",
      dateEn: "Historical Archive · 2018–2019",
      statusIt: "Retrospettiva",
      statusEn: "Retrospective",
      venue: "Museo Plart, Napoli",
      titleIt: "Bruno Munari. I colori della luce",
      titleEn: "Bruno Munari. The Colors of Light",
      curator: "Fondazione Plart",
      partners: "Archivio e collezioni storiche · Fondazione Plart",
      image: "assets/images/ex-munari.jpg",
      altIt: "Proiezioni di luce polarizzata sulle volte del Museo Plart per la retrospettiva Bruno Munari",
      altEn: "Polarized light projections across the vaulted ceiling of Museo Plart for the Bruno Munari retrospective",
      summaryIt: "Una celebre retrospettiva dedicata alla ricerca visiva, alle proiezioni dirette, alla luce polarizzata e all'approccio sperimentale e didattico di Bruno Munari.",
      summaryEn: "A landmark retrospective exploring Bruno Munari's direct projections, polarized light experiments, material research, and visual pedagogy."
    }
  ],

  /* Plart Vision — 3 UNIQUE Images */
  visionChapters: [
    {
      id: "ch1",
      num: "01",
      image: "assets/images/vision-room.jpg",
      titleIt: "La volta immersiva: il secolo della plastica",
      titleEn: "The Immersive Vault: The Plastic Century",
      descIt: "Proiezioni parietali ad alta definizione avvolgono le volte ottocentesche di Via Martucci con luce, colore e voci d'archivio: dall'Ottocento della Parkesina e della Celluloide alla rivoluzione pop del Novecento.",
      descEn: "High-definition wall projections wrap Via Martucci's 19th-century vaults in color, motion, and archival voices — tracing the leap from Parkesine and Celluloid to 20th-century pop design.",
      specIt: "Proiezione sincronizzata 360° · Audio direzionale",
      specEn: "360° synchronized projection · Spatial audio"
    },
    {
      id: "ch2",
      num: "02",
      image: "assets/images/vision-formulas.jpg",
      titleIt: "Formule macromolecolari e catalogo digitale",
      titleEn: "Macromolecular Formulas & Living Catalog",
      descIt: "Attraverso proiezioni chimiche, teche olografiche e plance interattive, il visitatore esplora i pezzi iconici della collezione anche da prospettive normalmente invisibili: catene polimeriche, stampaggio a iniezione e storie di brevetti.",
      descEn: "Through chemical projections, holographic vitrines, and interactive consoles, visitors inspect collection icons from unseen angles: polymer chains, injection molding, and patent histories.",
      specIt: "Chimica dei polimeri · Consultazione digitale archivio",
      specEn: "Polymer chemistry · Interactive archive"
    },
    {
      id: "ch3",
      num: "03",
      image: "assets/images/vision-light.jpg",
      titleIt: "Oltre il rifiuto: bioplastiche e futuro circolare",
      titleEn: "Beyond Waste: Bioplastics & Circular Futures",
      descIt: "Plart Vision affronta senza retorica la crisi ambientale della plastica monouso, distinguendo la plastica effimera dalla plastica progettata per durare come patrimonio culturale e presentando le nuove frontiere dei biopolimeri rigenerativi.",
      descEn: "Plart Vision confronts the single-use plastic crisis directly, distinguishing disposable waste from plastic designed to endure as cultural heritage, while presenting regenerative biopolymer frontiers.",
      specIt: "Sostenibilità · Economia circolare · Produzione Capware Lab",
      specEn: "Sustainability · Circular economy · Capware Lab production"
    }
  ],

  /* Horizontal Visual Strip "Dentro il Museo" — 5 UNIQUE Images */
  visualStrip: [
    {
      id: "strip-1",
      image: "assets/images/strip-teche.jpg",
      year: "1855–1960",
      titleIt: "Sala delle Teche Storiche",
      titleEn: "Historic Vitrines Gallery",
      captionIt: "L'allestimento ipogeo di Via Martucci 48 tra volte ottocentesche e oltre 2.000 manufatti (Foto © Maria Covino).",
      captionEn: "The vaulted underground halls of Via Martucci 48 housing over 2,000 artifacts (Photo © Maria Covino)."
    },
    {
      id: "strip-2",
      image: "assets/images/strip-firebird.jpg",
      studio: true,
      year: "1993",
      titleIt: "Accendigas Firebird — Guido Venturini",
      titleEn: "Firebird Gas Lighter — Guido Venturini",
      captionIt: "Prodotto da Alessi (Centro Studi Alessi) in polimetilmetacrilato e alluminio: ironia pop del design italiano anni '90.",
      captionEn: "Produced by Alessi in PMMA and aluminum: playful icon of 1990s Italian domestic design."
    },
    {
      id: "strip-3",
      image: "assets/images/strip-terrazza.jpg",
      year: "Site-specific",
      titleIt: "Sussurro del Mondo — Terrazza di Chiaia",
      titleEn: "Sussurro del Mondo — Chiaia Terrace",
      captionIt: "Installazioni contemporanee che estendono il dialogo tra materia naturale e architettura fin sopra il lucernario del museo.",
      captionEn: "Site-specific contemporary installations extending the dialogue between organic matter and architecture above the museum skylight."
    },
    {
      id: "strip-4",
      image: "assets/images/strip-led.jpg",
      year: "Media Art",
      titleIt: "Luce, Colore e Sperimentazione Digitale",
      titleEn: "Light, Color & Digital Experimentation",
      captionIt: "Dalle ricerche ottiche di Bruno Munari alle matrici luminose e alle installazioni interattive contemporanee.",
      captionEn: "From Bruno Munari's optical research to contemporary LED arrays and interactive media installations."
    },
    {
      id: "strip-5",
      image: "assets/images/strip-upcycling.jpg",
      year: "Upcycling",
      titleIt: "Nuove Vite della Materia Plastica",
      titleEn: "New Lives for Plastic Matter",
      captionIt: "Progetti di riuso creativo, affido culturale e trasformazione estetica dei polimeri recuperati.",
      captionEn: "Creative upcycling, cultural stewardship, and aesthetic transformation of reclaimed polymers."
    }
  ],

  polymers: [
    {
      id: "bois-durci",
      year: "1855",
      nameIt: "Bois Durci",
      nameEn: "Bois Durci",
      formula: "Cellulosa + Albumina",
      originIt: "Brevettato a Parigi da François Charles Lepage nel 1855.",
      originEn: "Patented in Paris by François Charles Lepage in 1855.",
      descIt: "Uno dei primissimi termoplastici naturali: polvere finissima di legno pregiato impastata con albumina e pressata a caldo in stampi metallici. Al Plart è documentato in rari medaglioni a rilievo, cornici e cofanetti ottocenteschi.",
      descEn: "One of the earliest natural thermoplastics: fine hardwood sawdust bound with albumen and hot-pressed in steel molds. Documented at Plart through rare 19th-century relief medallions, frames, and boxes.",
      piecesIt: "Medaglioni ritratto, cofanetti da scrittoio, cornici vittoriane",
      piecesEn: "Portrait medallions, desk caskets, Victorian frames",
      conservationIt: "Sensibile a escursioni igrometriche; conservato a 45–50% UR costante.",
      conservationEn: "Sensitive to humidity fluctuations; maintained at stable 45–50% RH."
    },
    {
      id: "celluloide",
      year: "1862–1870",
      nameIt: "Parkesina & Celluloide",
      nameEn: "Parkesine & Celluloid",
      formula: "[C₆H₇O₂(NO₃)₃]ₙ",
      originIt: "Alexander Parkes (1862) e i fratelli John & Isaiah Hyatt (1870).",
      originEn: "Alexander Parkes (1862) and John & Isaiah Hyatt (1870).",
      descIt: "Prima plastica semisintetica a base di nitrato di cellulosa plastificato con canfora. Nata per sostituire avorio, tartaruga e corallo, inaugurò la democratizzazione degli accessori personali e dà il nome a una delle sale principali del Plart.",
      descEn: "The first semi-synthetic plastic derived from cellulose nitrate and camphor. Created to emulate ivory, tortoiseshell, and coral, it democratized personal accessories and names one of Plart's main halls.",
      piecesIt: "Fisarmoniche madreperlate, pettini scolpiti, bracciali Art Déco, trousse",
      piecesEn: "Mother-of-pearl accordions, carved combs, Art Deco bangles, vanity sets",
      conservationIt: "Soggetta a rilascio di ossidi di azoto: monitoraggio chimico e ventilazione dedicata in teca.",
      conservationEn: "Prone to nitrogen oxide off-gassing: requires chemical monitoring and ventilated vitrines."
    },
    {
      id: "bachelite",
      year: "1907",
      nameIt: "Bachelite (Resina Fenolica)",
      nameEn: "Bakelite (Phenolic Resin)",
      formula: "(C₆H₆O · CH₂O)ₙ",
      originIt: "Inventata da Leo Hendrik Baekeland nel 1907 — la prima plastica 100% sintetica.",
      originEn: "Invented by Leo Hendrik Baekeland in 1907 — the first fully synthetic plastic.",
      descIt: "Termoindurente, isolante elettrica, scolpibile in tinte marmorizzate ambra, bordeaux e nero lucido. Ha plasmato l'estetica industriale degli anni '20 e '30: apparecchi radio, telefoni, calcolatrici, set da scrivania e gioielli geometrici.",
      descEn: "Thermoset, electrically insulating, and cast in glowing marbled amber, burgundy, and jet black. It defined 1920s–30s industrial aesthetics across tabletop radios, telephones, adding machines, and deskware.",
      piecesIt: "Radio Ekco AD65 (1934), calcolatrice Torpedo, set da scrivania Catalin",
      piecesEn: "Ekco AD65 radio (1934), Torpedo adding machine, Catalin desk sets",
      conservationIt: "Strutturalmente rigida ma fragile agli urti e fotosensibile: illuminazione LED filtrata UV.",
      conservationEn: "Structurally rigid yet impact-fragile and light-sensitive: displayed under UV-filtered LED."
    },
    {
      id: "acrilici",
      year: "1930–1955",
      nameIt: "Acrilici, PVC & Polistirene",
      nameEn: "Acrylics, PVC & Polystyrene",
      formula: "(C₅O₂H₈)ₙ / (C₂H₃Cl)ₙ",
      originIt: "L'esplosione petrolchimica e la trasparenza del PMMA (Plexiglas) dal 1933.",
      originEn: "The petrochemical surge and crystal transparency of PMMA (Plexiglas) from 1933.",
      descIt: "Trasparenza ottica, leggerezza estrema e colore saturo portano la plastica nella musica e nella vita domestica del dopoguerra: dal leggendario sax Grafton in acrilico ai dischi illustrati Vogue e ai complementi d'arredo.",
      descEn: "Optical clarity, featherlight form, and vivid pigment brought plastics into music and postwar homes: from the legendary Grafton acrylic saxophone to Vogue picture records and lighting.",
      piecesIt: "Sax contralto Grafton (1950), Vogue Picture Record (1946), lampade e borse",
      piecesEn: "Grafton alto saxophone (1950), Vogue Picture Record (1946), lamps & bags",
      conservationIt: "Prevenzione della migrazione di plastificanti nel PVC e controllo delle micro-fratture nel PMMA.",
      conservationEn: "Mitigating plasticizer migration in PVC and preventing stress crazing in PMMA."
    },
    {
      id: "poliuretano",
      year: "1966–1979",
      nameIt: "Poliuretano & Design Radicale",
      nameEn: "Polyurethane & Radical Design",
      formula: "[-R-NH-CO-O-R'-O-CO-NH-]ₙ",
      originIt: "Rivoluzione delle schiume espanse flessibili e rivestimento Guflac negli anni '60–'70.",
      originEn: "The 1960s–70s revolution in flexible polyurethane foams and Guflac coatings.",
      descIt: "La plastica diventa ironia, scultura morbida e manifesto contro-culturale. Il Plart custodisce rari prototipi originali Gufram firmati da Studio65, Drocco e Mello, Ceretti-Derossi-Rosso, Piero Gilardi e Franco Mello, accanto all'ABS pop di Sottsass.",
      descEn: "Plastic turns into irony, soft sculpture, and countercultural manifesto. Plart preserves rare original Gufram prototypes by Studio65, Drocco & Mello, Ceretti-Derossi-Rosso, Piero Gilardi, and Franco Mello alongside Sottsass's pop ABS.",
      piecesIt: "Cactus (1972), Pratone (1971), Capitello, Olivetti Valentine (1968), Lampada Tucano",
      piecesEn: "Cactus (1972), Pratone (1971), Capitello, Olivetti Valentine (1968), Tucano Lamp",
      conservationIt: "Polimero tra i più vulnerabili all'ossidazione: il Plart è centro pilota europeo per il consolidamento delle schiume.",
      conservationEn: "Among the most oxidation-prone polymers: Plart serves as a European pilot hub for foam stabilization."
    },
    {
      id: "bioplastiche",
      year: "1981–2026",
      nameIt: "Arte Contemporanea & Bioplastiche",
      nameEn: "Contemporary Art & Bioplastics",
      formula: "(C₃H₄O₂)ₙ · PLA / PHA",
      originIt: "Dal recupero scultoreo di Tony Cragg fino al design generativo e ai biopolimeri circolari.",
      originEn: "From Tony Cragg's found-plastic assemblages to generative design and circular biopolymers.",
      descIt: "La plastica contemporanea si interroga sul proprio impatto ambientale: dalle sculture-manifesto di Cragg, Steinbach, Baj, Branzi, Dalisi e La Pietra fino alle architetture indossabili di Zaha Hadid e ai biopolimeri di Plart Vision.",
      descEn: "Contemporary plastic confronts its ecological footprint: from manifesto works by Cragg, Steinbach, Baj, Branzi, Dalisi, and La Pietra to Zaha Hadid's polymer footwear and Plart Vision's biopolymers.",
      piecesIt: "Crown Jewels (Tony Cragg, 1981), Zaha Hadid × Melissa, Studio Formafantasma",
      piecesEn: "Crown Jewels (Tony Cragg, 1981), Zaha Hadid × Melissa, Studio Formafantasma",
      conservationIt: "Ricerca congiunta con CNR, Politecnico di Torino e PHEA su durabilità e ciclo di vita dei biopolimeri.",
      conservationEn: "Joint research with CNR, Politecnico di Torino, and PHEA on biopolymer lifecycles and conservation."
    }
  ],

  /* 12 Collection Works (EXACTLY 3 per category — 12 UNIQUE Images!) */
  artworks: [
    /* --- DESIGN RADICALE (3) --- */
    {
      id: "cactus-gufram",
      inv: "PL-1972-GUF-01",
      category: "radicale",
      year: "1972",
      titleIt: "Cactus & Sala del Design Radicale",
      titleEn: "Cactus & Radical Design Hall",
      author: "Guido Drocco & Franco Mello · Gufram",
      materialIt: "Poliuretano espanso flessibile rivestito in Guflac",
      materialEn: "Flexible polyurethane foam coated in Guflac",
      roomIt: "Sala del Design Radicale",
      roomEn: "Radical Design Hall",
      image: "assets/images/work-radicale-cactus.jpg",
      altIt: "Sala del Design Radicale al Museo Plart con Cactus Gufram policromo, zucca arancione e poltrona in poliuretano",
      altEn: "Radical Design hall at Museo Plart showing polychrome Gufram Cactus and sculptural polyurethane seating",
      descIt: "Icona assoluta dell'anti-design italiano, il Cactus trasforma un semplice appendiabiti in un totem pop domestico. Il Plart custodisce uno straordinario nucleo di prototipi originali realizzati da Gufram tra gli anni Sessanta e Settanta, accanto al Pratone, al Capitello di Studio65 e ai tappeti-natura di Piero Gilardi.",
      descEn: "An icon of Italian anti-design, Cactus transforms a coat rack into a domestic pop totem. Plart preserves an extraordinary core of 1960s–70s original Gufram prototypes alongside Pratone, Studio65's Capitello, and Piero Gilardi's nature carpets."
    },
    {
      id: "olivetti-valentine",
      inv: "PL-1968-ABS-09",
      category: "radicale",
      year: "1968",
      studio: true,
      titleIt: "Olivetti Valentine",
      titleEn: "Olivetti Valentine",
      author: "Ettore Sottsass & Perry King",
      materialIt: "Scocca in ABS rosso lucido e meccanica metallica",
      materialEn: "Gloss red ABS shell and mechanical carriage",
      roomIt: "Collezione Design d'Autore",
      roomEn: "Author Design Collection",
      image: "assets/images/work-valentine.jpg",
      altIt: "Macchina da scrivere Olivetti Valentine in ABS rosso progettata da Ettore Sottsass nel 1968",
      altEn: "1968 Olivetti Valentine portable typewriter in red ABS designed by Ettore Sottsass",
      descIt: "Progettata nel 1968 da Ettore Sottsass con Perry King per Olivetti, la celebre «rossa portatile» in ABS ha liberato la scrittura dall'ufficio trasformandola in un oggetto pop nomade, protagonista della mostra «La scrittura democratica» al Plart.",
      descEn: "Designed in 1968 by Ettore Sottsass with Perry King for Olivetti, the iconic red ABS portable typewriter liberated writing from the office into a nomadic pop statement, featured in Plart's exhibition «La scrittura democratica»."
    },
    {
      id: "lampada-tucano",
      inv: "PL-1971-ABS-96",
      category: "radicale",
      year: "1971",
      titleIt: "Lampada Tucano",
      titleEn: "Tucano Table Lamp",
      author: "H.T. Huang / Old Timer Ferrari · Linea Zero",
      materialIt: "ABS lucido bicolore e diffusore in metacrilato opalino",
      materialEn: "Two-tone glossy ABS and opaline methacrylate shade",
      roomIt: "Sala Design Pop & Luce",
      roomEn: "Pop Design & Lighting Gallery",
      image: "assets/images/work-tucano.jpg",
      altIt: "Lampada da tavolo Tucano in ABS arancio e lime con becco opalino esposta in teca al Plart (Inv. 96)",
      altEn: "1970s Tucano table lamp in orange and lime ABS with opaline beak inside a Plart display vitrine",
      descIt: "Simbolo del design ludico e zoomorfo degli anni Settanta, la lampada Tucano sfrutta la leggerezza e la brillantezza cromatica dell'ABS stampato a iniezione per articolare il becco-diffusore in un gesto ironico e funzionale.",
      descEn: "An emblem of 1970s playful zoomorphic design, the Tucano lamp harnesses injection-molded ABS color brilliance to hinge its luminous beak into an ironic yet functional silhouette."
    },

    /* --- PLASTICHE STORICHE (3) --- */
    {
      id: "radio-bachelite",
      inv: "PL-1934-BAK-19",
      category: "storiche",
      year: "1934",
      studio: true,
      titleIt: "Radio Ekco AD65 in Bachelite",
      titleEn: "Ekco AD65 Bakelite Radio",
      author: "Wells Coates · Design industriale anni '30",
      materialIt: "Resina fenolica termoindurente (Bachelite)",
      materialEn: "Thermoset phenolic resin (Bakelite)",
      roomIt: "Sala delle Plastiche Storiche",
      roomEn: "Historic Plastics Hall",
      image: "assets/images/work-radio-bachelite.jpg",
      altIt: "Radio circolare d'epoca Ekco AD65 in bachelite marrone della collezione permanente Fondazione Plart",
      altEn: "1934 circular brown Bakelite Ekco AD65 tabletop radio from Fondazione Plart's permanent collection",
      descIt: "Capolavoro dell'estetica modernista in resina fenolica: gli apparecchi radio aerodinamici del nucleo Bachelite raccontano la rivoluzione industriale della prima plastica integralmente sintetica e le sue qualità dielettriche e scultoree.",
      descEn: "A modernist masterwork in phenolic resin: streamlined tabletop radios in Plart's Bakelite core chart the industrial revolution of the first fully synthetic plastic."
    },
    {
      id: "sax-grafton",
      inv: "PL-1950-PMMA-79",
      category: "storiche",
      year: "1950",
      titleIt: "Sax Contralto Grafton in Acrilico",
      titleEn: "Grafton Acrylic Alto Saxophone",
      author: "Hector Sommaruga · Grafton Londra",
      materialIt: "Corpo stampato a iniezione in acrilico color crema e campana trasparente",
      materialEn: "Injection-molded cream acrylic body and transparent PMMA guard",
      roomIt: "Sala delle Plastiche Storiche",
      roomEn: "Historic Plastics Hall",
      image: "assets/images/work-sax-grafton.jpg",
      altIt: "Storico sassofono contralto Grafton in acrilico crema del 1950 esposto nella teca del Museo Plart (Inv. 79)",
      altEn: "Historic 1950 cream acrylic Grafton alto saxophone on display inside a vitrine at Museo Plart",
      descIt: "Uno degli strumenti più leggendari nella storia dei polimeri e del jazz: suonato da Charlie Parker al celebre concerto di Massey Hall (1953) e da Ornette Coleman, dimostra la straordinaria precisione acustica e meccanica raggiunta dal PMMA negli anni Cinquanta.",
      descEn: "One of the most storied instruments in polymer and jazz history — played by Charlie Parker at Massey Hall (1953) and Ornette Coleman — proving the acoustic and mechanical precision of 1950s PMMA."
    },
    {
      id: "set-scrivania-catalin",
      inv: "PL-1935-CAT-24",
      category: "storiche",
      year: "1930–1939",
      studio: true,
      titleIt: "Set da Scrivania Art Déco in Catalin",
      titleEn: "Art Deco Catalin Desk Set",
      author: "Manifattura industriale Art Déco",
      materialIt: "Resina fenolica colata marmorizzata ambra (Catalin / Bachelite)",
      materialEn: "Cast marbled amber phenolic resin (Catalin / Bakelite)",
      roomIt: "Sala delle Plastiche Storiche",
      roomEn: "Historic Plastics Hall",
      image: "assets/images/work-scrivania.jpg",
      altIt: "Set da scrivania Art Déco in resina fenolica marmorizzata ambra della collezione Plart",
      altEn: "1930s Art Deco marbled amber phenolic resin desk set from the Plart collection",
      descIt: "Linee scalari e venature ambrate profonde caratterizzano questo set da scrittoio in resina fenolica colata: un esempio emblematico di come le plastiche degli anni Trenta conquistarono il lusso accessibile e lo stile Streamline.",
      descEn: "Stepped geometric silhouettes and deep amber marbling define this cast phenolic desk set — an emblem of how 1930s plastics embodied accessible luxury and Streamline elegance."
    },

    /* --- ARTE CONTEMPORANEA (3) --- */
    {
      id: "crown-jewels",
      inv: "PL-1981-CRG-04",
      category: "contemporanea",
      year: "1981",
      titleIt: "Crown Jewels",
      titleEn: "Crown Jewels",
      author: "Tony Cragg",
      materialIt: "Assemblaggio di frammenti e manufatti in polimeri (PE, PP, PS, PVC)",
      materialEn: "Assemblage of found plastic fragments and domestic objects (PE, PP, PS, PVC)",
      roomIt: "Sala Arte Contemporanea",
      roomEn: "Contemporary Art Gallery",
      image: "assets/images/work-crown-jewels.jpg",
      altIt: "Dettaglio reale dell'opera Crown Jewels (1981) di Tony Cragg al Museo Plart",
      altEn: "Detail of Tony Cragg's 1981 artwork Crown Jewels at Museo Plart",
      descIt: "Opera chiave dello scultore britannico Tony Cragg, protagonista nel 2024 di un importante progetto di restauro scientifico e riallestimento condotto dal Centro di Ricerca del Plart in collaborazione con l'Accademia di Belle Arti di Verona, l'Associazione Yococu e lo Studio Tony Cragg.",
      descEn: "A landmark work by British sculptor Tony Cragg, subject of a major 2024 scientific restoration and reinstallation by Plart's Conservation Center with the Academy of Fine Arts of Verona, Associazione Yococu, and Studio Tony Cragg."
    },
    {
      id: "vetrina-design",
      inv: "PL-2020-MOD-14",
      category: "contemporanea",
      year: "1970–Oggi",
      titleIt: "Guframini & Zaha Hadid × Melissa",
      titleEn: "Guframini & Zaha Hadid × Melissa",
      author: "Gufram · Zaha Hadid · Designer contemporanei",
      materialIt: "Poliuretano espanso, PVC stampato a iniezione e polimeri innovativi",
      materialEn: "Expanded polyurethane, injection-molded PVC & innovative polymers",
      roomIt: "Galleria Contemporanea",
      roomEn: "Contemporary Gallery",
      image: "assets/images/work-vetrina-design.jpg",
      altIt: "Vetrina museale del Plart con i Guframini Bocca, Pratone e Cactus accanto alle calzature scultoree di Zaha Hadid per Melissa",
      altEn: "Museo Plart vitrine displaying Guframini Bocca, Pratone, and Cactus beside sculptural Zaha Hadid footwear for Melissa",
      descIt: "Dalle miniature d'autore dei celebri arredi radicali (Bocca, Pratone, Cactus) fino alle architetture indossabili in polimero progettate da Zaha Hadid per Melissa, in dialogo con Andrea Branzi, Riccardo Dalisi, Enrico Baj, Ugo La Pietra e Haim Steinbach.",
      descEn: "From collector miniatures of Radical Design icons (Bocca, Pratone, Cactus) to wearable polymer architecture by Zaha Hadid for Melissa, alongside works by Andrea Branzi, Riccardo Dalisi, Enrico Baj, Ugo La Pietra, and Haim Steinbach."
    },
    {
      id: "sculture-pasta",
      inv: "PL-2019-ISP-31",
      category: "contemporanea",
      year: "2019",
      titleIt: "Architetture Alimentari — In Sintesi Plart",
      titleEn: "Sculptural Pasta — In Sintesi Plart",
      author: "Collezione & Allestimento In Sintesi Plart",
      materialIt: "Polimeri termoformati e resine opache pigmentate",
      materialEn: "Thermoformed polymers and matte pigmented resins",
      roomIt: "Sala Arte Contemporanea",
      roomEn: "Contemporary Art Gallery",
      image: "assets/images/work-pasta.jpg",
      altIt: "Vetrina museale con sculture fuori scala di raviolo, fusillo e penna rigata in polimero giallo (Foto © Maria Covino)",
      altEn: "Museum vitrine displaying oversized raviolo, fusillo, and rigatoni sculptures in matte yellow polymer",
      descIt: "Il fuori-scala pop celebra le geometrie perfette della pasta italiana tradotte in sculture polimeriche: un gioco ironico tra cultura materiale mediterranea, estrusione industriale e linguaggio artistico (Foto © Maria Covino).",
      descEn: "Pop overscaling translates the perfect extrusion geometries of Italian pasta into tactile matte polymer sculptures — a witty dialogue between Mediterranean food culture and industrial molding."
    },

    /* --- DESIGN ANONIMO (3) --- */
    {
      id: "fisarmonica-celluloide",
      inv: "PL-1938-CEL-11",
      category: "anonimo",
      year: "1930–1945",
      studio: true,
      titleIt: "Fisarmonica in Celluloide Madreperlata",
      titleEn: "Mother-of-Pearl Celluloid Accordion",
      author: "Manifattura Schlessmeier · Design anonimo",
      materialIt: "Nitrato di cellulosa (Celluloide) tartarugato e madreperlato, metallo",
      materialEn: "Tortoiseshell and mother-of-pearl cellulose nitrate (Celluloid), metal",
      roomIt: "Sala della Celluloide",
      roomEn: "Celluloid Hall",
      image: "assets/images/work-fisarmonica.jpg",
      altIt: "Fisarmonica storica rivestita in celluloide bordeaux marmorizzato e tasti madreperlati",
      altEn: "Vintage accordion clad in marbled burgundy celluloid with mother-of-pearl keys",
      descIt: "La celluloide conquistò la liuteria popolare del Novecento grazie alla capacità di imitare madreperla e tartaruga con riflessi cangianti e costi accessibili. Questo esemplare documenta l'incredibile perizia artigianale nella lavorazione a fogli del polimero.",
      descEn: "Celluloid transformed popular instrument-making across the 20th century by emulating iridescent mother-of-pearl and tortoiseshell with remarkable artisanal finesse."
    },
    {
      id: "calcolatrice-torpedo",
      inv: "PL-1939-BAK-385",
      category: "anonimo",
      year: "1935–1948",
      studio: true,
      titleIt: "Calcolatrice Meccanica Torpedo",
      titleEn: "Torpedo Mechanical Adding Machine",
      author: "Manifattura Torpedo · Inv. 385",
      materialIt: "Scocca in bachelite nera lucida e tasti in resina urea-formaldeide bicolore",
      materialEn: "Gloss black Bakelite housing and two-tone urea-formaldehyde keys",
      roomIt: "Sala del Design Anonimo",
      roomEn: "Anonymous Design Gallery",
      image: "assets/images/work-torpedo.jpg",
      altIt: "Calcolatrice meccanica d'epoca Torpedo in bachelite nera con tasti turchesi e avorio (Inv. 385)",
      altEn: "Vintage black Bakelite Torpedo adding machine with teal and ivory plastic keys",
      descIt: "Esemplare inventariato nella raccolta storica del Plart (Inv. 385), mostra come i polimeri termoindurenti abbiano trasformato gli strumenti di calcolo e da ufficio in oggetti compatti, durevoli e immediatamente leggibili grazie al codice colore dei tasti.",
      descEn: "Cataloged as Inv. 385 in Plart's permanent archive, demonstrating how thermoset polymers turned mechanical calculators into compact, tactile tools using color-coded plastic keys."
    },
    {
      id: "disco-vogue",
      inv: "PL-1946-VIN-44",
      category: "anonimo",
      year: "1946",
      studio: true,
      titleIt: "Vogue Picture Record «Clementine»",
      titleEn: "Vogue Picture Record «Clementine»",
      author: "Sav-Way Industries, Detroit · Sonny Dunham Orchestra",
      materialIt: "Anima in alluminio laminata con illustrazione e vinile trasparente inciso",
      materialEn: "Aluminum core laminated with printed illustration and clear grooved vinyl",
      roomIt: "Sala del Design Anonimo",
      roomEn: "Anonymous Design Gallery",
      image: "assets/images/work-disco.jpg",
      altIt: "Raro disco illustrato Vogue Picture Record del 1946 in vinile trasparente laminato",
      altEn: "Rare 1946 Vogue Picture Record laminated in transparent grooved vinyl",
      descIt: "Prodotti a Detroit tra il 1946 e il 1947, i rarissimi Vogue Picture Records racchiudevano illustrazioni a colori sotto uno strato trasparente di vinile inciso: un perfetto ponte tra industria discografica, grafica popolare e innovazione polimerica.",
      descEn: "Produced in Detroit in 1946–47, rare Vogue Picture Records sealed color illustrations beneath clear grooved vinyl — uniting music, popular illustration, and polymer engineering."
    }
  ],

  /* 4 Education Tracks — 4 UNIQUE Official Images! */
  educationTracks: {
    scuole: {
      image: "assets/images/edu-scuole.jpg",
      altIt: "Tavolo creativo con tappi in plastica e materiali di riuso nei laboratori scolastici della Fondazione Plart",
      altEn: "Creative table with plastic caps and upcycling materials during school workshops at Fondazione Plart",
      titleIt: "Scuole primarie e secondarie",
      titleEn: "Primary & Secondary Schools",
      leadIt: "Visite guidate interattive tra la Collezione Permanente e Plart Vision progettate per stimolare curiosità scientifica, lettura critica del design e consapevolezza ecologica.",
      leadEn: "Interactive guided tours across the Permanent Collection and Plart Vision designed to spark scientific curiosity, design literacy, and ecological awareness.",
      itemsIt: [
        { name: "Detective dei Polimeri (Primaria & Secondaria I grado)", detail: "Riconoscere bachelite, celluloide e bioplastiche attraverso gioco tattile, storie d'invenzioni e caccia al design in sala." },
        { name: "Design, Riciclo e Futuro Circolare (Secondaria II grado)", detail: "Percorso tra la collezione storica e la galleria immersiva Plart Vision dedicato a sostenibilità, ciclo di vita dei materiali ed ecodesign." },
        { name: "Agevolazioni scolastiche", detail: "Ingresso gratuito per docenti accompagnatori e studenti con disabilità; tariffa dedicata studenti €6 fino a 25 anni. Prenotazione obbligatoria per classi." }
      ],
      itemsEn: [
        { name: "Polymer Detectives (Primary & Middle School)", detail: "Identify Bakelite, celluloid, and bioplastics through tactile inquiry, invention stories, and guided gallery discovery." },
        { name: "Design, Recycling & Circular Futures (High School)", detail: "A combined path across historic holdings and Plart Vision examining sustainability, material lifecycles, and ecodesign." },
        { name: "School Conditions", detail: "Free admission for accompanying teachers and visitors with disabilities; €6 student rate up to age 25. Advance booking required for school groups." }
      ]
    },
    universita: {
      image: "assets/images/edu-universita.jpg",
      altIt: "Studenti universitari e tirocinanti al lavoro sotto le volte della Fondazione Plart a Napoli",
      altEn: "University students and design interns working beneath the vaulted halls of Fondazione Plart in Naples",
      titleIt: "Università, Accademie e Tirocini",
      titleEn: "Universities, Academies & Internships",
      leadIt: "Il Plart collabora stabilmente con università e accademie italiane ed europee per tirocini formativi, tesi di laurea specialistiche in restauro dei polimeri e mostre-laboratorio.",
      leadEn: "Plart maintains ongoing partnerships with Italian and European universities and fine arts academies for conservation internships, specialist theses, and exhibition labs.",
      itemsIt: [
        { name: "Tirocini in Conservazione e Restauro", detail: "Accesso guidato al laboratorio di ricerca e alla biblioteca specialistica su polimeri sintetici, catalogazione e diagnostica." },
        { name: "Co-progettazione con Accademie", detail: "Percorsi espositivi con gli studenti, come «METAMORPHOSIS» (2026) con l'Accademia di Belle Arti di Napoli e il restauro con l'Accademia di Verona." },
        { name: "Consultazione archivio e biblioteca", detail: "Su appuntamento scrivendo a i.profeta@plart.it o info@plart.it." }
      ],
      itemsEn: [
        { name: "Conservation & Restoration Internships", detail: "Guided access to the polymer research lab and specialist library covering synthetic heritage cataloging and diagnostics." },
        { name: "Academy Co-Curated Projects", detail: "Student exhibition pipelines such as «METAMORPHOSIS» (2026) with ABANA and joint restorations with Verona Fine Arts Academy." },
        { name: "Archive & Library Consultation", detail: "By appointment via i.profeta@plart.it or info@plart.it." }
      ]
    },
    famiglie: {
      image: "assets/images/edu-famiglie.jpg",
      altIt: "Bambini e famiglie impegnati nella costruzione di alberi creativi con materiali di riciclo al Museo Plart",
      altEn: "Families and children assembling colorful recycled trees during creative workshops at Museo Plart",
      titleIt: "Famiglie e Laboratori Creativi",
      titleEn: "Families & Creative Labs",
      leadIt: "Esperienze pensate per condividere la meraviglia del colore, delle forme pop e del riuso creativo insieme a bambini e ragazzi.",
      leadEn: "Shared experiences exploring pop forms, vibrant color, and creative upcycling together with children and teens.",
      itemsIt: [
        { name: "Ingresso gratuito fino a 5 anni", detail: "I più piccoli entrano sempre gratuitamente accompagnati da un adulto." },
        { name: "Atelier del Riuso Creativo", detail: "Laboratori periodici su upcycling, costruzione di micro-architetture e narrazione materica ispirata a Bruno Munari e al design radicale." },
        { name: "Percorso Plart Vision per tutte le età", detail: "La galleria immersiva rende immediata e spettacolare la storia della plastica e dell'ecologia anche per i giovani visitatori." }
      ],
      itemsEn: [
        { name: "Free entry under age 5", detail: "Young children always enter free when accompanied by an adult." },
        { name: "Creative Upcycling Studios", detail: "Periodic workshops on reuse, playful micro-structures, and material storytelling inspired by Bruno Munari and Radical Design." },
        { name: "All-Ages Plart Vision Experience", detail: "The immersive gallery makes polymer history and ecological responsibility immediately engaging for young audiences." }
      ]
    },
    workshop: {
      image: "assets/images/edu-workshop.jpg",
      altIt: "Progettisti e partecipanti intorno al tavolo da disegno durante un workshop di architettura e design al Plart",
      altEn: "Designers and workshop participants sketching architectural concepts around a studio table at Plart",
      titleIt: "Archivio Storico dei Workshop (dal 2008)",
      titleEn: "Historical Workshop Archive (Since 2008)",
      leadIt: "Oltre quindici anni di laboratori sperimentali sul riuso, l'ecodesign e la conservazione del design contemporaneo con curatori e progettisti internazionali.",
      leadEn: "More than fifteen years of experimental workshops on reuse, ecodesign, and the conservation of contemporary design with international curators.",
      itemsIt: [
        { name: "Conservare il design (2017)", detail: "Seminario intensivo dedicato alle pratiche conservative sugli arredi e prototipi in polimero del Novecento." },
        { name: "Quanta vita c'è in un albero (2017)", detail: "Laboratorio sul rapporto tra materiali naturali, sintesi artificiale e sostenibilità ambientale." },
        { name: "I satelliti della cultura (2016) & Plastic Village (2015)", detail: "Cantieri partecipativi di progettazione urbana, upcycling e creatività condivisa curati con Cherubino Gambardella." }
      ],
      itemsEn: [
        { name: "Conservare il design (2017)", detail: "Intensive seminar on conservation methodologies for 20th-century polymer furniture and prototypes." },
        { name: "Quanta vita c'è in un albero (2017)", detail: "Workshop examining the dialogue between organic matter, synthetic materials, and sustainability." },
        { name: "I satelliti della cultura (2016) & Plastic Village (2015)", detail: "Participatory urban design and upcycling labs curated with Cherubino Gambardella." }
      ]
    }
  },

  protocolSteps: [
    {
      step: "01",
      titleIt: "Diagnostica polimerica",
      titleEn: "Polymer Diagnostics",
      descIt: "Identificazione non invasiva dei polimeri e degli additivi mediante strumentazione analitica e spettroscopia per prevenire reazioni di degrado.",
      descEn: "Non-invasive identification of polymers and additives via analytical spectroscopy to anticipate chemical degradation."
    },
    {
      step: "02",
      titleIt: "Catalogazione scientifica",
      titleEn: "Scientific Cataloging",
      descIt: "Compilazione di schede mirate di natura artistica, storica, materica e tecnologica, integrate da interviste dirette ad artisti e designer.",
      descEn: "Dedicated artistic, historical, material, and technological cataloging records enriched with direct artist and designer interviews."
    },
    {
      step: "03",
      titleIt: "Conservazione preventiva",
      titleEn: "Preventive Conservation",
      descIt: "Controllo di microclima, radiazioni UV, ventilazione delle teche e condition report per mostre temporanee, imballaggi e prestiti museali.",
      descEn: "Microclimate management, UV filtration, vitrine ventilation, and condition reporting for loans, packing, and temporary shows."
    },
    {
      step: "04",
      titleIt: "Restauro e riallestimento",
      titleEn: "Restoration & Reinstallation",
      descIt: "Interventi calibrati di pulitura e consolidamento (secondo standard europei POPART e rete PHEA) in cooperazione con accademie e atenei.",
      descEn: "Tailored cleaning and stabilization interventions following European POPART and PHEA standards in partnership with academies and universities."
    }
  ],

  network: [
    { name: "PHEA — Plastics Heritage Association", roleIt: "Membro fondatore dal 2018", roleEn: "Founding member since 2018" },
    { name: "CNR — Consiglio Nazionale delle Ricerche", roleIt: "Ricerca materiali & mostre scientifiche", roleEn: "Materials research & science exhibitions" },
    { name: "Politecnico di Torino", roleIt: "Comitato scientifico & design sistemico", roleEn: "Scientific committee & systemic design" },
    { name: "Università di Napoli Federico II", roleIt: "Convenzioni didattiche & DICEA", roleEn: "Academic agreements & DICEA" },
    { name: "Accademia di Belle Arti di Napoli", roleIt: "Mostre congiunte & Plastics Heritage Congress", roleEn: "Joint exhibitions & Plastics Heritage Congress" },
    { name: "Accademia di Belle Arti di Verona", roleIt: "Convenzione restauro «Crown Jewels»", roleEn: "«Crown Jewels» conservation agreement" },
    { name: "Sapienza Università di Roma", roleIt: "Tesi di ricerca & tirocini conservazione", roleEn: "Research theses & conservation internships" },
    { name: "Triennale Milano — Giacimenti del Design", roleIt: "Rete nazionale del design italiano", roleEn: "Italian Design Heritage Network" },
    { name: "Kartell Museo · ADAM Brussels · Science Museum", roleIt: "Network museale europeo PHEA", roleEn: "European PHEA museum network" },
    { name: "Fondazione Pistoletto Cittadellarte", roleIt: "Collaborazioni espositive («Sub Rosa»)", roleEn: "Exhibition partnerships («Sub Rosa»)" }
  ],

  governance: {
    cda: [
      { name: "Maria Pia Incutti", roleIt: "Presidente e Fondatrice", roleEn: "President & Founder" },
      { name: "Salvatore Paliotto", roleIt: "Presidente Onorario e Co-fondatore", roleEn: "Honorary President & Co-founder" },
      { name: "Rossella Paliotto", roleIt: "Direttore Generale e Consigliere di Amministrazione", roleEn: "General Director & Board Member" },
      { name: "Umberto Paliotto", roleIt: "Consigliere di Amministrazione", roleEn: "Board Member" },
      { name: "Flavio Ponticello", roleIt: "Consigliere di Amministrazione", roleEn: "Board Member" },
      { name: "Alex Cepernich", roleIt: "Consigliere di Amministrazione", roleEn: "Board Member" }
    ],
    comitato: [
      { name: "Prof. Arch. Luigi Bistagnino", roleIt: "Politecnico di Torino", roleEn: "Politecnico di Torino" },
      { name: "Prof.ssa Giovanna Cassese", roleIt: "Presidente ISIA Faenza", roleEn: "President, ISIA Faenza" },
      { name: "Prof. Giuseppe Furlanis", roleIt: "Già Presidente CNAM — Alta Formazione Artistica (AFAM)", roleEn: "Former President, CNAM / AFAM" },
      { name: "Maestro Mimmo Jodice", roleIt: "Artista e Fotografo", roleEn: "Artist & Photographer" },
      { name: "Prof. Luigi Nicolais", roleIt: "Presidente Fondazione Real Sito di Carditello", roleEn: "President, Fondazione Real Sito di Carditello" },
      { name: "Dott.ssa Anty Pansera", roleIt: "Critico e Storico del Design", roleEn: "Design Critic & Historian" },
      { name: "Prof. Arch. Pierpaolo Peruccio", roleIt: "Politecnico di Torino", roleEn: "Politecnico di Torino" },
      { name: "Dott.ssa Rosanna Purchia", roleIt: "Manager culturale e amministratrice pubblica", roleEn: "Cultural Manager & Public Administrator" },
      { name: "Prof. Nicola Spinosa", roleIt: "Già Sovrintendente per il Polo Museale di Napoli", roleEn: "Former Superintendent, Polo Museale di Napoli" }
    ],
    staff: [
      { name: "Segreteria Generale", roleIt: "Informazioni, visite e prenotazioni gruppi", roleEn: "General inquiries & group bookings", email: "info@plart.it", tel: "+39 081 195 65 703" },
      { name: "Iole Profeta", roleIt: "Conservazione, restauro e cura collezione permanente", roleEn: "Conservation, restoration & permanent collection", email: "i.profeta@plart.it" },
      { name: "Roberta Avallone", roleIt: "Coordinamento eventi, location e attività culturali", roleEn: "Events, venue rental & cultural activities", email: "r.avallone@plart.it" },
      { name: "Anna Petrazzuolo", roleIt: "Valorizzazione e comunicazione", roleEn: "Enhancement & communications", email: "a.petrazzuolo@plart.it" },
      { name: "Ufficio Stampa", roleIt: "Cartelle stampa, accrediti e immagini HR", roleEn: "Press releases, accreditation & HR imagery", email: "ufficiostampa@plart.it", tel: "+39 081 195 65 703" }
    ]
  },

  digitalGuide: [
    {
      stop: "01",
      roomIt: "Atrio & Sale delle Origini (1855–1939)",
      roomEn: "Entrance & Origins Halls (1855–1939)",
      duration: "15 min",
      descIt: "Scopri come la ricerca di un sostituto dell'avorio portò alla Parkesina, alla Celluloide e alla Bachelite, cambiando per sempre oggetti quotidiani, strumenti musicali e radio.",
      descEn: "Trace how the search for an ivory substitute sparked Parkesine, Celluloid, and Bakelite, forever reshaping everyday objects, musical instruments, and tabletop radios."
    },
    {
      stop: "02",
      roomIt: "Sala della Celluloide & Design Anonimo",
      roomEn: "Celluloid Hall & Anonymous Design",
      duration: "15 min",
      descIt: "Centinaia di manufatti — fisarmoniche madreperlate, calcolatrici, vinili illustrati, gioielli ed elettrodomestici — raccontano la storia sociale del colore nel Novecento.",
      descEn: "Hundreds of artifacts — celluloid accordions, calculators, picture records, jewelry, and appliances — narrate the social history of 20th-century color."
    },
    {
      stop: "03",
      roomIt: "Galleria del Design Radicale & Arte Contemporanea",
      roomEn: "Radical Design & Contemporary Art Gallery",
      duration: "20 min",
      descIt: "I prototipi in poliuretano firmati Gufram (Cactus, Pratone, Capitello, Pavé Piuma) e l'ABS di Ettore Sottsass in dialogo con Tony Cragg, Zaha Hadid, Enrico Baj e Andrea Branzi.",
      descEn: "Original Gufram polyurethane prototypes (Cactus, Pratone, Capitello, Pavé Piuma) and Ettore Sottsass's ABS icons in dialogue with Tony Cragg, Zaha Hadid, Enrico Baj, and Andrea Branzi."
    },
    {
      stop: "04",
      roomIt: "Plart Vision — Galleria Immersiva",
      roomEn: "Plart Vision — Immersive Gallery",
      duration: "20 min",
      descIt: "Concludi la visita nei 100 mq di proiezioni HD, teche olografiche e riflessione interattiva sulla sostenibilità e sulle bioplastiche del domani.",
      descEn: "Conclude inside 100 sqm of HD projections, holographic vitrines, and interactive perspectives on sustainability and tomorrow's bioplastics."
    }
  ],

  faqs: [
    {
      qIt: "È necessario prenotare il biglietto online prima della visita?",
      qEn: "Do I need to book tickets online before visiting?",
      aIt: "No per i visitatori individuali: i biglietti sono acquistabili direttamente in biglietteria al momento dell'arrivo in Via Giuseppe Martucci 48 a Napoli. La prenotazione anticipata è raccomandata esclusivamente per gruppi superiori a 10 persone e obbligatoria per le scolaresche.",
      aEn: "No for individual visitors: tickets are purchased on site upon arrival at Via Giuseppe Martucci 48 in Naples. Advance reservation is recommended only for groups larger than 10 and required for school classes."
    },
    {
      qIt: "Qual è la differenza tra la sede di Napoli e quella di Torino?",
      qEn: "What is the difference between the Naples and Turin venues?",
      aIt: "La sede di Napoli (Via Giuseppe Martucci 48, Chiaia) è il museo storico aperto regolarmente al pubblico con la collezione permanente, Plart Vision, il laboratorio di restauro e la sala conferenze. La sede di Torino — Plartwo (Via Francesco Cigna 112, Barriera di Milano) è il polo culturale e progetto di rigenerazione urbana di 3.000 mq realizzato con l'architetto Alex Cepernich accanto al Museo Ettore Fico.",
      aEn: "The Naples venue (Via Giuseppe Martucci 48, Chiaia) is the main public museum housing the permanent collection, Plart Vision, conservation laboratory, and conference hall. The Turin venue — Plartwo (Via Francesco Cigna 112, Barriera di Milano) is the 3,000 sqm cultural regeneration hub designed by architect Alex Cepernich adjacent to Museo Ettore Fico."
    },
    {
      qIt: "Come funziona l'ingresso con Campania Artecard?",
      qEn: "How does Campania Artecard work at Fondazione Plart?",
      aIt: "Fondazione Plart aderisce al circuito Campania Artecard. Alla biglietteria viene scansionato il QR code del pass: il codice 01 garantisce l'ingresso gratuito, il codice 02 prevede il biglietto intero e il codice 03 applica lo sconto del 50%, in base alla tipologia di pass attivata.",
      aEn: "Fondazione Plart participates in Campania Artecard. At the ticket desk your pass QR code is scanned: code 01 grants free entry, code 02 applies standard admission, and code 03 grants a 50% discount depending on your pass tier."
    },
    {
      qIt: "Quanto dura in media la visita tra Collezione Permanente e Plart Vision?",
      qEn: "How long does a combined visit to the Permanent Collection and Plart Vision take?",
      aIt: "Consigliamo di prevedere tra 60 e 90 minuti per visitare con calma le sale storiche, il nucleo di Design Radicale e il percorso multimediale immersivo Plart Vision. L'ultimo ingresso è consentito 45 minuti prima della chiusura.",
      aEn: "We recommend allowing 60 to 90 minutes to enjoy the historic plastics halls, the Radical Design icons, and the Plart Vision immersive gallery. Last admission is 45 minutes before closing."
    },
    {
      qIt: "È possibile affittare gli spazi del Plart per conferenze o eventi aziendali?",
      qEn: "Can Fondazione Plart spaces be rented for conferences or corporate events?",
      aIt: "Sì. La sede di Napoli dispone di circa 1.000 mq articolati in sale espositive, area eventi e sala conferenze attrezzata fino a 100 posti con proiettore, impianto acustico e cabina di regia. Puoi inviare una richiesta direttamente dal modulo dedicato nella sezione La Fondazione o scrivere a r.avallone@plart.it.",
      aEn: "Yes. The Naples venue spans approximately 1,000 sqm with exhibition galleries, an events area, and a 100-seat conference hall equipped with projector, sound system, and control booth. Use the venue inquiry form in the Foundation section or email r.avallone@plart.it."
    }
  ]
};
