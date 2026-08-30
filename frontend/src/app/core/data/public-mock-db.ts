import { AccountStatus, ApiRole, AuthUser } from '../models/auth.model';
import {
  InvestGuide,
  PublicEvent,
  PublicNews,
  PublicOpportunity,
  PublicSector,
} from '../models/public-content.model';
import { encodeMockJwt } from '../utils/jwt.util';

export interface MockAccount {
  id: string;
  email: string;
  password: string;
  name: string;
  role: ApiRole;
  status: AccountStatus;
}

export const MOCK_ACCOUNTS: MockAccount[] = [
  {
    id: 'usr_expert_001',
    email: 'mehdi@mbs-counsel.tn',
    password: 'demo2026',
    name: 'Mehdi',
    role: 'EXPERT',
    status: 'ACTIVE',
  },
  {
    id: 'usr_inv_001',
    email: 'investor@demo.tn',
    password: 'demo2026',
    name: 'Sara',
    role: 'INVESTOR',
    status: 'ACTIVE',
  },
  {
    id: 'usr_pt_001',
    email: 'partner@demo.tn',
    password: 'demo2026',
    name: 'Karim',
    role: 'LOCAL_PARTNER',
    status: 'ACTIVE',
  },
  {
    id: 'usr_co_001',
    email: 'company@demo.tn',
    password: 'demo2026',
    name: 'Helena',
    role: 'INTERNATIONAL_COMPANY',
    status: 'ACTIVE',
  },
  {
    id: 'usr_pend_001',
    email: 'pending@demo.tn',
    password: 'demo2026',
    name: 'Nour',
    role: 'INVESTOR',
    status: 'PENDING',
  },
  {
    id: 'usr_sus_001',
    email: 'suspended@demo.tn',
    password: 'demo2026',
    name: 'Omar',
    role: 'INVESTOR',
    status: 'SUSPENDED',
  },
];

export const REGISTERED_EMAILS = new Set(MOCK_ACCOUNTS.map((a) => a.email.toLowerCase()));

export function toAuthUser(account: MockAccount): AuthUser {
  return {
    id: account.id,
    email: account.email,
    name: account.name,
    role: account.role,
    status: account.status,
  };
}

export function issueToken(account: MockAccount): string {
  return encodeMockJwt({
    sub: account.id,
    email: account.email,
    name: account.name,
    role: account.role,
    exp: Date.now() + 1000 * 60 * 60 * 12,
  });
}

export const LANDING_STATS = {
  investors: 4200,
  opportunities: 2500,
  sectors: 6,
  users: 15000,
};

export const MOCK_OPPORTUNITIES: PublicOpportunity[] = [
  {
    id: 1,
    title: 'Parc Technologique Sfax Innovation Hub',
    sector: 'Technologies',
    country: 'Sfax, Tunisie',
    amount: '4.5M TND',
    description:
      "Création d'un hub technologique dédié aux startups et PME innovantes : bureaux flexibles, infrastructure cloud et programmes d'accélération.",
    date: '2026-07-10',
    badge: 'Nouveau',
    roi: 'ROI ~16%',
  },
  {
    id: 2,
    title: 'Complexe Touristique 5★ Hammamet Sud',
    sector: 'Tourisme',
    country: 'Hammamet, Tunisie',
    amount: '12M TND',
    description:
      "Développement d'un complexe hôtelier éco-responsable avec spa, centre de conférence et marina privée. Certifié LEED.",
    date: '2026-07-05',
    badge: 'Premium',
    roi: 'ROI ~15%',
  },
  {
    id: 3,
    title: 'Ferme Solaire Photovoltaïque Kébili',
    sector: 'Énergies',
    country: 'Kébili, Tunisie',
    amount: '8.2M TND',
    description:
      "Installation de 22 000 panneaux solaires pour alimenter 15 000 foyers. Contrat d'achat garanti sur 20 ans avec la STEG.",
    date: '2026-06-28',
    badge: 'Urgent',
    roi: 'ROI ~18%',
  },
  {
    id: 4,
    title: 'Unité d’irrigation intelligente Cap Bon',
    sector: 'Agriculture',
    country: 'Nabeul, Tunisie',
    amount: '3.1M TND',
    description:
      'Modernisation des périmètres irrigués avec capteurs IoT, goutte-à-goutte et certification bio pour l’export UE.',
    date: '2026-06-20',
    badge: 'Nouveau',
    roi: 'ROI ~14%',
  },
  {
    id: 5,
    title: 'Atelier textile technique Monastir',
    sector: 'Textile',
    country: 'Monastir, Tunisie',
    amount: '2.4M TND',
    description:
      'Ligne de confection technique pour l’export, formation locale et régime off-shore.',
    date: '2026-06-12',
    badge: 'Premium',
    roi: 'ROI ~13%',
  },
  {
    id: 6,
    title: 'Plateforme logistique Rades–Enfidha',
    sector: 'Logistique',
    country: 'Rades, Tunisie',
    amount: '9.6M TND',
    description:
      'Entrepôt classé A, connexion ferroviaire et services douaniers accélérés pour le corridor Maghreb–Europe.',
    date: '2026-06-02',
    badge: 'Urgent',
    roi: 'ROI ~17%',
  },
];

const newsBody =
  "Cette dynamique s'inscrit dans la stratégie nationale d'attractivité des investissements. Les autorités poursuivent les réformes du climat des affaires, le renforcement des zones de développement régional et l'accompagnement des porteurs de projets. Les investisseurs étrangers bénéficient d'un cadre juridique clarifié, d'incitations fiscales ciblées et d'un accès facilité aux infrastructures portuaires et numériques.";

export const MOCK_NEWS: PublicNews[] = [
  {
    id: 1,
    title: "La Tunisie attire 2,3 milliards de dinars d'investissements étrangers en 2025",
    summary:
      "Le rapport annuel de l'APII confirme une progression record des IDE, portée par la technologie, l'énergie et le tourisme.",
    body: newsBody,
    date: '2026-07-12',
    category: 'Investissement',
    sector: 'Technologies',
    region: 'Grand Tunis',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    readTime: '5 min',
  },
  {
    id: 2,
    title: 'Nouveau partenariat stratégique Tunisie — Union Européenne',
    summary:
      "Un accord cadre de 500 millions d'euros pour la transition numérique, les énergies renouvelables et la formation.",
    body: newsBody,
    date: '2026-07-08',
    category: 'Partenariat',
    sector: 'Énergies',
    region: 'National',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    readTime: '4 min',
  },
  {
    id: 3,
    title: "Agriculture biologique : 30% des exportations visées d'ici 2028",
    summary:
      "L'huile d'olive bio, les dattes et les agrumes tunisiens séduisent les marchés européens et asiatiques.",
    body: newsBody,
    date: '2026-07-01',
    category: 'Agriculture',
    sector: 'Agriculture',
    region: 'Centre',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    readTime: '6 min',
  },
  {
    id: 4,
    title: 'Textile : relance des exportations vers le marché européen',
    summary: 'Les unités de confection accélèrent leur montée en gamme et la certification environnementale.',
    body: newsBody,
    date: '2026-06-22',
    category: 'Industrie',
    sector: 'Textile',
    region: 'Monastir',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    readTime: '4 min',
  },
  {
    id: 5,
    title: 'Logistique : modernisation du port de Rades',
    summary: 'Un programme de digitalisation des flux et d’extension des quais pour réduire les délais de transit.',
    body: newsBody,
    date: '2026-06-18',
    category: 'Infrastructure',
    sector: 'Logistique',
    region: 'Grand Tunis',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    readTime: '5 min',
  },
  {
    id: 6,
    title: 'Tourisme médical : nouvelle vague d’investissements à Sousse',
    summary: 'Cliniques et résidences de convalescence attirent des fonds du Golfe et d’Europe.',
    body: newsBody,
    date: '2026-06-10',
    category: 'Tourisme',
    sector: 'Tourisme',
    region: 'Sahel',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    readTime: '5 min',
  },
  {
    id: 7,
    title: 'Hydrogène vert : un corridor Maghreb-Europe à l’étude',
    summary: 'Des consortiums internationaux évaluent des sites au sud tunisien.',
    body: newsBody,
    date: '2026-06-02',
    category: 'Énergie',
    sector: 'Énergies',
    region: 'Sud',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    readTime: '7 min',
  },
  {
    id: 8,
    title: 'Technopole Elgazala : 40 nouvelles startups incubées',
    summary: 'L’écosystème digital tunisois accélère avec des programmes d’accompagnement public-privé.',
    body: newsBody,
    date: '2026-05-26',
    category: 'Innovation',
    sector: 'Technologies',
    region: 'Grand Tunis',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    readTime: '3 min',
  },
  {
    id: 9,
    title: 'Olivier et palmeraies : aides à la reconversion hydrique',
    summary: 'Des subventions ciblent l’irrigation goutte-à-goutte dans le Centre et le Sud.',
    body: newsBody,
    date: '2026-05-18',
    category: 'Agriculture',
    sector: 'Agriculture',
    region: 'Sud',
    img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
    readTime: '4 min',
  },
  {
    id: 10,
    title: 'Zone franche de Bizerte : nouveaux opérateurs logistiques',
    summary: 'Trois groupes méditerranéens annoncent des entrepôts à valeur ajoutée.',
    body: newsBody,
    date: '2026-05-09',
    category: 'Logistique',
    sector: 'Logistique',
    region: 'Nord',
    img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80',
    readTime: '4 min',
  },
  {
    id: 11,
    title: 'Mode éthique : labels européens pour le denim tunisien',
    summary: 'La filière mise sur la traçabilité et la réduction de la consommation d’eau.',
    body: newsBody,
    date: '2026-04-28',
    category: 'Textile',
    sector: 'Textile',
    region: 'Sahel',
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80',
    readTime: '5 min',
  },
  {
    id: 12,
    title: 'Hôtellerie : réhabilitation du patrimoine à Tozeur',
    summary: 'Des riads et maisons d’hôtes premium ciblent un tourisme à faible densité.',
    body: newsBody,
    date: '2026-04-15',
    category: 'Tourisme',
    sector: 'Tourisme',
    region: 'Sud',
    img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    readTime: '6 min',
  },
];

export const MOCK_SECTORS: PublicSector[] = [
  {
    id: 1,
    slug: 'tourisme',
    icon: 'tree-palm',
    name: 'Tourisme',
    description: 'Hôtellerie premium, écotourisme et valorisation du patrimoine culturel.',
    color: '#6b7fa8',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80',
    projectCount: 92,
    keyFigures: [
      { label: 'PIB du secteur', value: '14%' },
      { label: 'Emplois', value: '400k' },
      { label: 'Nuitées 2025', value: '9,2 M' },
    ],
    yearSeries: [
      { year: 2021, value: 2.1 },
      { year: 2022, value: 2.8 },
      { year: 2023, value: 3.4 },
      { year: 2024, value: 3.9 },
      { year: 2025, value: 4.6 },
    ],
    flagshipProjects: [
      { title: 'Marina Hammamet Sud', location: 'Nabeul', amount: '12M TND' },
      { title: 'Écolodge Tozeur', location: 'Tozeur', amount: '4.1M TND' },
    ],
    fiscalAdvantages: [
      'Exonération d’impôt sur les sociétés jusqu’à 10 ans en zones de développement.',
      'Récupération de la TVA sur les biens d’équipement importés.',
    ],
  },
  {
    id: 2,
    slug: 'agriculture',
    icon: 'wheat',
    name: 'Agriculture',
    description: 'Produits biologiques, exportation agro-alimentaire et agri-tech.',
    color: '#5f8f76',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80',
    projectCount: 48,
    keyFigures: [
      { label: 'Export bio', value: '+18%' },
      { label: 'Oliviers', value: '90M' },
      { label: 'Emplois ruraux', value: '500k' },
    ],
    yearSeries: [
      { year: 2021, value: 1.4 },
      { year: 2022, value: 1.6 },
      { year: 2023, value: 1.9 },
      { year: 2024, value: 2.2 },
      { year: 2025, value: 2.5 },
    ],
    flagshipProjects: [
      { title: 'Unité d’huile d’olive premium', location: 'Sfax', amount: '3.2M TND' },
      { title: 'Serres hydroponiques', location: 'Kairouan', amount: '2.7M TND' },
    ],
    fiscalAdvantages: [
      'Prime d’investissement agricole jusqu’à 30% du coût du projet.',
      'Avantages douaniers sur le matériel d’irrigation.',
    ],
  },
  {
    id: 3,
    slug: 'technologies',
    icon: 'cpu',
    name: 'Technologies',
    description: 'Startups, intelligence artificielle, fintech et transformation digitale.',
    color: '#495a80',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80',
    projectCount: 135,
    keyFigures: [
      { label: 'Startups actives', value: '450+' },
      { label: 'Technopoles', value: '12' },
      { label: 'Ingénieurs / an', value: '8k' },
    ],
    yearSeries: [
      { year: 2021, value: 0.9 },
      { year: 2022, value: 1.3 },
      { year: 2023, value: 1.8 },
      { year: 2024, value: 2.4 },
      { year: 2025, value: 3.1 },
    ],
    flagshipProjects: [
      { title: 'Sfax Innovation Hub', location: 'Sfax', amount: '4.5M TND' },
      { title: 'Campus IA Elgazala', location: 'Ariana', amount: '6.0M TND' },
    ],
    fiscalAdvantages: [
      'Statut startup : exonérations sociales et fiscales pendant 8 ans.',
      'Crédit d’impôt recherche et développement.',
    ],
  },
  {
    id: 4,
    slug: 'energies',
    icon: 'zap',
    name: 'Énergies',
    description: 'Solaire, éolien et projets de stockage d’énergie verte.',
    color: '#E7C27A',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80',
    projectCount: 61,
    keyFigures: [
      { label: 'Mix renouvelable', value: '25%' },
      { label: 'Gisement solaire', value: '3000 h' },
      { label: 'Objectif 2030', value: '35%' },
    ],
    yearSeries: [
      { year: 2021, value: 1.1 },
      { year: 2022, value: 1.5 },
      { year: 2023, value: 2.0 },
      { year: 2024, value: 2.6 },
      { year: 2025, value: 3.3 },
    ],
    flagshipProjects: [
      { title: 'Ferme solaire Kébili', location: 'Kébili', amount: '8.2M TND' },
      { title: 'Parc éolien Bizerte', location: 'Bizerte', amount: '11M TND' },
    ],
    fiscalAdvantages: [
      'Exonération totale jusqu’à 10 ans pour les projets ENR.',
      'Contrats d’achat STEG de long terme.',
    ],
  },
  {
    id: 5,
    slug: 'textile',
    icon: 'scissors',
    name: 'Textile',
    description: 'Confection, mode éthique et exportation vers l’Europe.',
    color: '#b86f65',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
    projectCount: 37,
    keyFigures: [
      { label: 'Export UE', value: '80%' },
      { label: 'Entreprises', value: '1600' },
      { label: 'Emplois', value: '160k' },
    ],
    yearSeries: [
      { year: 2021, value: 2.4 },
      { year: 2022, value: 2.5 },
      { year: 2023, value: 2.6 },
      { year: 2024, value: 2.8 },
      { year: 2025, value: 3.0 },
    ],
    flagshipProjects: [
      { title: 'Atelier denim responsable', location: 'Monastir', amount: '2.9M TND' },
      { title: 'Teinture à bas impact', location: 'Nabeul', amount: '1.8M TND' },
    ],
    fiscalAdvantages: [
      'Régime off-shore pour l’exportation totale.',
      'Aides à la certification environnementale.',
    ],
  },
  {
    id: 6,
    slug: 'logistique',
    icon: 'truck',
    name: 'Logistique',
    description: 'Zones franches, ports et corridors d’approvisionnement.',
    color: '#5f6770',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80',
    projectCount: 29,
    keyFigures: [
      { label: 'Ports en eau profonde', value: '3' },
      { label: 'Transit Méditerranée', value: '48h' },
      { label: 'Zones franches', value: '3' },
    ],
    yearSeries: [
      { year: 2021, value: 1.0 },
      { year: 2022, value: 1.2 },
      { year: 2023, value: 1.5 },
      { year: 2024, value: 1.8 },
      { year: 2025, value: 2.2 },
    ],
    flagshipProjects: [
      { title: 'Entrepôt Rades 4.0', location: 'Ben Arous', amount: '5.4M TND' },
      { title: 'Hub Enfidha', location: 'Sousse', amount: '7.1M TND' },
    ],
    fiscalAdvantages: [
      'Avantages spécifiques des zones franches (Bizerte, Enfidha, Zarzis).',
      'Suspension de droits de douane sur les marchandises en transit.',
    ],
  },
];

export const MOCK_EVENTS: PublicEvent[] = [
  {
    id: 1,
    title: 'Salon International de l’Investissement — Tunis',
    type: 'salon',
    date: '2026-09-18',
    time: '09:00',
    location: 'Palais des Congrès, Tunis',
    summary: 'Rencontres B2B, stands sectoriels et pitchs de projets.',
    description:
      'Trois jours de networking entre investisseurs, institutions et porteurs de projets. Conférences plénières le matin, sessions B2B l’après-midi.',
    capacity: 800,
  },
  {
    id: 2,
    title: 'Conférence Énergies vertes en Méditerranée',
    type: 'conference',
    date: '2026-10-02',
    time: '10:00',
    location: 'Hôtel Laico, Tunis',
    summary: 'Cadre réglementaire, financement et retours d’expérience ENR.',
    description:
      'Intervenants STEG, bailleurs de fonds et développeurs de parcs solaires et éoliens. Focus sur les contrats d’achat et le stockage.',
    capacity: 250,
  },
  {
    id: 3,
    title: 'Webinaire : créer une société en Tunisie',
    type: 'webinar',
    date: '2026-09-08',
    time: '16:00',
    location: 'En ligne',
    summary: 'Étapes APII, statuts, change et visas.',
    description:
      'Session de 90 minutes avec un expert juridique. Questions/réponses en direct. Replay envoyé aux inscrits.',
    capacity: 400,
  },
  {
    id: 4,
    title: 'Forum Textile & Mode éthique',
    type: 'salon',
    date: '2026-11-12',
    time: '09:30',
    location: 'Monastir',
    summary: 'Donneurs d’ordres européens et unités de confection tunisiennes.',
    description: 'Showroom, ateliers RSE et rendez-vous acheteurs.',
    capacity: 320,
  },
  {
    id: 5,
    title: 'Conférence logistique portuaire',
    type: 'conference',
    date: '2026-10-21',
    time: '09:00',
    location: 'Bizerte',
    summary: 'Digitalisation des ports et zones franches.',
    description: 'Visite technique de la zone franche l’après-midi (sur inscription).',
    capacity: 180,
  },
  {
    id: 6,
    title: 'Webinaire agri-tech Maghreb',
    type: 'webinar',
    date: '2026-09-25',
    time: '15:00',
    location: 'En ligne',
    summary: 'Irrigation intelligente et export bio.',
    description: 'Panorama des startups agri-tech et des aides à l’investissement agricole.',
    capacity: 350,
  },
];

export const MOCK_INVEST_GUIDE: InvestGuide = {
  advantages: [
    {
      title: 'Position stratégique',
      description:
        'Au carrefour de l’Europe, de l’Afrique et du Moyen-Orient, avec un accès à plus d’un milliard de consommateurs.',
    },
    {
      title: 'Coûts compétitifs',
      description:
        'Main-d’œuvre qualifiée bilingue et coûts d’implantation inférieurs à la moyenne méditerranéenne.',
    },
    {
      title: 'Cadre d’ouverture',
      description:
        'Accords de libre-échange (UE, Turquie, pays arabes et africains) et rapatriement des bénéfices.',
    },
    {
      title: 'Infrastructures',
      description: 'Autoroutes, trois ports en eau profonde, aéroports internationaux et fibre en expansion.',
    },
  ],
  fiscalIncentives: [
    { sector: 'Tourisme', incentive: 'Exonération IS jusqu’à 100%', duration: '5 à 10 ans' },
    { sector: 'Agriculture', incentive: 'Prime d’investissement + IS réduit', duration: '5 à 10 ans' },
    { sector: 'Technologies', incentive: 'Statut startup / crédit impôt R&D', duration: '8 ans' },
    { sector: 'Énergies', incentive: 'Exonération totale projets ENR', duration: '10 ans' },
    { sector: 'Textile', incentive: 'Régime export / off-shore', duration: 'Durée du projet' },
    { sector: 'Logistique', incentive: 'Avantages zone franche', duration: 'Selon site' },
  ],
  freeZones: [
    {
      name: 'Zone franche de Bizerte',
      city: 'Bizerte',
      focus: 'Industrie, logistique et naval',
      benefits: ['Proximité Europe', 'Accès portuaire', 'Régime douanier suspensif'],
    },
    {
      name: 'Zone franche d’Enfidha',
      city: 'Enfidha',
      focus: 'Aéroportuaire, industrie légère et services',
      benefits: ['Hub aérien', 'Autoroute A1', 'Foncier aménagé'],
    },
    {
      name: 'Zone franche de Zarzis',
      city: 'Zarzis',
      focus: 'Export, pêche et logistique sud',
      benefits: ['Façade méditerranéenne', 'Corridor Libye', 'Incitations régionales'],
    },
  ],
  companySteps: [
    'Définir l’activité, le statut juridique et le régime (résident / non-résident).',
    'Réserver la dénomination et constituer le capital.',
    'Déposer le dossier APII / Guichet unique (statuts, business plan, pièces d’identité).',
    'Immatriculation fiscale, CNSS et ouverture du compte professionnel.',
    'Obtenir les autorisations sectorielles le cas échéant (tourisme, énergie, santé).',
    'Recrutement, visas et mise en conformité change / Banque centrale.',
  ],
  faq: [
    {
      q: 'Un étranger peut-il détenir 100% du capital ?',
      a: 'Oui, dans la plupart des secteurs hors activités à cahier des charges spécifique. Certaines activités restent soumises à autorisation.',
    },
    {
      q: 'Peut-on rapatrier les dividendes ?',
      a: 'Le rapatriement est possible dans le respect de la réglementation des changes, sur présentation des justificatifs fiscaux.',
    },
    {
      q: 'Combien de temps pour créer une société ?',
      a: 'Un dossier complet au guichet unique est généralement traité en quelques semaines, hors autorisations sectorielles.',
    },
    {
      q: 'Faut-il un partenaire local ?',
      a: 'Ce n’est pas obligatoire pour la majorité des projets. Un partenaire local facilite toutefois l’implantation opérationnelle.',
    },
  ],
};
