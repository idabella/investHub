import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  MOCK_ACCOUNTS,
  MOCK_EVENTS,
  MOCK_INVEST_GUIDE,
  MOCK_NEWS,
  MOCK_OPPORTUNITIES,
  MOCK_SECTORS,
  REGISTERED_EMAILS,
  LANDING_STATS,
  issueToken,
  toAuthUser,
} from '../data/public-mock-db';
import { ApiRole } from '../models/auth.model';

const LATENCY = 420;

function ok<T>(body: T, status = 200) {
  return of(new HttpResponse({ status, body })).pipe(delay(LATENCY));
}

function fail(status: number, code: string, message: string) {
  return throwError(
    () =>
      new HttpErrorResponse({
        status,
        error: { code, message },
      }),
  ).pipe(delay(LATENCY));
}

function pathOf(url: string): string {
  try {
    const u = new URL(url, 'http://local');
    return u.pathname.replace(/\/+$/, '') || '/';
  } catch {
    return url.split('?')[0];
  }
}

function query(url: string): URLSearchParams {
  const q = url.includes('?') ? url.slice(url.indexOf('?') + 1) : '';
  return new URLSearchParams(q);
}

function bearer(req: { headers: { get(n: string): string | null } }): string | null {
  const h = req.headers.get('Authorization');
  if (!h?.startsWith('Bearer ')) return null;
  return h.slice(7);
}

function isAuthed(req: { headers: { get(n: string): string | null } }): boolean {
  const t = bearer(req);
  if (!t) return false;
  try {
    const payload = JSON.parse(atob(t.split('.')[1]));
    return !!payload?.sub;
  } catch {
    return false;
  }
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  // Always let chatbot requests go to the real backend
  if (req.url.includes('/chatbot/message')) {
    return next(req);
  }

  if (!environment.mockApi || !req.url.includes(environment.apiUrl)) {
    return next(req);
  }

  const path = pathOf(req.url);
  const params = query(req.url);
  const method = req.method.toUpperCase();

  if (method === 'POST' && path === '/api/auth/login') {
    const body = req.body as { email?: string; password?: string };
    const email = (body.email ?? '').trim().toLowerCase();
    const account = MOCK_ACCOUNTS.find((a) => a.email.toLowerCase() === email);
    if (!account || account.password !== body.password) {
      return fail(401, 'INVALID_CREDENTIALS', 'Adresse e-mail ou mot de passe incorrect.');
    }
    if (account.status === 'PENDING') {
      return fail(403, 'ACCOUNT_PENDING', 'Votre compte est en attente de validation.');
    }
    if (account.status === 'SUSPENDED') {
      return fail(403, 'ACCOUNT_SUSPENDED', 'Votre compte a été suspendu. Contactez le support.');
    }
    return ok({ token: issueToken(account), user: toAuthUser(account) });
  }

  if (method === 'POST' && path === '/api/auth/register') {
    const body = req.body as { email?: string; role?: string; firstName?: string; lastName?: string };
    const email = (body.email ?? '').trim().toLowerCase();
    if (REGISTERED_EMAILS.has(email)) {
      return fail(409, 'EMAIL_EXISTS', 'Un compte existe déjà avec cette adresse e-mail.');
    }
    REGISTERED_EMAILS.add(email);
    const role = (body.role === 'PARTNER' ? 'LOCAL_PARTNER' : body.role ?? 'INVESTOR') as ApiRole;
    const pending = role === 'LOCAL_PARTNER';
    const id = `usr_${Date.now()}`;
    if (!pending) {
      MOCK_ACCOUNTS.push({
        id,
        email,
        password: (req.body as { password?: string }).password ?? 'demo2026',
        name: body.firstName ?? 'Utilisateur',
        role,
        status: 'ACTIVE',
      });
    }
    return ok({
      success: true,
      userId: id,
      status: pending ? 'PENDING' : 'ACTIVE',
      message: pending
        ? 'Votre demande a été transmise. Un administrateur validera votre compte.'
        : 'Votre compte a été créé. Vous pouvez vous connecter.',
    });
  }

  if (method === 'POST' && path === '/api/auth/forgot-password') {
    return ok({
      success: true,
      message:
        'Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé.',
    });
  }

  if (method === 'GET' && path === '/api/auth/reset-token') {
    const token = params.get('token') ?? '';
    if (token === 'expired-reset-token') {
      return fail(410, 'TOKEN_EXPIRED', 'Ce lien de réinitialisation a expiré.');
    }
    if (token !== 'valid-reset-token') {
      return fail(400, 'TOKEN_INVALID', 'Lien de réinitialisation invalide.');
    }
    return ok({ valid: true });
  }

  if (method === 'POST' && path === '/api/auth/reset-password') {
    const body = req.body as { token?: string; password?: string };
    if (body.token === 'expired-reset-token') {
      return fail(410, 'TOKEN_EXPIRED', 'Ce lien de réinitialisation a expiré.');
    }
    if (body.token !== 'valid-reset-token') {
      return fail(400, 'TOKEN_INVALID', 'Lien de réinitialisation invalide.');
    }
    if (!body.password || body.password.length < 8) {
      return fail(400, 'TOKEN_INVALID', 'Mot de passe trop court.');
    }
    return ok({ success: true });
  }

  if (method === 'GET' && path === '/api/landing/stats') {
    return ok(LANDING_STATS);
  }

  if (method === 'GET' && path === '/api/opportunities') {
    const limit = Number(params.get('limit') ?? '3');
    return ok(MOCK_OPPORTUNITIES.slice(0, limit));
  }

  if (method === 'GET' && path === '/api/news') {
    const page = Math.max(1, Number(params.get('page') ?? '1'));
    const pageSize = Math.max(1, Number(params.get('pageSize') ?? '10'));
    const sector = (params.get('sector') ?? '').toLowerCase();
    const region = (params.get('region') ?? '').toLowerCase();
    const q = (params.get('q') ?? '').toLowerCase().trim();
    let items = [...MOCK_NEWS];
    if (sector) items = items.filter((n) => n.sector.toLowerCase() === sector);
    if (region) items = items.filter((n) => n.region.toLowerCase() === region);
    if (q) {
      items = items.filter(
        (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q),
      );
    }
    const total = items.length;
    const start = (page - 1) * pageSize;
    return ok({ items: items.slice(start, start + pageSize), total, page, pageSize });
  }

  const newsMatch = path.match(/^\/api\/news\/(\d+)$/);
  if (method === 'GET' && newsMatch) {
    const item = MOCK_NEWS.find((n) => n.id === Number(newsMatch[1]));
    if (!item) return fail(404, 'NOT_FOUND', 'Actualité introuvable.');
    return ok(item);
  }

  if (method === 'GET' && path === '/api/sectors') {
    return ok(MOCK_SECTORS.map(({ yearSeries, flagshipProjects, fiscalAdvantages, keyFigures, ...rest }) => rest));
  }

  const sectorMatch = path.match(/^\/api\/sectors\/([^/]+)$/);
  if (method === 'GET' && sectorMatch) {
    const item = MOCK_SECTORS.find((s) => s.slug === decodeURIComponent(sectorMatch[1]));
    if (!item) return fail(404, 'NOT_FOUND', 'Secteur introuvable.');
    return ok(item);
  }

  if (method === 'GET' && path === '/api/events') {
    const type = params.get('type') ?? '';
    const from = params.get('from') ?? '';
    let items = [...MOCK_EVENTS];
    if (type) items = items.filter((e) => e.type === type);
    if (from) items = items.filter((e) => e.date >= from);
    items.sort((a, b) => a.date.localeCompare(b.date));
    return ok(items);
  }

  const eventMatch = path.match(/^\/api\/events\/(\d+)$/);
  if (method === 'GET' && eventMatch) {
    const item = MOCK_EVENTS.find((e) => e.id === Number(eventMatch[1]));
    if (!item) return fail(404, 'NOT_FOUND', 'Événement introuvable.');
    return ok(item);
  }

  const eventReg = path.match(/^\/api\/events\/(\d+)\/register$/);
  if (method === 'POST' && eventReg) {
    if (!isAuthed(req)) {
      return fail(401, 'UNAUTHENTICATED', 'Connectez-vous pour vous inscrire à cet événement.');
    }
    const item = MOCK_EVENTS.find((e) => e.id === Number(eventReg[1]));
    if (!item) return fail(404, 'NOT_FOUND', 'Événement introuvable.');
    return ok({ success: true, message: `Inscription confirmée pour « ${item.title} ».` });
  }

  if (method === 'GET' && path === '/api/investir') {
    return ok(MOCK_INVEST_GUIDE);
  }

  if (method === 'POST' && path === '/api/chatbot/message') {
    const body = req.body as { message?: string; lang?: string };
    const q = (body.message || '').toLowerCase();
    let reply = 'Bonjour ! Je suis l’assistant virtuel de Tunisia Invest. Je peux vous renseigner sur le cadre fiscal, les 6 secteurs stratégiques, ou vous orienter vers un expert certifié.';
    let suggestions = ['💡 Fiscalité', '👔 Experts certifiés', '🏢 Créer société', '🚀 Secteurs porteurs'];
    let link = '/investir-en-tunisie';

    if (q.includes('fiscal') || q.includes('impôt') || q.includes('tax')) {
      reply = 'La Tunisie propose des exonérations fiscales jusqu’à 100% sur 10 ans dans les zones de développement régional (Groupe 2) et le libre rapatriement des bénéfices garanti par la BCT.';
      suggestions = ['Zones Franches', 'Exonérations 10 ans', 'Contacter un expert'];
    } else if (q.includes('expert') || q.includes('rdv') || q.includes('conseil')) {
      reply = 'Vous pouvez consulter des experts certifiés (juristes, fiscalistes, conseillers d’affaires) directement sur Tunisia Invest pour prendre rendez-vous.';
      suggestions = ['Prendre RDV', 'Tarifs & Services', 'Droit des affaires'];
      link = '/auth';
    } else if (q.includes('créat') || q.includes('société') || q.includes('entreprise')) {
      reply = 'La création d’entreprise en Tunisie se fait en 24h-48h via le guichet unique de l’APII. Un investisseur étranger peut détenir 100% du capital.';
      suggestions = ['Guide Étape par Étape', 'Matricule Fiscal', 'Compte Bancaire'];
    } else if (q.includes('secteur') || q.includes('techno') || q.includes('énerg') || q.includes('agri')) {
      reply = 'Les 6 secteurs clés sont les Technologies & IA, les Énergies renouvelables (Solaire), l’Agriculture bio, le Tourisme durable, le Textile technique et la Logistique.';
      suggestions = ['Technologies', 'Énergies Renouvelables', 'Agriculture', 'Logistique'];
      link = '/secteurs';
    }

    return ok({ reply, suggestions, link, timestamp: new Date().toISOString() });
  }

  return fail(404, 'NOT_FOUND', `Endpoint mock inconnu : ${method} ${path}`);
};
