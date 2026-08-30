import { Consultation } from '../../features/consultations/models/consultation.model';
import { Meeting } from '../../features/dashboard/models/meeting.model';
import { DashboardStats } from '../../features/dashboard/models/stats.model';
import { Notification } from '../models/notification.model';
import { Expert } from '../../features/profile/models/expert.model';
import {
  HOURS,
  RecurringRule,
  SlotState,
  WEEK_DAYS,
} from '../../features/calendar/models/schedule.model';
import { MonthlyRevenue, Transaction } from '../../features/revenue/models/transaction.model';

export const STATS: DashboardStats = {
  consultationsThisMonth: 47,
  pendingConsultations: 8,
  monthlyRevenue: 18450,
  averageRating: 4.8,
  revenueThisMonth: 18450,
  revenueLastMonth: 14200,
  revenueGrowth: 29.9,
  upcomingPayouts: 2340,
};

export const CONSULTATIONS: Consultation[] = [
  {
    id: 'C-2026-0142',
    country: 'Allemagne',
    countryCode: 'DE',
    subject: 'Création de filiale à Tunis — fiscalité et statuts',
    question:
      'Bonjour, nous souhaitons créer une filiale à Tunis pour notre activité de conseil en ingénierie. Pouvez-vous nous expliquer les options de statuts juridiques, les obligations fiscales pour une société étrangère et les délais moyens de constitution ?',
    receivedAt: '27 juin 2026, 09:14',
    hoursAgo: 26,
    status: 'pending',
    priority: 'high',
    attachments: ['Business_Plan_2026.pdf', 'Statuts_SARL_Allemagne.pdf'],
    history: [
      {
        id: 'h1',
        role: 'client',
        message: 'Demande initiale reçue via la marketplace.',
        at: '27 juin 2026, 09:14',
        status: 'pending',
        priority: 'high',
      },
      {
        id: 'h2',
        role: 'system',
        message: 'Consultation assignée à Mehdi Ben Salah.',
        at: '27 juin 2026, 09:15',
      },
    ],
  },
  {
    id: 'C-2026-0138',
    country: 'France',
    countryCode: 'FR',
    subject: 'Investissement immobilier — régime des non-résidents',
    question:
      'Je suis résident fiscal français et j\'envisage l\'achat de deux appartements à Sousse. Quelles sont les formalités, la fiscalité applicable et les risques à anticiper ?',
    receivedAt: '26 juin 2026, 16:42',
    hoursAgo: 18,
    status: 'pending',
    priority: 'medium',
    history: [
      {
        id: 'h1',
        role: 'client',
        message: 'Question soumise depuis le profil public.',
        at: '26 juin 2026, 16:42',
        status: 'pending',
        priority: 'medium',
      },
    ],
  },
  {
    id: 'C-2026-0135',
    country: 'Italie',
    countryCode: 'IT',
    subject: 'Contrat de distribution exclusive en Tunisie',
    question:
      'Notre entreprise italienne souhaite nommer un distributeur exclusif en Tunisie. Pouvez-vous réviser notre projet de contrat et signaler les clauses sensibles au regard du droit tunisien ?',
    receivedAt: '26 juin 2026, 11:20',
    hoursAgo: 12,
    status: 'pending',
    priority: 'high',
    attachments: ['Draft_Distribution_Contract.docx'],
  },
  {
    id: 'C-2026-0129',
    country: 'Émirats arabes unis',
    countryCode: 'AE',
    subject: 'Repatriement de dividendes — conformité change',
    question:
      'Nous avons une participation dans une SARL tunisienne et envisageons un remboursement de compte courant suivi d\'une distribution de dividendes. Quelle procédure de change et quels documents préparer ?',
    receivedAt: '25 juin 2026, 08:05',
    hoursAgo: 8,
    status: 'answered',
    priority: 'medium',
    rating: 5,
  },
  {
    id: 'C-2026-0118',
    country: 'Canada',
    countryCode: 'CA',
    subject: 'Due diligence avant acquisition d\'une PME locale',
    question:
      'Nous entrons en négociation pour racheter une PME agroalimentaire près de Sfax. Pouvez-vous nous proposer une checklist de due diligence juridique et sociale ?',
    receivedAt: '24 juin 2026, 14:30',
    hoursAgo: 48,
    status: 'scheduled',
    priority: 'high',
    rating: 4,
  },
  {
    id: 'C-2026-0107',
    country: 'Royaume-Uni',
    countryCode: 'GB',
    subject: 'Contrat de prestation de services transfrontalier',
    question:
      'Notre cabinet londonien facture des missions de conseil à des clients tunisiens. Faut-il immatriculer une succursale ou peut-on opérer via facturation directe ?',
    receivedAt: '23 juin 2026, 10:18',
    hoursAgo: 72,
    status: 'completed',
    priority: 'low',
    rating: 5,
  },
  {
    id: 'C-2026-0099',
    country: 'Espagne',
    countryCode: 'ES',
    subject: 'Recrutement d\'expatriés — formalités CNSS',
    question:
      'Nous prévoyons d\'envoyer trois cadres espagnols sur site à Tunis pour 18 mois. Quelles sont les démarches CNSS, fiscales et de visa à prévoir ?',
    receivedAt: '22 juin 2026, 09:55',
    hoursAgo: 96,
    status: 'pending',
    priority: 'medium',
  },
  {
    id: 'C-2026-0088',
    country: 'Belgique',
    countryCode: 'BE',
    subject: 'Optimisation de structure holding',
    question:
      'Nous étudions une structure holding belge au-dessus d\'une filiale tunisienne. Quels avantages et contraintes fiscales en droit tunisien ?',
    receivedAt: '20 juin 2026, 15:40',
    hoursAgo: 120,
    status: 'answered',
    priority: 'low',
    rating: 4,
  },
  {
    id: 'C-2026-0075',
    country: 'Qatar',
    countryCode: 'QA',
    subject: 'Projet d\'investissement dans l\'énergie solaire',
    question:
      'Un fonds qatari souhaite co-investir dans un parc solaire en Tunisie. Pouvez-vous détailler le cadre des investissements étrangers et les incitations disponibles ?',
    receivedAt: '18 juin 2026, 11:02',
    hoursAgo: 168,
    status: 'completed',
    priority: 'high',
    rating: 5,
  },
];

export const UPCOMING_MEETINGS: Meeting[] = [
  {
    id: 'M-001',
    country: 'Allemagne',
    countryCode: 'DE',
    date: 'Aujourd\'hui',
    isoDate: '2026-06-27',
    time: '14:30',
    durationMin: 45,
    subject: 'Visioconférence — création de filiale',
    withinNext24h: true,
  },
  {
    id: 'M-002',
    country: 'France',
    countryCode: 'FR',
    date: 'Demain',
    isoDate: '2026-06-28',
    time: '10:00',
    durationMin: 30,
    subject: 'Point fiscalité immobilière',
    withinNext24h: true,
  },
  {
    id: 'M-003',
    country: 'Italie',
    countryCode: 'IT',
    date: '30 juin 2026',
    isoDate: '2026-06-30',
    time: '16:00',
    durationMin: 60,
    subject: 'Revue contrat de distribution',
  },
  {
    id: 'M-004',
    country: 'Canada',
    countryCode: 'CA',
    date: '2 juil. 2026',
    isoDate: '2026-07-02',
    time: '11:30',
    durationMin: 45,
    subject: 'Due diligence agroalimentaire',
  },
  {
    id: 'M-005',
    country: 'Royaume-Uni',
    countryCode: 'GB',
    date: '4 juil. 2026',
    isoDate: '2026-07-04',
    time: '09:00',
    durationMin: 30,
    subject: 'Suivi contrat transfrontalier',
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'N-001',
    kind: 'consultation',
    title: 'Nouvelle consultation',
    body: 'Demande reçue d\'Allemagne — Création de filiale à Tunis',
    at: 'Il y a 26 h',
    unread: true,
    link: '/consultations/C-2026-0142',
  },
  {
    id: 'N-002',
    kind: 'meeting',
    title: 'Rappel de rendez-vous',
    body: 'Visioconférence avec un investisseur allemand à 14:30',
    at: 'Il y a 2 h',
    unread: true,
    link: '/calendar',
  },
  {
    id: 'N-003',
    kind: 'payment',
    title: 'Paiement reçu',
    body: '450 € — Consultation C-2026-0129',
    at: 'Hier',
    unread: true,
    link: '/revenue',
  },
  {
    id: 'N-004',
    kind: 'consultation',
    title: 'Consultation en attente',
    body: 'France — Investissement immobilier, réponse attendue',
    at: 'Hier',
    unread: false,
    link: '/consultations/C-2026-0138',
  },
  {
    id: 'N-005',
    kind: 'product',
    title: 'Nouveauté Premium',
    body: 'Découvrez le secrétaire virtuel IA pour votre cabinet',
    at: 'Il y a 3 j',
    unread: false,
    link: '/premium',
  },
];

export const MONTHLY_REVENUE: MonthlyRevenue[] = [
  { month: 'Jan', revenue: 11200 },
  { month: 'Fév', revenue: 12800 },
  { month: 'Mar', revenue: 13500 },
  { month: 'Avr', revenue: 14100 },
  { month: 'Mai', revenue: 14200 },
  { month: 'Juin', revenue: 18450 },
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: 'INV-2026-0627',
    date: '27 juin 2026',
    description: 'Consultation C-2026-0129 — Dividendes',
    amount: 450,
    status: 'paid',
  },
  {
    id: 'INV-2026-0624',
    date: '24 juin 2026',
    description: 'Abonnement mensuel — Featured Profile',
    amount: 89,
    status: 'paid',
  },
  {
    id: 'INV-2026-0620',
    date: '20 juin 2026',
    description: 'Consultation C-2026-0088 — Holding',
    amount: 380,
    status: 'paid',
  },
  {
    id: 'INV-2026-0618',
    date: '18 juin 2026',
    description: 'Consultation C-2026-0075 — Énergie solaire',
    amount: 520,
    status: 'paid',
  },
  {
    id: 'INV-2026-0615',
    date: '15 juin 2026',
    description: 'Consultation C-2026-0107 — Services transfrontaliers',
    amount: 420,
    status: 'pending',
  },
  {
    id: 'INV-2026-0610',
    date: '10 juin 2026',
    description: 'Remboursement client — double facturation',
    amount: -150,
    status: 'refunded',
  },
  {
    id: 'INV-2026-0605',
    date: '5 juin 2026',
    description: 'Consultation C-2026-0055 — Zone franche',
    amount: 490,
    status: 'paid',
  },
  {
    id: 'INV-2026-0601',
    date: '1 juin 2026',
    description: 'Versement plateforme — Mai 2026',
    amount: 14200,
    status: 'paid',
  },
];

export const EXPERT: Expert = {
  firstName: 'Mehdi',
  lastName: 'Ben Salah',
  title: 'Avocat fiscaliste — Conseil en investissement',
  specialization: 'Droit des affaires et fiscalité internationale',
  country: 'Tunisie',
  yearsExperience: 14,
  bio:
    'Avocat fiscaliste basé à Tunis, j\'accompagne depuis plus de 14 ans des investisseurs internationaux dans leurs projets en Tunisie : création de sociétés, structuration fiscale, due diligence et conformité réglementaire. Membre du barreau de Tunis et conseiller agréé pour les investissements étrangers.',
  languages: 'Français, Arabe, Anglais, Italien',
  website: 'https://www.mbs-counsel.tn',
  linkedin: 'https://linkedin.com/in/mehdi-bensalah',
  consultationPrice: 450,
  subscriptionPrice: 890,
  rating: 4.8,
  verified: true,
  expertiseTags: [
    'Fiscalité internationale',
    'Création de sociétés',
    'Due diligence',
    'Investissements étrangers',
    'Contrats commerciaux',
    'Conformité change',
  ],
};

export const INITIAL_SCHEDULE: SlotState[][] = [
  ['blocked', 'available', 'available', 'booked', 'available', 'free', 'free'],
  ['blocked', 'available', 'booked', 'booked', 'available', 'free', 'free'],
  ['available', 'available', 'available', 'booked', 'available', 'blocked', 'free'],
  ['available', 'booked', 'booked', 'available', 'available', 'blocked', 'free'],
  ['available', 'available', 'available', 'available', 'blocked', 'free', 'free'],
  ['blocked', 'blocked', 'free', 'free', 'free', 'free', 'free'],
  ['available', 'available', 'available', 'booked', 'available', 'free', 'free'],
  ['available', 'booked', 'available', 'available', 'available', 'free', 'free'],
  ['booked', 'booked', 'available', 'available', 'blocked', 'free', 'free'],
  ['available', 'available', 'available', 'available', 'available', 'free', 'free'],
  ['blocked', 'available', 'available', 'available', 'blocked', 'free', 'free'],
];

export const INITIAL_RECURRING_RULES: RecurringRule[] = [
  { id: 'R-001', day: 'Lundi', from: '09:00', to: '12:00' },
  { id: 'R-002', day: 'Mercredi', from: '14:00', to: '17:00' },
  { id: 'R-003', day: 'Vendredi', from: '10:00', to: '13:00' },
];

export const WEEK_SUMMARY = {
  bookedAppointments: 3,
  availableSlots: 8,
  blockedHours: 14,
  utilisationPercent: 62,
};

export { WEEK_DAYS, HOURS };

export const REPLY_SNIPPETS = {
  greeting:
    'Bonjour,\n\nMerci pour votre confiance et pour votre intérêt pour l\'investissement en Tunisie.\n\n',
  pricing:
    'Mes honoraires pour une consultation initiale de 45 minutes sont de 450 € TTC. Un devis détaillé vous sera transmis après analyse de votre dossier.\n\n',
  calendar:
    'Je vous invite à réserver un créneau directement via mon calendrier de disponibilités : https://tunisia-invest.tn/expert/mehdi-bensalah/calendrier\n\n',
  disclaimer:
    'Les informations communiquées le sont à titre indicatif et ne constituent pas un avis juridique définitif. Une analyse approfondie de votre situation sera nécessaire avant toute décision.\n\n',
};

export const ACTIVE_SESSIONS = [
  {
    id: 'S-001',
    device: 'Windows — Chrome',
    location: 'Tunis, Tunisie',
    current: true,
    lastActive: 'Session active',
  },
  {
    id: 'S-002',
    device: 'iPhone 15 — Safari',
    location: 'Tunis, Tunisie',
    current: false,
    lastActive: 'Il y a 2 h',
  },
  {
    id: 'S-003',
    device: 'MacBook Pro — Firefox',
    location: 'Paris, France',
    current: false,
    lastActive: 'Il y a 3 j',
  },
];

export const PREMIUM_FEATURES = [
  {
    id: 'verified',
    icon: 'shield-check',
    title: 'Badge Expert Vérifié',
    description:
      'Renforcez la confiance des investisseurs internationaux avec un badge de vérification officiel sur votre profil public.',
    benefits: [
      'Visibilité accrue dans les résultats de recherche',
      'Badge affiché sur toutes vos consultations',
      'Priorité dans les recommandations de la plateforme',
    ],
    price: 'Inclus',
    status: 'active' as const,
    actionLabel: 'Gérer',
  },
  {
    id: 'ai-secretary',
    icon: 'sparkles',
    title: 'Secrétaire Virtuel IA',
    description:
      'Automatisez la triage des demandes, la rédaction de brouillons et la planification de rendez-vous grâce à l\'intelligence artificielle.',
    benefits: [
      'Réponses pré-rédigées adaptées à votre style',
      'Classement automatique par priorité',
      'Synchronisation avec votre calendrier',
    ],
    price: '39 €/mois',
    status: 'available' as const,
    actionLabel: 'Mettre à niveau',
  },
  {
    id: 'featured',
    icon: 'star',
    title: 'Profil Mis en Avant',
    description:
      'Apparaissez en tête des résultats pour les investisseurs recherchant votre spécialité et votre zone géographique.',
    benefits: [
      'Placement premium sur la marketplace',
      'Statistiques de visibilité détaillées',
      'Badge « Expert recommandé »',
    ],
    price: '89 €/mois',
    status: 'available' as const,
    actionLabel: 'Mettre à niveau',
  },
];
