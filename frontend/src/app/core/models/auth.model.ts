export type ApiRole = 'INVESTOR' | 'EXPERT' | 'LOCAL_PARTNER' | 'INTERNATIONAL_COMPANY';

export type AccountStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: ApiRole;
  status: AccountStatus;
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  role: ApiRole;
  exp: number;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface AuthApiError {
  code: 'INVALID_CREDENTIALS' | 'ACCOUNT_PENDING' | 'ACCOUNT_SUSPENDED' | 'EMAIL_EXISTS' | 'TOKEN_EXPIRED' | 'TOKEN_INVALID';
  message: string;
}
