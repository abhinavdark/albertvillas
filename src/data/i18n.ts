import type { Locale, PropertyType } from "./types";

export interface Dictionary {
  nav: {
    properties: string;
    rentals: string;
    services: string;
    about: string;
    sell: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    langLabel: string;
  };
  hero: {
    locationLine: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    positioning: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statRentalsLabel: string;
    statYearsLabel: string;
    statDeptsLabel: string;
    searchKeywordPlaceholder: string;
    searchModeAll: string;
    searchModeRental: string;
    searchModeSale: string;
    searchTypeAll: string;
    searchAreaAll: string;
    searchSubmit: string;
  };
  sections: {
    featuredTitle: string;
    featuredIntro: string;
    featuredCta: string;
    enclavesTitle: string;
    enclavesIntro: string;
    collectionsTitle: string;
    collectionsIntro: string;
    rentalsBandTitle: string;
    rentalsBandBody: string;
    rentalsBandCta: string;
    rentalsBandSecondary: string;
    statementText: string;
    heritageTitle: string;
    heritageBody: string;
    sellTitle: string;
    sellBody: string;
    sellCta: string;
    contactTitle: string;
    contactIntro: string;
    contactOfficeLabel: string;
    contactHoursLabel: string;
    contactPhoneLabel: string;
    contactEmergencyNote: string;
  };
  propertyTypes: Record<PropertyType, string>;
  catalogue: {
    title: string;
    intro: string;
    tabAll: string;
    tabRentals: string;
    tabSales: string;
    filterKeyword: string;
    filterArea: string;
    filterType: string;
    filterBeds: string;
    filterBaths: string;
    filterMinSqm: string;
    filterMaxPrice: string;
    sortLabel: string;
    sortCurated: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAreaDesc: string;
    resetFilters: string;
    openFilters: string;
    closeFilters: string;
    resultsCount: string;
    emptyTitle: string;
    emptyBody: string;
    loadMore: string;
    perNightFrom: string;
    priceOnRequest: string;
    liveNotice: string;
  };
  detail: {
    backToCatalogue: string;
    viewGallery: string;
    priceLabel: string;
    builtAreaLabel: string;
    plotAreaLabel: string;
    bedroomsLabel: string;
    bathroomsLabel: string;
    capacityLabel: string;
    refLabel: string;
    overviewTitle: string;
    amenitiesTitle: string;
    locationTitle: string;
    locationPrivacyNote: string;
    enquiryTitle: string;
    enquiryIntro: string;
    whatsappBtn: string;
    relatedTitle: string;
  };
  form: {
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    messageLabel: string;
    pathwayLabel: string;
    pathwayBuy: string;
    pathwayRent: string;
    pathwaySell: string;
    pathwayManage: string;
    submit: string;
    validationError: string;
    pendingTitle: string;
    pendingBody: string;
    openMailto: string;
    openWhatsapp: string;
  };
  footer: {
    tagline: string;
    exploreHeading: string;
    contactHeading: string;
    legalHeading: string;
    privacyLink: string;
    rights: string;
    sourceNote: string;
  };
  units: {
    beds: string;
    baths: string;
    guests: string;
    sqm: string;
  };
  badges: {
    rental: string;
    sale: string;
    petFriendly: string;
    seaView: string;
    privatePool: string;
    beachfront: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  es: {
    nav: {
      properties: "Propiedades",
      rentals: "Alquiler vacacional",
      services: "Servicios",
      about: "Historia",
      sell: "Vender",
      contact: "Contacto",
      cta: "Contactar",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      langLabel: "Idioma",
    },
    hero: {
      locationLine: "Alcossebre · Costa Azahar · Castellón",
      headlineLine1: "Arquitectura",
      headlineLine2: "mediterránea",
      headlineLine3: "desde 1980",
      positioning:
        "Agencia familiar en Calle Colón, 15. Alquiler vacacional, compraventa, construcción y gestión integral de viviendas en Alcossebre y Peñíscola.",
      ctaPrimary: "Explorar cartera",
      ctaSecondary: "Solicitar visita",
      statRentalsLabel: "Alojamientos publicados en Alcossebre y Peñíscola",
      statYearsLabel: "Años como agencia familiar local",
      statDeptsLabel: "Departamentos propios bajo un mismo techo",
      searchKeywordPlaceholder: "Buscar por nombre, playa o ref...",
      searchModeAll: "Todo",
      searchModeRental: "Alquiler vacacional",
      searchModeSale: "Venta",
      searchTypeAll: "Todos los tipos",
      searchAreaAll: "Todas las zonas",
      searchSubmit: "Buscar",
    },
    sections: {
      featuredTitle: "Selección en Alcossebre",
      featuredIntro:
        "Villas independientes con jardín privado y apartamentos frente al mar publicados en nuestro portal oficial.",
      featuredCta: "Ver catálogo completo",
      enclavesTitle: "Enclaves de la Costa Azahar",
      enclavesIntro:
        "Conocimiento directo de cada playa, puerto y ladera desde nuestra oficina en Alcossebre.",
      collectionsTitle: "Colecciones",
      collectionsIntro:
        "Explore las categorías activas de nuestra cartera con acceso directo a cada filtro.",
      rentalsBandTitle: "Alquiler vacacional y gestión para propietarios",
      rentalsBandBody:
        "Gestionamos 72 alojamientos vacacionales entre Alcossebre (56) y Peñíscola (16), con check-in presencial, limpieza profesional, atención en cuatro idiomas y mantenimiento todo el año.",
      rentalsBandCta: "Ver alquileres vacacionales",
      rentalsBandSecondary: "Gestión para propietarios",
      statementText:
        "Desde 1980 acompañamos a familias, viajeros y propietarios en Alcossebre con trato cercano, claridad en cada gestión y presencia real durante todo el año.",
      heritageTitle: "Cuatro décadas en Calle Colón",
      heritageBody:
        "Albert Villas nació como una pequeña empresa familiar en Alcossebre. Hoy reúne seis especialidades para que comprar, alquilar, reformar o mantener una vivienda resulte sencillo y transparente.",
      sellTitle: "¿Quiere vender o poner en alquiler su vivienda?",
      sellBody:
        "Realizamos valoraciones ajustadas al mercado real de Alcossebre y preparamos cada operación con fotografía cuidada, difusión internacional y acompañamiento hasta notaría.",
      sellCta: "Solicitar valoración",
      contactTitle: "Oficina en Alcossebre",
      contactIntro:
        "Atención presencial, telefónica y por WhatsApp en español, inglés, alemán y francés.",
      contactOfficeLabel: "Dirección",
      contactHoursLabel: "Horario",
      contactPhoneLabel: "Teléfonos",
      contactEmergencyNote: "Solo emergencias",
    },
    propertyTypes: {
      villa: "Villa",
      apartment: "Apartamento",
      penthouse: "Ático dúplex",
      townhouse: "Adosado",
      plot: "Parcela",
    },
    catalogue: {
      title: "Catálogo de propiedades",
      intro:
        "Alojamientos vacacionales verificados en nuestro portal activo y vías directas para consultar la cartera completa de venta.",
      tabAll: "Todo",
      tabRentals: "Alquiler vacacional",
      tabSales: "Venta",
      filterKeyword: "Búsqueda o referencia",
      filterArea: "Zona",
      filterType: "Tipo",
      filterBeds: "Dormitorios mín.",
      filterBaths: "Baños mín.",
      filterMinSqm: "Superficie mín. (m²)",
      filterMaxPrice: "Precio máx. (€)",
      sortLabel: "Ordenar",
      sortCurated: "Selección editorial",
      sortPriceAsc: "Precio: menor a mayor",
      sortPriceDesc: "Precio: mayor a menor",
      sortAreaDesc: "Mayor superficie",
      resetFilters: "Restablecer filtros",
      openFilters: "Filtros",
      closeFilters: "Cerrar filtros",
      resultsCount: "propiedades encontradas",
      emptyTitle: "Sin resultados con estos filtros",
      emptyBody:
        "Pruebe a ampliar la búsqueda o contacte directamente con nuestra oficina para consultar disponibilidad fuera de catálogo.",
      loadMore: "Mostrar más",
      perNightFrom: "desde",
      priceOnRequest: "Consultar precio",
      liveNotice:
        "Nota de datos: los alojamientos vacacionales mostrados provienen del portal público oficial (apartamentos-alcoceber.es). Para el inventario actualizado de venta de albert-villas.es, solicite el dossier directo a nuestro equipo.",
    },
    detail: {
      backToCatalogue: "Volver al catálogo",
      viewGallery: "Abrir galería",
      priceLabel: "Tarifa orientativa",
      builtAreaLabel: "Superficie",
      plotAreaLabel: "Parcela / Jardín",
      bedroomsLabel: "Dormitorios",
      bathroomsLabel: "Baños",
      capacityLabel: "Capacidad",
      refLabel: "Referencia",
      overviewTitle: "Descripción de la vivienda",
      amenitiesTitle: "Equipamiento destacado",
      locationTitle: "Entorno y ubicación",
      locationPrivacyNote:
        "Mostramos únicamente la zona aproximada para preservar la privacidad de los propietarios. La ubicación exacta se confirma al concertar visita o reserva.",
      enquiryTitle: "Consultar esta vivienda",
      enquiryIntro:
        "Escríbanos para confirmar fechas, disponibilidad o concertar una visita privada.",
      whatsappBtn: "Consultar por WhatsApp",
      relatedTitle: "Otras viviendas en la zona",
    },
    form: {
      nameLabel: "Nombre completo",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono (opcional)",
      messageLabel: "Mensaje",
      pathwayLabel: "Tipo de consulta",
      pathwayBuy: "Comprar una vivienda",
      pathwayRent: "Alquiler vacacional",
      pathwaySell: "Vender o valorar mi vivienda",
      pathwayManage: "Gestión integral de alquiler",
      submit: "Preparar consulta",
      validationError: "Revise los campos marcados antes de continuar.",
      pendingTitle: "Envío directo pendiente de integración CRM",
      pendingBody:
        "Este sitio aún no envía datos a un servidor CRM. Puede enviar su consulta ahora mismo con el mensaje pre-rellenado por correo o WhatsApp.",
      openMailto: "Abrir en correo",
      openWhatsapp: "Enviar por WhatsApp",
    },
    footer: {
      tagline: "Agencia inmobiliaria y alquiler vacacional familiar en Alcossebre desde 1980.",
      exploreHeading: "Explorar",
      contactHeading: "Oficina",
      legalHeading: "Información legal",
      privacyLink: "Aviso legal y privacidad",
      rights: "Albert Villas Alcossebre S.L.",
      sourceNote:
        "Datos públicos verificados de apartamentos-alcoceber.es. Fotografías propiedad de Albert Villas.",
    },
    units: {
      beds: "dorm.",
      baths: "baños",
      guests: "pers.",
      sqm: "m²",
    },
    badges: {
      rental: "Alquiler",
      sale: "Venta",
      petFriendly: "Adm. mascotas",
      seaView: "Vistas al mar",
      privatePool: "Piscina privada",
      beachfront: "Primera línea",
    },
  },
  en: {
    nav: {
      properties: "Properties",
      rentals: "Holiday rentals",
      services: "Services",
      about: "Heritage",
      sell: "Sell",
      contact: "Contact",
      cta: "Enquire",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langLabel: "Language",
    },
    hero: {
      locationLine: "Alcossebre · Costa Azahar · Castellón",
      headlineLine1: "Mediterranean",
      headlineLine2: "coastal living",
      headlineLine3: "since 1980",
      positioning:
        "Family-run agency at Calle Colón, 15. Holiday rentals, real estate sales, construction, and year-round property care across Alcossebre and Peñíscola.",
      ctaPrimary: "Explore portfolio",
      ctaSecondary: "Book a viewing",
      statRentalsLabel: "Active holiday rentals across Alcossebre & Peñíscola",
      statYearsLabel: "Years as a family-run local agency",
      statDeptsLabel: "In-house departments under one roof",
      searchKeywordPlaceholder: "Search by name, beach, or ref...",
      searchModeAll: "All",
      searchModeRental: "Holiday rentals",
      searchModeSale: "For sale",
      searchTypeAll: "All property types",
      searchAreaAll: "All areas",
      searchSubmit: "Search",
    },
    sections: {
      featuredTitle: "Selected in Alcossebre",
      featuredIntro:
        "Private-garden villas and frontline sea apartments drawn directly from our active portfolio.",
      featuredCta: "View full catalogue",
      enclavesTitle: "Costa Azahar enclaves",
      enclavesIntro:
        "First-hand knowledge of every beach, marina, and hillside from our office in Alcossebre.",
      collectionsTitle: "Collections",
      collectionsIntro:
        "Browse active categories across our portfolio and jump straight to filtered views.",
      rentalsBandTitle: "Holiday rentals & owner management",
      rentalsBandBody:
        "We manage 72 holiday accommodations across Alcossebre (56) and Peñíscola (16), backed by in-person check-in, professional cleaning, four-language support, and year-round maintenance.",
      rentalsBandCta: "Browse holiday rentals",
      rentalsBandSecondary: "Owner management",
      statementText:
        "Since 1980 we have guided families, guests, and homeowners in Alcossebre with personal hospitality, clear advice, and a permanent local presence.",
      heritageTitle: "Four decades on Calle Colón",
      heritageBody:
        "Founded as a small family business in Alcossebre, Albert Villas brings six complementary departments together so buying, renting, renovating, or maintaining a home stays straightforward.",
      sellTitle: "Selling or letting your property?",
      sellBody:
        "We provide grounded local valuations, calm editorial presentation, international buyer reach, and steady coordination through closing at the notary.",
      sellCta: "Request a valuation",
      contactTitle: "Alcossebre office",
      contactIntro:
        "Speak with our team in person, by phone, or via WhatsApp in Spanish, English, German, and French.",
      contactOfficeLabel: "Address",
      contactHoursLabel: "Opening hours",
      contactPhoneLabel: "Telephone",
      contactEmergencyNote: "Emergencies only",
    },
    propertyTypes: {
      villa: "Villa",
      apartment: "Apartment",
      penthouse: "Duplex penthouse",
      townhouse: "Townhouse",
      plot: "Plot",
    },
    catalogue: {
      title: "Property catalogue",
      intro:
        "Verified holiday rentals from our active portal alongside direct advisory routes for the full sales inventory.",
      tabAll: "All",
      tabRentals: "Holiday rentals",
      tabSales: "For sale",
      filterKeyword: "Keyword or reference",
      filterArea: "Area",
      filterType: "Property type",
      filterBeds: "Min. bedrooms",
      filterBaths: "Min. bathrooms",
      filterMinSqm: "Min. area (m²)",
      filterMaxPrice: "Max. price (€)",
      sortLabel: "Sort",
      sortCurated: "Editorial order",
      sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low",
      sortAreaDesc: "Largest built area",
      resetFilters: "Reset filters",
      openFilters: "Filters",
      closeFilters: "Close filters",
      resultsCount: "properties found",
      emptyTitle: "No properties match these filters",
      emptyBody:
        "Widen your criteria or contact our office directly for upcoming availability and private sales listings.",
      loadMore: "Load more",
      perNightFrom: "from",
      priceOnRequest: "Price on request",
      liveNotice:
        "Data provenance: holiday rentals shown are verified from our live public portal (apartamentos-alcoceber.es). For the current sales dossier from albert-villas.es, contact our sales desk directly.",
    },
    detail: {
      backToCatalogue: "Back to catalogue",
      viewGallery: "Open gallery",
      priceLabel: "Guide rate",
      builtAreaLabel: "Built area",
      plotAreaLabel: "Plot / Garden",
      bedroomsLabel: "Bedrooms",
      bathroomsLabel: "Bathrooms",
      capacityLabel: "Capacity",
      refLabel: "Reference",
      overviewTitle: "Architectural overview",
      amenitiesTitle: "Key features",
      locationTitle: "Area & setting",
      locationPrivacyNote:
        "Only the approximate enclave is shown to protect homeowner privacy. Exact address details are shared when confirming a viewing or booking.",
      enquiryTitle: "Enquire about this home",
      enquiryIntro:
        "Reach out to confirm dates, seasonal rates, or arrange a private viewing.",
      whatsappBtn: "Message on WhatsApp",
      relatedTitle: "More homes nearby",
    },
    form: {
      nameLabel: "Full name",
      emailLabel: "Email address",
      phoneLabel: "Phone (optional)",
      messageLabel: "Message",
      pathwayLabel: "Enquiry type",
      pathwayBuy: "Buying a home",
      pathwayRent: "Holiday rental stay",
      pathwaySell: "Selling or valuation",
      pathwayManage: "Owner rental management",
      submit: "Prepare enquiry",
      validationError: "Please check the highlighted fields before continuing.",
      pendingTitle: "Direct CRM submission pending",
      pendingBody:
        "No live CRM endpoint is connected yet. Send your pre-filled enquiry immediately via email or WhatsApp below.",
      openMailto: "Open email draft",
      openWhatsapp: "Send via WhatsApp",
    },
    footer: {
      tagline: "Family-run real estate and holiday rental agency in Alcossebre since 1980.",
      exploreHeading: "Explore",
      contactHeading: "Office",
      legalHeading: "Legal",
      privacyLink: "Legal notice & privacy",
      rights: "Albert Villas Alcossebre S.L.",
      sourceNote:
        "Verified public details from apartamentos-alcoceber.es. Photography © Albert Villas.",
    },
    units: {
      beds: "beds",
      baths: "baths",
      guests: "guests",
      sqm: "m²",
    },
    badges: {
      rental: "Rental",
      sale: "Sale",
      petFriendly: "Pet friendly",
      seaView: "Sea view",
      privatePool: "Private pool",
      beachfront: "Frontline",
    },
  },
  de: {
    nav: {
      properties: "Immobilien",
      rentals: "Ferienvermietung",
      services: "Leistungen",
      about: "Geschichte",
      sell: "Verkaufen",
      contact: "Kontakt",
      cta: "Anfragen",
      menuOpen: "Menü öffnen",
      menuClose: "Menü schließen",
      langLabel: "Sprache",
    },
    hero: {
      locationLine: "Alcossebre · Costa Azahar · Castellón",
      headlineLine1: "Mediterrane",
      headlineLine2: "Wohnkultur",
      headlineLine3: "seit 1980",
      positioning:
        "Familiengeführte Agentur in der Calle Colón, 15. Ferienvermietung, Immobilienverkauf, Bau und Objektbetreuung in Alcossebre und Peñíscola.",
      ctaPrimary: "Portfolio ansehen",
      ctaSecondary: "Besichtigung anfragen",
      statRentalsLabel: "Aktive Ferienunterkünfte in Alcossebre & Peñíscola",
      statYearsLabel: "Jahre als lokale Familienagentur",
      statDeptsLabel: "Eigene Abteilungen unter einem Dach",
      searchKeywordPlaceholder: "Name, Strand oder Ref. suchen...",
      searchModeAll: "Alle",
      searchModeRental: "Ferienvermietung",
      searchModeSale: "Kauf",
      searchTypeAll: "Alle Immobilientypen",
      searchAreaAll: "Alle Lagen",
      searchSubmit: "Suchen",
    },
    sections: {
      featuredTitle: "Ausgewählt in Alcossebre",
      featuredIntro:
        "Villen mit privatem Garten und Strandapartments direkt aus unserem aktiven Portfolio.",
      featuredCta: "Gesamten Katalog öffnen",
      enclavesTitle: "Lagen an der Costa Azahar",
      enclavesIntro:
        "Lokale Kenntnis jeder Bucht, jedes Hafens und jeder Hanglage direkt aus Alcossebre.",
      collectionsTitle: "Kollektionen",
      collectionsIntro:
        "Entdecken Sie unsere aktiven Kategorien mit direktem Sprung zum gefilterten Katalog.",
      rentalsBandTitle: "Ferienvermietung & Eigentümerbetreuung",
      rentalsBandBody:
        "Wir betreuen 72 Ferienobjekte in Alcossebre (56) und Peñíscola (16) mit persönlichem Check-in, Reinigung, viersprachigem Service und ganzjähriger Pflege.",
      rentalsBandCta: "Ferienobjekte ansehen",
      rentalsBandSecondary: "Eigentümerservice",
      statementText:
        "Seit 1980 begleiten wir Familien, Gäste und Eigentümer in Alcossebre mit persönlicher Gastfreundschaft und klarem Rat vor Ort.",
      heritageTitle: "Vier Jahrzehnte in der Calle Colón",
      heritageBody:
        "Aus einem kleinen Familienbetrieb gewachsen, vereint Albert Villas heute sechs Bereiche für Kauf, Vermietung, Bau und Betreuung aus einer Hand.",
      sellTitle: "Möchten Sie verkaufen oder vermieten?",
      sellBody:
        "Wir bieten marktgerechte lokale Bewertungen, ruhige Präsentation, internationale Reichweite und persönliche Begleitung bis zum Notar.",
      sellCta: "Bewertung anfragen",
      contactTitle: "Büro in Alcossebre",
      contactIntro:
        "Persönliche Beratung vor Ort, telefonisch oder per WhatsApp auf Spanisch, Englisch, Deutsch und Französisch.",
      contactOfficeLabel: "Adresse",
      contactHoursLabel: "Öffnungszeiten",
      contactPhoneLabel: "Telefon",
      contactEmergencyNote: "Nur Notfälle",
    },
    propertyTypes: {
      villa: "Villa",
      apartment: "Apartment",
      penthouse: "Duplex-Penthouse",
      townhouse: "Reihenhaus",
      plot: "Grundstück",
    },
    catalogue: {
      title: "Immobilienkatalog",
      intro:
        "Verifizierte Ferienunterkünfte aus unserem Portal sowie direkte Beratung für unser Verkaufsportfolio.",
      tabAll: "Alle",
      tabRentals: "Ferienvermietung",
      tabSales: "Kauf",
      filterKeyword: "Suchbegriff oder Ref.",
      filterArea: "Lage",
      filterType: "Typ",
      filterBeds: "Min. Schlafzimmer",
      filterBaths: "Min. Bäder",
      filterMinSqm: "Min. Fläche (m²)",
      filterMaxPrice: "Max. Preis (€)",
      sortLabel: "Sortierung",
      sortCurated: "Auswahl",
      sortPriceAsc: "Preis aufsteigend",
      sortPriceDesc: "Preis absteigend",
      sortAreaDesc: "Größte Wohnfläche",
      resetFilters: "Filter zurücksetzen",
      openFilters: "Filter",
      closeFilters: "Filter schließen",
      resultsCount: "Immobilien gefunden",
      emptyTitle: "Keine Treffer für diese Filter",
      emptyBody:
        "Erweitern Sie Ihre Auswahl oder kontaktieren Sie unser Büro direkt für weitere Angebote.",
      loadMore: "Mehr anzeigen",
      perNightFrom: "ab",
      priceOnRequest: "Preis auf Anfrage",
      liveNotice:
        "Datenhinweis: Die Ferienobjekte stammen aus dem öffentlichen Portal (apartamentos-alcoceber.es). Für aktuelle Verkaufsobjekte wenden Sie sich bitte direkt an unser Team.",
    },
    detail: {
      backToCatalogue: "Zurück zum Katalog",
      viewGallery: "Galerie öffnen",
      priceLabel: "Richtpreis",
      builtAreaLabel: "Wohnfläche",
      plotAreaLabel: "Grundstück / Garten",
      bedroomsLabel: "Schlafzimmer",
      bathroomsLabel: "Bäder",
      capacityLabel: "Kapazität",
      refLabel: "Referenz",
      overviewTitle: "Objektbeschreibung",
      amenitiesTitle: "Ausstattung",
      locationTitle: "Lage & Umfeld",
      locationPrivacyNote:
        "Zum Schutz der Privatsphäre zeigen wir nur die ungefähre Lage. Die genaue Adresse erhalten Sie bei Terminbestätigung.",
      enquiryTitle: "Anfrage zu dieser Immobilie",
      enquiryIntro:
        "Fragen Sie Verfügbarkeiten, Saisonpreise oder einen Besichtigungstermin an.",
      whatsappBtn: "Per WhatsApp schreiben",
      relatedTitle: "Weitere Objekte in der Nähe",
    },
    form: {
      nameLabel: "Vollständiger Name",
      emailLabel: "E-Mail-Adresse",
      phoneLabel: "Telefon (optional)",
      messageLabel: "Nachricht",
      pathwayLabel: "Anfrageart",
      pathwayBuy: "Immobilie kaufen",
      pathwayRent: "Ferienaufenthalt",
      pathwaySell: "Verkauf oder Bewertung",
      pathwayManage: "Vermietungsverwaltung",
      submit: "Anfrage vorbereiten",
      validationError: "Bitte prüfen Sie die markierten Felder.",
      pendingTitle: "Direkter CRM-Versand noch ausstehend",
      pendingBody:
        "Derzeit ist kein Live-CRM angebunden. Senden Sie Ihre vorbereitete Nachricht direkt per E-Mail oder WhatsApp.",
      openMailto: "E-Mail öffnen",
      openWhatsapp: "Per WhatsApp senden",
    },
    footer: {
      tagline: "Familiengeführte Immobilien- und Ferienvermietungsagentur in Alcossebre seit 1980.",
      exploreHeading: "Entdecken",
      contactHeading: "Büro",
      legalHeading: "Rechtliches",
      privacyLink: "Impressum & Datenschutz",
      rights: "Albert Villas Alcossebre S.L.",
      sourceNote:
        "Verifizierte Angaben von apartamentos-alcoceber.es. Fotos © Albert Villas.",
    },
    units: {
      beds: "SZ",
      baths: "Bäder",
      guests: "Pers.",
      sqm: "m²",
    },
    badges: {
      rental: "Miete",
      sale: "Kauf",
      petFriendly: "Haustiere erl.",
      seaView: "Meerblick",
      privatePool: "Privater Pool",
      beachfront: "Erste Linie",
    },
  },
  fr: {
    nav: {
      properties: "Propriétés",
      rentals: "Locations",
      services: "Services",
      about: "Histoire",
      sell: "Vendre",
      contact: "Contact",
      cta: "Contacter",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      langLabel: "Langue",
    },
    hero: {
      locationLine: "Alcossebre · Costa Azahar · Castellón",
      headlineLine1: "Architecture",
      headlineLine2: "méditerranéenne",
      headlineLine3: "depuis 1980",
      positioning:
        "Agence familiale rue Colón, 15. Locations saisonnières, vente, construction et gestion complète à Alcossebre et Peñíscola.",
      ctaPrimary: "Explorer le portfolio",
      ctaSecondary: "Planifier une visite",
      statRentalsLabel: "Locations actives à Alcossebre et Peñíscola",
      statYearsLabel: "Années d'expérience familiale locale",
      statDeptsLabel: "Départements réunis sous un même toit",
      searchKeywordPlaceholder: "Nom, plage ou référence...",
      searchModeAll: "Tout",
      searchModeRental: "Locations",
      searchModeSale: "Vente",
      searchTypeAll: "Tous les types",
      searchAreaAll: "Toutes les zones",
      searchSubmit: "Rechercher",
    },
    sections: {
      featuredTitle: "Sélection à Alcossebre",
      featuredIntro:
        "Villas avec jardin privé et appartements en front de mer issus de notre portefeuille actif.",
      featuredCta: "Voir tout le catalogue",
      enclavesTitle: "Quartiers de la Costa Azahar",
      enclavesIntro:
        "Une connaissance directe de chaque plage, port et colline depuis notre agence d'Alcossebre.",
      collectionsTitle: "Collections",
      collectionsIntro:
        "Parcourez nos catégories actives avec accès direct au catalogue filtré.",
      rentalsBandTitle: "Locations saisonnières & gestion",
      rentalsBandBody:
        "Nous gérons 72 hébergements de vacances entre Alcossebre (56) et Peñíscola (16), avec accueil sur place, ménage professionnel et suivi annuel.",
      rentalsBandCta: "Voir les locations",
      rentalsBandSecondary: "Gestion propriétaires",
      statementText:
        "Depuis 1980, nous accompagnons familles, voyageurs et propriétaires à Alcossebre avec écoute, transparence et présence locale toute l'année.",
      heritageTitle: "Quatre décennies rue Colón",
      heritageBody:
        "Née comme agence familiale à Alcossebre, Albert Villas réunit six spécialités pour acheter, louer, rénover ou entretenir sereinement.",
      sellTitle: "Vous vendez ou louez votre bien ?",
      sellBody:
        "Estimation ancrée dans le marché local, présentation soignée, diffusion internationale et suivi jusqu'à la signature notariale.",
      sellCta: "Demander une estimation",
      contactTitle: "Agence d'Alcossebre",
      contactIntro:
        "Échangez avec notre équipe sur place, par téléphone ou WhatsApp en espagnol, anglais, allemand et français.",
      contactOfficeLabel: "Adresse",
      contactHoursLabel: "Horaires",
      contactPhoneLabel: "Téléphones",
      contactEmergencyNote: "Urgences uniquement",
    },
    propertyTypes: {
      villa: "Villa",
      apartment: "Appartement",
      penthouse: "Penthouse duplex",
      townhouse: "Maison de ville",
      plot: "Terrain",
    },
    catalogue: {
      title: "Catalogue des biens",
      intro:
        "Locations saisonnières vérifiées sur notre portail actif et accompagnement direct pour les ventes.",
      tabAll: "Tout",
      tabRentals: "Locations",
      tabSales: "Vente",
      filterKeyword: "Mot-clé ou référence",
      filterArea: "Zone",
      filterType: "Type",
      filterBeds: "Chambres min.",
      filterBaths: "Salles de bain min.",
      filterMinSqm: "Surface min. (m²)",
      filterMaxPrice: "Prix max. (€)",
      sortLabel: "Trier",
      sortCurated: "Sélection",
      sortPriceAsc: "Prix croissant",
      sortPriceDesc: "Prix décroissant",
      sortAreaDesc: "Plus grande surface",
      resetFilters: "Réinitialiser",
      openFilters: "Filtres",
      closeFilters: "Fermer",
      resultsCount: "biens trouvés",
      emptyTitle: "Aucun bien ne correspond",
      emptyBody:
        "Élargissez vos critères ou contactez directement notre agence pour connaître nos disponibilités.",
      loadMore: "Afficher plus",
      perNightFrom: "dès",
      priceOnRequest: "Prix sur demande",
      liveNotice:
        "Origine des données : les locations affichées proviennent de notre portail officiel (apartamentos-alcoceber.es). Pour le dossier de vente actualisé, contactez notre équipe.",
    },
    detail: {
      backToCatalogue: "Retour au catalogue",
      viewGallery: "Ouvrir la galerie",
      priceLabel: "Tarif indicatif",
      builtAreaLabel: "Surface",
      plotAreaLabel: "Terrain / Jardin",
      bedroomsLabel: "Chambres",
      bathroomsLabel: "Salles de bain",
      capacityLabel: "Capacité",
      refLabel: "Référence",
      overviewTitle: "Présentation du bien",
      amenitiesTitle: "Équipements clés",
      locationTitle: "Situation & environnement",
      locationPrivacyNote:
        "Seule la zone approximative est affichée afin de préserver la confidentialité des propriétaires.",
      enquiryTitle: "Se renseigner sur ce bien",
      enquiryIntro:
        "Écrivez-nous pour vérifier les disponibilités ou organiser une visite privée.",
      whatsappBtn: "Écrire sur WhatsApp",
      relatedTitle: "Autres biens à proximité",
    },
    form: {
      nameLabel: "Nom complet",
      emailLabel: "Adresse e-mail",
      phoneLabel: "Téléphone (optionnel)",
      messageLabel: "Message",
      pathwayLabel: "Objet de la demande",
      pathwayBuy: "Acheter un bien",
      pathwayRent: "Location saisonnière",
      pathwaySell: "Vente ou estimation",
      pathwayManage: "Gestion locative",
      submit: "Préparer la demande",
      validationError: "Veuillez vérifier les champs signalés.",
      pendingTitle: "Envoi CRM direct en attente",
      pendingBody:
        "Aucun serveur CRM n'est encore connecté. Envoyez immédiatement votre demande pré-remplie par e-mail ou WhatsApp.",
      openMailto: "Ouvrir l'e-mail",
      openWhatsapp: "Envoyer sur WhatsApp",
    },
    footer: {
      tagline: "Agence immobilière et locations de vacances familiales à Alcossebre depuis 1980.",
      exploreHeading: "Explorer",
      contactHeading: "Agence",
      legalHeading: "Mentions légales",
      privacyLink: "Mentions légales & confidentialité",
      rights: "Albert Villas Alcossebre S.L.",
      sourceNote:
        "Informations publiques vérifiées depuis apartamentos-alcoceber.es. Photos © Albert Villas.",
    },
    units: {
      beds: "ch.",
      baths: "sdb",
      guests: "pers.",
      sqm: "m²",
    },
    badges: {
      rental: "Location",
      sale: "Vente",
      petFriendly: "Animaux acceptés",
      seaView: "Vue mer",
      privatePool: "Piscine privée",
      beachfront: "Première ligne",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.es;
}
