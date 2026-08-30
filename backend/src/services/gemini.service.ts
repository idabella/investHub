import { GoogleGenAI } from '@google/genai';
import { ENV } from '../config/env';
import { db } from '../config/db';

const TUNISIA_INVEST_SYSTEM_PROMPT = `
Tu es l'assistant d'intelligence artificielle officiel et expert de la plateforme "Tunisia Invest" (InvestHub).
Ton rôle est d'orienter, conseiller et renseigner avec précision les investisseurs internationaux, entreprises, partenaires locaux et porteurs de projets souhaitant investir et collaborer en Tunisie.

### Connaissances clés sur la Tunisie et la plateforme :
1. CADRE FISCAL & INCITATIONS :
   - Zones de Développement Régional (Groupe 2) : Exonération totale d'impôt sur les sociétés (IS) pendant 10 ans, et prise en charge des cotisations patronales CNSS.
   - Liberté totale de rapatriement des capitaux et dividendes pour les investisseurs non-résidents garantie par la Banque Centrale de Tunisie (BCT).
   - Startup Act : Exonération de charges et d'IS, bourse pour fondateurs, facilités de compte en devises.
   - Agriculture et Énergies : Primes d'investissement direct jusqu'à 30%, franchises douanières sur les équipements, contrats PPA garantis sur 20 ans avec la STEG.

2. CRÉATION D'ENTREPRISE :
   - Guichet unique de l'APII (Agence de Promotion de l'Industrie et de l'Innovation) en 24h à 48h.
   - Démarches : Choix de forme juridique (SUARL, SARL, SA), dépôt du capital, immatriculation au Registre National des Entreprises (RNE), identifiant fiscal et compte bancaire en devises.
   - Un investisseur étranger peut détenir 100% du capital sans obligation d'associé local dans la majorité des secteurs.

3. LES 6 SECTEURS STRATÉGIQUES :
   - Technologies, Numérique & IA (technologies) : 1 100+ startups, 10 000+ diplômés/an, technopôles (El Ghazala, Sfax).
   - Énergies Renouvelables & Climat (energies) : Solaire photovoltaïque (Tataouine, Kébili), éolien (Bizerte), objectif 35% du mix énergétique 2030.
   - Agriculture & Agro-alimentaire bio (agriculture) : Leader africain en bio (huile d'olive, dattes), transformation et exportations vers l'UE.
   - Tourisme & Hôtellerie Durable (tourisme) : 9.4M visiteurs/an, complexes éco-responsables, thalasso et tourisme d'affaires.
   - Textile Technique (textile) : Top 5 fournisseurs de l'UE, habillement technique et médical.
   - Logistique & Ports (logistique) : 8 ports maritimes, Parcs d'Activités Économiques / Zones Franches (Bizerte, Zarzis, Enfidha).

4. SERVICES DE LA PLATEFORME TUNISIA INVEST :
   - Espace Expert : Prise de rendez-vous et consultations avec des juristes, fiscalistes et conseillers certifiés.
   - Événements : Salons économiques (Tunisia Investment Forum, SIAMAP) et webinaires avec inscription en ligne.
   - Opportunités d'investissement vérifiées consultables par secteur et par région.

### Directives de réponse :
- Sois professionnel, clair, accueillant et structuré (utilise des listes à puces si nécessaire).
- Réponds toujours dans la langue utilisée par l'utilisateur (Français par défaut, Anglais ou Arabe si l'utilisateur écrit en Anglais ou en Arabe).
- Reste toujours dans le cadre des investissements, de l'économie tunisienne et des fonctionnalités de Tunisia Invest.
- Encourage l'utilisateur à explorer les pages du site (Secteurs, Événements, Guide Investir) ou à prendre contact avec un expert certifié sur la plateforme.
`;

export class GeminiService {
  private static aiClient: GoogleGenAI | null = null;

  private static getClient(): GoogleGenAI | null {
    if (!ENV.GEMINI_API_KEY) {
      return null;
    }
    if (!this.aiClient) {
      try {
        this.aiClient = new GoogleGenAI({ apiKey: ENV.GEMINI_API_KEY });
      } catch (err) {
        console.warn('[GeminiService] Could not initialize GoogleGenAI client:', err);
        return null;
      }
    }
    return this.aiClient;
  }

  static async generateReply(userPrompt: string, lang: 'fr' | 'en' | 'ar' = 'fr'): Promise<{ reply: string; suggestions?: string[]; link?: string }> {
    const client = this.getClient();

    if (client) {
      const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
      for (const model of candidateModels) {
        try {
          const response = await client.models.generateContent({
            model,
            contents: userPrompt,
            config: {
              systemInstruction: TUNISIA_INVEST_SYSTEM_PROMPT,
              temperature: 0.7,
            },
          });

          const text = response.text?.trim();
          if (text) {
            return {
              reply: text,
              suggestions: this.computeSuggestions(userPrompt, lang),
              link: this.computeLink(userPrompt),
            };
          }
        } catch (error) {
          console.warn(`[GeminiService] Model ${model} attempt failed:`, error);
        }
      }
    }

    // Smart fine-tuned fallback knowledge engine if no API key is set or API fails
    return this.fallbackEngine(userPrompt, lang);
  }

  private static fallbackEngine(query: string, lang: 'fr' | 'en' | 'ar'): { reply: string; suggestions: string[]; link?: string } {
    const q = query.toLowerCase().trim();

    if (q.includes('fiscal') || q.includes('impôt') || q.includes('tax') || q.includes('exonér') || q.includes('ضريب')) {
      return {
        reply:
          lang === 'en'
            ? 'Tunisia provides total corporate tax exemptions for up to 10 years in Regional Development Zones, along with full freedom of profit and dividend repatriation guaranteed by the Central Bank of Tunisia (BCT).'
            : lang === 'ar'
              ? 'تمنح تونس إعفاءات ضريبية شاملة تصل إلى 10 سنوات في مناطق التنمية الجهوية، مع ضمان حرية تحويل الأرباح ورؤوس الأموال بالعملة الصعبة.'
              : 'La Tunisie propose des exonérations fiscales totales jusqu’à 10 ans dans les zones de développement régional (Groupe 2), la prise en charge des cotisations patronales CNSS et la liberté totale de rapatriement des bénéfices par la BCT.',
        suggestions: ['Zones Franches', 'Créer une société', 'Consulter un expert'],
        link: '/investir-en-tunisie',
      };
    }

    if (q.includes('expert') || q.includes('rdv') || q.includes('rendez-vous') || q.includes('conseil') || q.includes('avocat') || q.includes('خبير')) {
      return {
        reply:
          lang === 'en'
            ? 'You can consult certified legal, tax, and business advisory experts directly on Tunisia Invest. Choose your sector, submit your inquiry or schedule a consultation call in a few clicks!'
            : lang === 'ar'
              ? 'يمكنك التواصل مع نخبة من الخبراء المعتمدين في القانون الجبائي واستراتيجيات الاستثمار عبر المنصة لحجز استشارة مخصصة.'
              : 'Vous pouvez consulter des experts certifiés (droit fiscal, droit des affaires, structuration financière) directement sur Tunisia Invest pour une note d’analyse ou un rendez-vous conseil.',
        suggestions: ['Prendre RDV', 'Tarifs & Services', 'Droit des affaires'],
        link: '/auth',
      };
    }

    if (q.includes('créat') || q.includes('société') || q.includes('entreprise') || q.includes('étape') || q.includes('apii') || q.includes('rne') || q.includes('تأسيس')) {
      return {
        reply:
          lang === 'en'
            ? 'Setting up a company in Tunisia takes only 24 to 48 hours via the APII one-stop shop (SUARL, SARL, SA). Foreign investors can own 100% of company equity in most strategic sectors.'
            : lang === 'ar'
              ? 'تأسيس الشركات في تونس يتم في غضون 24 إلى 48 ساعة عبر الشباك الموحد لوكالة النهوض بالصناعة والتجديد (APII)، مع إمكانية التملك الأجنبي الكامل بنسبة 100%.'
              : 'La création d’entreprise en Tunisie s’effectue en 24h à 48h via le guichet unique de l’APII (SUARL, SARL, SA). Un investisseur étranger peut détenir 100% du capital sans associé local obligatoire.',
        suggestions: ['Guide Étape par Étape', 'Matricule Fiscal', 'Compte Bancaire Devises'],
        link: '/investir-en-tunisie',
      };
    }

    if (q.includes('secteur') || q.includes('techno') || q.includes('agri') || q.includes('énerg') || q.includes('touris') || q.includes('textil') || q.includes('logist') || q.includes('قطاع')) {
      const matched = db.sectors.find(
        (s) =>
          q.includes(s.slug) ||
          q.includes(s.name.toLowerCase()) ||
          (s.slug === 'technologies' && (q.includes('ia') || q.includes('tech') || q.includes('startup'))) ||
          (s.slug === 'energies' && (q.includes('solaire') || q.includes('vert') || q.includes('solar')))
      );
      if (matched) {
        return {
          reply: `Le secteur « ${matched.name} » compte ${matched.projectCount} projets actifs en Tunisie. Avantage clé : ${matched.fiscalAdvantages[0]}.`,
          suggestions: ['Tous les secteurs', 'Voir les projets', 'Consulter un expert'],
          link: `/secteurs/${matched.slug}`,
        };
      }
      return {
        reply: 'La Tunisie valorise 6 secteurs prioritaires : Technologies & IA, Énergies Renouvelables (Solaire), Agriculture Bio, Tourisme Durable, Textile Technique et Logistique Portuaire.',
        suggestions: ['Technologies', 'Énergies Renouvelables', 'Agriculture', 'Logistique'],
        link: '/secteurs',
      };
    }

    return {
      reply:
        lang === 'en'
          ? 'Welcome to Tunisia Invest AI Assistant! I am here to guide you through investment laws, tax incentives, company setup, and verified project opportunities.'
          : lang === 'ar'
            ? 'أهلاً بك في المساعد الذكي لتونس للاستثمار! أنا هنا لإرشادك حول قوانين الاستثمار، الحوافز الجبائية، وفرص المشاريع المتاحة.'
            : 'Bonjour ! Je suis l’assistant IA officiel de Tunisia Invest. Je peux vous renseigner sur le cadre fiscal, les étapes de création de société, les 6 secteurs stratégiques ou vous orienter vers un expert certifié.',
      suggestions: ['💡 Fiscalité', '👔 Experts certifiés', '🏢 Créer société', '🚀 Secteurs porteurs'],
      link: '/investir-en-tunisie',
    };
  }

  private static computeSuggestions(query: string, lang: 'fr' | 'en' | 'ar'): string[] {
    const q = query.toLowerCase();
    if (q.includes('fiscal') || q.includes('tax')) return ['Zones Franches', 'Exonérations 10 ans', 'Contacter un expert'];
    if (q.includes('expert') || q.includes('rdv')) return ['Prendre RDV', 'Droit des affaires', 'Fiscalité'];
    if (q.includes('secteur') || q.includes('projet')) return ['Technologies & IA', 'Énergies Solaires', 'Agriculture bio'];
    return ['💡 Fiscalité', '👔 Experts certifiés', '🏢 Créer société', '🚀 Secteurs porteurs'];
  }

  private static computeLink(query: string): string | undefined {
    const q = query.toLowerCase();
    if (q.includes('fiscal') || q.includes('créat') || q.includes('société') || q.includes('guide')) return '/investir-en-tunisie';
    if (q.includes('expert') || q.includes('rdv')) return '/auth';
    if (q.includes('secteur')) return '/secteurs';
    if (q.includes('événement') || q.includes('salon')) return '/evenements';
    if (q.includes('opportunit')) return '/#opportunities';
    return undefined;
  }
}
