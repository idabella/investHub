import { Injectable, signal } from '@angular/core';
import { LANDING_DICT } from '../i18n/landing.dict';

export type Lang = 'fr' | 'en' | 'ar';

const KEY = 'ti_lang';

const BASE: Record<Lang, Record<string, string>> = {
  fr: {
    'nav.home': 'Accueil',
    'nav.opportunities': 'Opportunités',
    'nav.sectors': 'Secteurs',
    'nav.news': 'Actualités',
    'nav.events': 'Événements',
    'nav.invest': 'Investir en Tunisie',
    'nav.login': 'Connexion',
    'nav.register': "S'inscrire",
    'nav.workspace': 'Mon Espace',
    'role.investor': 'Investisseur',
    'role.expert': 'Expert',
    'role.local-partner': 'Partenaire local',
    'role.international-company': 'Société internationale',
    'footer.tagline': 'INVESTIR · CONSULTER · COLLABORER',
    'footer.desc':
      'La plateforme de référence pour connecter investisseurs, experts, partenaires locaux et opportunités en Tunisie.',
    'footer.platform': 'Plateforme',
    'footer.contact': 'Contact',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': "Conditions d'utilisation",
    'footer.rights': 'Tous droits réservés.',
    'footer.hours': 'Lun–Ven · 8h00 – 17h00',
    'footer.address': 'Centre Urbain Nord, Tunis 1082, Tunisie',
    'chatbot.title': 'Assistant Tunisia Invest',
    'chatbot.placeholder': 'Posez votre question à l’assistant IA...',
    'chatbot.close': 'Fermer',
  },
  en: {
    'nav.home': 'Home',
    'nav.opportunities': 'Opportunities',
    'nav.sectors': 'Sectors',
    'nav.news': 'News',
    'nav.events': 'Events',
    'nav.invest': 'Invest in Tunisia',
    'nav.login': 'Log in',
    'nav.register': 'Sign up',
    'nav.workspace': 'My Workspace',
    'role.investor': 'Investor',
    'role.expert': 'Expert',
    'role.local-partner': 'Local Partner',
    'role.international-company': 'International Company',
    'footer.tagline': 'INVEST · CONSULT · COLLABORATE',
    'footer.desc':
      'The reference platform connecting investors, experts, local partners and opportunities in Tunisia.',
    'footer.platform': 'Platform',
    'footer.contact': 'Contact',
    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy policy',
    'footer.terms': 'Terms of use',
    'footer.rights': 'All rights reserved.',
    'footer.hours': 'Mon–Fri · 8:00 AM – 5:00 PM',
    'footer.address': 'Centre Urbain Nord, Tunis 1082, Tunisia',
    'chatbot.title': 'Tunisia Invest Assistant',
    'chatbot.placeholder': 'Ask your question to the AI assistant...',
    'chatbot.close': 'Close',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.opportunities': 'الفرص',
    'nav.sectors': 'القطاعات',
    'nav.news': 'الأخبار',
    'nav.events': 'الفعاليات',
    'nav.invest': 'الاستثمار في تونس',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'إنشاء حساب',
    'nav.workspace': 'فضاءي',
    'role.investor': 'مستثمر',
    'role.expert': 'خبير',
    'role.local-partner': 'شريك محلي',
    'role.international-company': 'شركة دولية',
    'footer.tagline': 'استثمر · استشر · تعاون',
    'footer.desc': 'المنصة المرجعية لربط المستثمرين والخبراء والشركاء المحليين والفرص في تونس.',
    'footer.platform': 'المنصة',
    'footer.contact': 'اتصل بنا',
    'footer.legal': 'إشعار قانوني',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الاستخدام',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.hours': 'الإثنين–الجمعة · 8:00 – 17:00',
    'footer.address': 'المركز العمراني الشمالي، تونس 1082، تونس',
    'chatbot.title': 'مساعد تونس إنفست',
    'chatbot.placeholder': 'اطرح سؤالك على المساعد الذكي...',
    'chatbot.close': 'إغلاق',
  },
};

const DICT: Record<Lang, Record<string, string>> = {
  fr: { ...BASE.fr, ...LANDING_DICT.fr },
  en: { ...BASE.en, ...LANDING_DICT.en },
  ar: { ...BASE.ar, ...LANDING_DICT.ar },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(this.read());

  constructor() {
    this.applyDir(this.lang());
  }

  t(key: string, params?: Record<string, string | number>): string {
    let value = DICT[this.lang()][key] ?? DICT.fr[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.replaceAll(`{${k}}`, String(v));
      }
    }
    return value;
  }

  locale(): string {
    const map: Record<Lang, string> = { fr: 'fr-TN', en: 'en-GB', ar: 'ar-TN' };
    return map[this.lang()];
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    localStorage.setItem(KEY, lang);
    this.applyDir(lang);
  }

  private read(): Lang {
    const v = localStorage.getItem(KEY);
    return v === 'en' || v === 'ar' || v === 'fr' ? v : 'fr';
  }

  private applyDir(lang: Lang): void {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
}
