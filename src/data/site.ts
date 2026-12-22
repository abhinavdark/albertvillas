import type { AreaEnclave, Locale, ServiceDepartment } from "./types";

export const LOCALES: readonly Locale[] = ["es", "en", "de", "fr"] as const;
export const DEFAULT_LOCALE: Locale = "es";

export const SITE_URL = "https://albert-villas.com";

export const LOCALE_LABELS: Record<Locale, { short: string; name: string; htmlLang: string; ogLocale: string }> = {
  es: { short: "ES", name: "Español", htmlLang: "es", ogLocale: "es_ES" },
  en: { short: "EN", name: "English", htmlLang: "en", ogLocale: "en_GB" },
  de: { short: "DE", name: "Deutsch", htmlLang: "de", ogLocale: "de_DE" },
  fr: { short: "FR", name: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
};

/** Verified public business details from Albert Villas (apartamentos-alcoceber.es) */
export const COMPANY = {
  name: "Albert Villas",
  legalName: "Albert Villas Alcossebre S.L.",
  foundedYear: 1980,
  yearsActive: "40+",
  addressStreet: "Calle Colón número 15, planta baja",
  postalCode: "12579",
  city: "Alcossebre",
  municipality: "Alcalà de Xivert",
  province: "Castellón",
  country: "Spain",
  fullAddress: "Calle Colón 15, planta baja, 12579 Alcossebre (Castellón), España",
  phoneOffice: "+34 964 414 467",
  phoneOfficeHref: "tel:+34964414467",
  phoneWhatsApp: "+34 607 369 524",
  phoneWhatsAppRaw: "34607369524",
  phoneWhatsAppHref: "https://wa.me/34607369524",
  phoneEmergency: "+34 616 027 281",
  emailRentals: "rentals@albert-villas.com",
  emailSales: "inmo@albert-villas.com",
  liveRentalsPortal: "https://www.apartamentos-alcoceber.es",
  liveSalesPortal: "https://www.albert-villas.es",
  social: {
    instagram: "https://www.instagram.com/albert.villas/",
    facebook: "https://www.facebook.com/alquileresAlbertVillas",
    youtube: "https://www.youtube.com/user/videosalcossebre",
  },
  hours: {
    summer: {
      es: "Junio a septiembre: lunes a sábado, 09:00–14:00 y 16:00–19:00",
      en: "June to September: Monday–Saturday, 09:00–14:00 & 16:00–19:00",
      de: "Juni bis September: Montag–Samstag, 09:00–14:00 & 16:00–19:00",
      fr: "Juin à septembre : lundi–samedi, 09:00–14:00 et 16:00–19:00",
    },
    winter: {
      es: "Octubre a mayo: lunes a viernes, 09:00–14:00 y 16:00–19:00 · sábado, 10:00–13:00",
      en: "October to May: Monday–Friday, 09:00–14:00 & 16:00–19:00 · Saturday, 10:00–13:00",
      de: "Oktober bis Mai: Montag–Freitag, 09:00–14:00 & 16:00–19:00 · Samstag, 10:00–13:00",
      fr: "Octobre à mai : lundi–vendredi, 09:00–14:00 et 16:00–19:00 · samedi, 10:00–13:00",
    },
  },
  /** Verified counts published on apartamentos-alcoceber.es live search */
  verifiedRentalCounts: {
    alcossebre: 56,
    peniscola: 16,
    totalActiveRentals: 72,
  },
} as const;

export const ENCLAVES: AreaEnclave[] = [
  {
    id: "alcossebre",
    name: "Alcossebre",
    distanceNote: {
      es: "Sede central · Calle Colón, 15",
      en: "Head office · Calle Colón, 15",
      de: "Hauptsitz · Calle Colón, 15",
      fr: "Agence principale · Calle Colón, 15",
    },
    title: {
      es: "Alcossebre y el pulso del Mediterráneo",
      en: "Alcossebre and the coastal village rhythm",
      de: "Alcossebre zwischen Ortskern und Meer",
      fr: "Alcossebre, le cœur du littoral",
    },
    summary: {
      es: "Pueblo costero de baja densidad entre la Sierra de Irta y calas de agua clara. Nuestra oficina lleva abierta en la calle Colón desde 1980.",
      en: "A low-rise coastal village framed by the Sierra de Irta natural park and clear Mediterranean coves. Our family office has operated on Calle Colón since 1980.",
      de: "Ein niedrig bebautes Küstendorf zwischen dem Naturpark Sierra de Irta und klaren Buchten. Unser Familienbüro liegt seit 1980 in der Calle Colón.",
      fr: "Un village côtier préservé entre le parc naturel de la Sierra de Irta et des criques limpides. Notre agence familiale y est établie depuis 1980.",
    },
    highlights: [
      { es: "56 alojamientos vacacionales publicados", en: "56 published holiday rentals", de: "56 veröffentlichte Ferienunterkünfte", fr: "56 locations saisonnières publiées" },
      { es: "Acceso directo a servicios todo el año", en: "Year-round village services", de: "Ganzjährige Infrastruktur", fr: "Commerces et services à l'année" },
      { es: "Entorno natural protegido de Sierra de Irta", en: "Protected Sierra de Irta parkland", de: "Naturpark Sierra de Irta", fr: "Parc naturel de la Sierra de Irta" },
    ],
    image: "/images/733265-1.webp",
    imageAlt: {
      es: "Villa Zen Garden con jardín privado y piscina en Alcossebre",
      en: "Zen Garden Villa with private garden and swimming pool in Alcossebre",
      de: "Zen Garden Villa mit privatem Garten und Pool in Alcossebre",
      fr: "Zen Garden Villa avec jardin privé et piscine à Alcossebre",
    },
  },
  {
    id: "las-fuentes",
    name: "Las Fuentes",
    distanceNote: {
      es: "Costa norte · Puerto deportivo",
      en: "North coast · Marina basin",
      de: "Nordküste · Sporthafen",
      fr: "Côte nord · Port de plaisance",
    },
    title: {
      es: "Las Fuentes, puerto y ladera al mar",
      en: "Las Fuentes, marina and hillside villas",
      de: "Las Fuentes, Yachthafen und Hangvillen",
      fr: "Las Fuentes, port et villas en coteau",
    },
    summary: {
      es: "Conocida por sus manantiales de agua dulce en la arena y su puerto deportivo. Combina apartamentos frente al paseo con chalets independientes en colina.",
      en: "Known for freshwater springs rising through the sand and its marina promenade. Combines seafront apartments with detached hillside villas.",
      de: "Bekannt für Süßwasserquellen im Sand und den Yachthafen. Hier verbinden sich Strandapartments mit freistehenden Hangvillen.",
      fr: "Connue pour ses sources d'eau douce sur la plage et son port de plaisance. Mêle appartements en front de mer et villas indépendantes.",
    },
    highlights: [
      { es: "Puerto deportivo y paseo marítimo", en: "Marina and seafront promenade", de: "Yachthafen und Promenade", fr: "Port et promenade maritime" },
      { es: "Villas con amplias parcelas y piscina", en: "Detached villas with generous plots", de: "Villen mit großen Grundstücken", fr: "Villas avec grands jardins" },
      { es: "Vistas abiertas hacia la bahía", en: "Open views across the bay", de: "Offener Blick über die Bucht", fr: "Vues dégagées sur la baie" },
    ],
    image: "/images/63685-1.webp",
    imageAlt: {
      es: "Villa con piscina privada y 2.000 metros de jardín en Alcossebre",
      en: "Villa with private swimming pool and 2,000 m² garden in Alcossebre",
      de: "Villa mit privatem Pool und 2.000 m² Garten in Alcossebre",
      fr: "Villa avec piscine privée et jardin de 2 000 m² à Alcossebre",
    },
  },
  {
    id: "playa-romana",
    name: "Playa Romana",
    distanceNote: {
      es: "Primera línea · Dunas y arena fina",
      en: "Frontline · Dunes and fine sand",
      de: "Erste Linie · Dünen und Sandstrand",
      fr: "Première ligne · Dunes et sable fin",
    },
    title: {
      es: "Playa Romana, luz frontal sobre el agua",
      en: "Playa Romana, open light on the shoreline",
      de: "Playa Romana, erste Reihe am Meer",
      fr: "Playa Romana, face à la Méditerranée",
    },
    summary: {
      es: "Una de las playas más amplias de la Costa Azahar, con arena fina y urbanizaciones residenciales pensadas para estancias tranquilas junto al mar.",
      en: "One of the widest sandy beaches on the Costa Azahar, bordered by calm residential complexes built for unhurried coastal living.",
      de: "Einer der breitesten Sandstrände der Costa Azahar, gesäumt von ruhigen Wohnanlagen direkt am Wasser.",
      fr: "L'une des plages les plus vastes de la Costa Azahar, bordée de résidences calmes pensées pour la vie en bord de mer.",
    },
    highlights: [
      { es: "Apartamentos frontales al mar", en: "Direct seafront apartments", de: "Apartments in erster Meereslinie", fr: "Appartements front de mer" },
      { es: "Opciones que admiten mascotas", en: "Pet-friendly residences available", de: "Haustierfreundliche Optionen", fr: "Résidences acceptant les animaux" },
      { es: "Zonas ajardinadas y piscina comunitaria", en: "Garden grounds and shared pools", de: "Gartenanlagen und Gemeinschaftspools", fr: "Jardins et piscines communes" },
    ],
    image: "/images/425499-1.webp",
    imageAlt: {
      es: "Apartamento en primera línea de Playa Romana con vistas frontales al mar",
      en: "Frontline apartment at Playa Romana with direct sea views",
      de: "Strandapartment in erster Linie an der Playa Romana",
      fr: "Appartement en première ligne à Playa Romana",
    },
  },
  {
    id: "cargador",
    name: "Playa Cargador",
    distanceNote: {
      es: "Centro litoral · Paseo peatonal",
      en: "Central shore · Pedestrian promenade",
      de: "Zentrumsküste · Fußgängerpromenade",
      fr: "Littoral central · Promenade piétonne",
    },
    title: {
      es: "Cargador y Playa del Moro, vida caminable",
      en: "Cargador and Playa del Moro, walkable coast",
      de: "Cargador und Playa del Moro, alles zu Fuß",
      fr: "Cargador et Playa del Moro, tout à pied",
    },
    summary: {
      es: "A pocos pasos de cafeterías, comercios y senderos costeros. Ideal para familias que prefieren dejar el coche aparcado durante toda la estancia.",
      en: "Steps from cafés, local markets, and coastal paths. Favored by families who prefer to park once and walk everywhere.",
      de: "Wenige Schritte zu Cafés, Märkten und Küstenwegen. Ideal für Familien, die alles zu Fuß erreichen möchten.",
      fr: "À quelques pas des commerces, cafés et sentiers côtiers. Apprécié des familles souhaitant vivre sans voiture.",
    },
    highlights: [
      { es: "Bajas alturas en primera y segunda línea", en: "Low-rise frontline and second-row homes", de: "Niedrige Bauweise in Strandnähe", fr: "Résidences basses proches de la plage" },
      { es: "Conexión peatonal hasta Playa del Moro", en: "Coastal walk to Playa del Moro", de: "Fußweg zur Playa del Moro", fr: "Liaison piétonne vers Playa del Moro" },
      { es: "Alta demanda en temporada vacacional", en: "Strong seasonal rental demand", de: "Hohe Nachfrage in der Saison", fr: "Forte demande saisonnière" },
    ],
    image: "/images/527909-1.webp",
    imageAlt: {
      es: "Ático dúplex frente al mar en Alcossebre Village II",
      en: "Seafront duplex penthouse at Alcossebre Village II",
      de: "Duplex-Penthouse am Meer in Alcossebre Village II",
      fr: "Penthouse duplex face à la mer à Alcossebre Village II",
    },
  },
  {
    id: "peniscola",
    name: "Peñíscola & Alcalà de Xivert",
    distanceNote: {
      es: "Costa Azahar · Entorno norte e interior",
      en: "Costa Azahar · North coast & inland",
      de: "Costa Azahar · Nordküste & Hinterland",
      fr: "Costa Azahar · Côte nord & arrière-pays",
    },
    title: {
      es: "Peñíscola, Alcalà de Xivert y Torrenostra",
      en: "Peñíscola, Alcalà de Xivert, and Torrenostra",
      de: "Peñíscola, Alcalà de Xivert und Torrenostra",
      fr: "Peñíscola, Alcalà de Xivert et Torrenostra",
    },
    summary: {
      es: "Más allá de Alcossebre gestionamos 16 alojamientos vacacionales en Peñíscola y acompañamos compraventas en Alcalà de Xivert y el entorno de Torrenostra.",
      en: "Beyond Alcossebre we manage 16 holiday rentals in Peñíscola and advise on sales across Alcalà de Xivert and neighboring Torrenostra.",
      de: "Über Alcossebre hinaus betreuen wir 16 Ferienunterkünfte in Peñíscola sowie Immobilienverkäufe in Alcalà de Xivert und Torrenostra.",
      fr: "Au-delà d'Alcossebre, nous gérons 16 locations à Peñíscola et accompagnons des transactions à Alcalà de Xivert et Torrenostra.",
    },
    highlights: [
      { es: "16 apartamentos vacacionales en Peñíscola", en: "16 holiday apartments in Peñíscola", de: "16 Ferienapartments in Peñíscola", fr: "16 appartements de vacances à Peñíscola" },
      { es: "Parcelas y vivienda residencial en Alcalà", en: "Plots and residential homes in Alcalà", de: "Grundstücke und Wohnhäuser in Alcalà", fr: "Terrains et maisons à Alcalà" },
      { es: "Asesoramiento local único en cuatro idiomas", en: "Single local advisory team in four languages", de: "Viersprachiges lokales Team", fr: "Équipe locale en quatre langues" },
    ],
    image: "/images/494337-1.webp",
    imageAlt: {
      es: "Planta baja en primera línea Roquer Martí frente al Mediterráneo",
      en: "Frontline ground-floor residence at Roquer Martí facing the Mediterranean",
      de: "Erdgeschosswohnung in erster Linie Roquer Martí am Mittelmeer",
      fr: "Rez-de-chaussée en première ligne Roquer Martí face à la mer",
    },
  },
];

/** Six verified departments listed directly on apartamentos-alcoceber.es/en/about-us/ */
export const DEPARTMENTS: ServiceDepartment[] = [
  {
    id: "rental",
    title: {
      es: "Alquiler vacacional y gestión integral",
      en: "Holiday rentals & owner management",
      de: "Ferienvermietung & Eigentümerverwaltung",
      fr: "Location saisonnière & gestion",
    },
    summary: {
      es: "Comercialización, reservas directas, check-in presencial, limpieza profesional y atención durante toda la estancia.",
      en: "Direct booking marketing, in-person check-in, professional turnover cleaning, and guest support throughout every stay.",
      de: "Direktvermarktung, persönlicher Check-in, professionelle Reinigung und Betreuung während des gesamten Aufenthalts.",
      fr: "Commercialisation directe, accueil sur place, ménage professionnel et assistance pendant tout le séjour.",
    },
    deliverables: [
      { es: "72 alojamientos publicados en Alcossebre y Peñíscola", en: "72 active listings across Alcossebre & Peñíscola", de: "72 aktive Objekte in Alcossebre & Peñíscola", fr: "72 annonces actives à Alcossebre et Peñíscola" },
      { es: "Portal privado para propietarios e inquilinos", en: "Dedicated owner & guest portals", de: "Eigentümer- und Gästeportal", fr: "Portail propriétaires et vacanciers" },
      { es: "Atención de emergencias dedicada", en: "Dedicated emergency support line", de: "Eigene Notfallrufnummer", fr: "Ligne d'urgence dédiée" },
    ],
  },
  {
    id: "sales",
    title: {
      es: "Compraventa y asesoramiento inmobiliario",
      en: "Real estate sales & advisory",
      de: "Immobilienverkauf & Beratung",
      fr: "Vente & conseil immobilier",
    },
    summary: {
      es: "Intermediación transparente en villas, apartamentos, adosados, áticos y parcelas de segunda mano y obra nueva.",
      en: "Transparent brokerage for detached villas, apartments, townhouses, penthouses, plots, and new-build developments.",
      de: "Transparente Vermittlung von Villen, Apartments, Reihenhäusern, Penthouses, Grundstücken und Neubauten.",
      fr: "Transaction transparente de villas, appartements, maisons de ville, penthouses, terrains et programmes neufs.",
    },
    deliverables: [
      { es: "Valoraciones realistas según mercado local", en: "Local market valuations", de: "Marktgerechte Bewertungen", fr: "Estimations ancrées localement" },
      { es: "Acompañamiento desde visita hasta notaría", en: "Guided support from viewing to notary", de: "Begleitung bis zum Notartermin", fr: "Suivi de la visite jusqu'au notaire" },
      { es: "Atención en español, inglés, alemán y francés", en: "Service in ES, EN, DE, and FR", de: "Beratung auf ES, EN, DE und FR", fr: "Accompagnement en ES, EN, DE et FR" },
    ],
  },
  {
    id: "construction",
    title: {
      es: "Construcción y reformas",
      en: "Construction & renovation",
      de: "Bau & Renovierung",
      fr: "Construction & rénovation",
    },
    summary: {
      es: "Departamento propio para obra nueva, ampliaciones y actualización integral de viviendas en la costa.",
      en: "In-house department coordinating new builds, extensions, and full renovations across Alcossebre and Castellón.",
      de: "Eigene Abteilung für Neubauten, Erweiterungen und umfassende Sanierungen an der Küste.",
      fr: "Département dédié aux constructions neuves, extensions et rénovations complètes sur le littoral.",
    },
    deliverables: [
      { es: "Seguimiento técnico de obra en destino", en: "On-site project supervision", de: "Bauüberwachung vor Ort", fr: "Suivi de chantier sur place" },
      { es: "Actualización energética y de exteriores", en: "Exterior & interior modernization", de: "Innen- und Außenmodernisierung", fr: "Modernisation intérieure et extérieure" },
    ],
  },
  {
    id: "maintenance",
    title: {
      es: "Mantenimiento de jardines y piscinas",
      en: "Garden & pool maintenance",
      de: "Garten- & Poolpflege",
      fr: "Entretien jardins & piscines",
    },
    summary: {
      es: "Cuidado periódico de zonas exteriores, tratamiento de piscinas y puesta a punto antes de cada llegada.",
      en: "Scheduled care for Mediterranean gardens, swimming pool chemistry, and seasonal readiness checks.",
      de: "Regelmäßige Pflege mediterraner Gärten, Poolwartung und saisonale Vorbereitung.",
      fr: "Entretien régulier des jardins, traitement des piscines et préparation saisonnière.",
    },
    deliverables: [
      { es: "Revisiones preventivas todo el año", en: "Year-round preventative inspections", de: "Ganzjährige Kontrollen", fr: "Contrôles préventifs annuels" },
      { es: "Coordinación directa con propietarios ausentes", en: "Direct reporting for overseas owners", de: "Direkte Abstimmung mit Eigentümern", fr: "Suivi pour propriétaires à distance" },
    ],
  },
  {
    id: "travel",
    title: {
      es: "Servicios de viaje y llegada",
      en: "Travel & arrival services",
      de: "Reise- & Anreiseservice",
      fr: "Services de voyage",
    },
    summary: {
      es: "Asistencia logística para visitantes internacionales y coordinación de llegadas a Alcossebre.",
      en: "Arrival coordination and travel assistance for guests and buyers visiting the Costa Azahar.",
      de: "Anreisekoordination und Reiseassistenz für Gäste und Käufer an der Costa Azahar.",
      fr: "Coordination d'arrivée et assistance voyage pour nos hôtes et acquéreurs.",
    },
    deliverables: [
      { es: "Recepción presencial en Calle Colón, 15", en: "In-person welcome at Calle Colón, 15", de: "Persönlicher Empfang in Calle Colón, 15", fr: "Accueil à Calle Colón, 15" },
      { es: "Información práctica sobre playas y rutas", en: "Local guidance for beaches & trails", de: "Tipps zu Stränden & Ausflügen", fr: "Conseils plages et itinéraires" },
    ],
  },
  {
    id: "insurance",
    title: {
      es: "Seguros",
      en: "Insurance services",
      de: "Versicherungen",
      fr: "Assurances",
    },
    summary: {
      es: "Asesoramiento en pólizas para segundas residencias, viviendas en alquiler vacacional y comunidades.",
      en: "Guidance on policies tailored to second homes, holiday-let properties, and residential communities.",
      de: "Beratung zu Policen für Zweitwohnsitze, Ferienobjekte und Eigentümergemeinschaften.",
      fr: "Conseil en contrats adaptés aux résidences secondaires, locations saisonnières et copropriétés.",
    },
    deliverables: [
      { es: "Cobertura para hogar y alquiler turístico", en: "Home and holiday-rental coverage", de: "Wohn- und Ferienmietenschutz", fr: "Couverture habitation et location" },
      { es: "Gestión cercana desde la misma oficina", en: "Handled directly from our office", de: "Direkt über unser Büro betreut", fr: "Suivi direct depuis l'agence" },
    ],
  },
];

export const HERITAGE_MILESTONES = [
  {
    year: "1980",
    title: {
      es: "Fundación en Alcossebre",
      en: "Founded in Alcossebre",
      de: "Gründung in Alcossebre",
      fr: "Fondation à Alcossebre",
    },
    text: {
      es: "Nace Albert Villas como pequeña agencia familiar dedicada a la acogida y el alquiler junto al mar en la Costa Azahar.",
      en: "Albert Villas begins as a small family agency focused on coastal hospitality and holiday rentals on the Costa Azahar.",
      de: "Albert Villas startet als kleines Familienunternehmen für Ferienvermietung an der Costa Azahar.",
      fr: "Albert Villas naît comme une petite agence familiale dédiée à la location saisonnière sur la Costa Azahar.",
    },
  },
  {
    year: "1990s",
    title: {
      es: "Diversificación integral",
      en: "Expansion into sales & care",
      de: "Ausbau auf Verkauf & Pflege",
      fr: "Diversification des métiers",
    },
    text: {
      es: "La demanda de propietarios residentes y europeos impulsa áreas propias de compraventa, mantenimiento y gestión técnica.",
      en: "Growing European ownership drives dedicated departments for brokerage, property care, and construction.",
      de: "Wachsende Nachfrage europäischer Eigentümer führt zu eigenen Abteilungen für Verkauf, Bau und Pflege.",
      fr: "La demande des propriétaires européens fait naître nos pôles vente, construction et entretien.",
    },
  },
  {
    year: "2026",
    title: {
      es: "Seis departamentos, una misma oficina",
      en: "Six departments, one local address",
      de: "Sechs Bereiche, eine Adresse",
      fr: "Six départements, une adresse",
    },
    text: {
      es: "Hoy gestionamos alquiler vacacional, compraventa, construcción, viajes, jardinería/piscinas y seguros desde Calle Colón, 15.",
      en: "Today we operate rentals, sales, construction, travel, garden & pool care, and insurance from Calle Colón, 15.",
      de: "Heute vereinen wir Vermietung, Verkauf, Bau, Reisen, Garten-/Poolpflege und Versicherungen unter einem Dach.",
      fr: "Aujourd'hui, nous réunissons location, vente, construction, voyage, jardins/piscines et assurances rue Colón, 15.",
    },
  },
];
