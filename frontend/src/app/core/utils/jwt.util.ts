import { JwtPayload } from '../models/auth.model';

export function encodeMockJwt(payload: JwtPayload): string {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const body = btoa(JSON.stringify(payload));
  return `${header}.${body}.mock`;
}

export function decodeMockJwt(token: string | null): JwtPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    return JSON.parse(atob(parts[1])) as JwtPayload;
  } catch {
    return null;
  }
}
