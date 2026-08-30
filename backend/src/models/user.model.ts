export type ApiRole = 'INVESTOR' | 'EXPERT' | 'LOCAL_PARTNER' | 'INTERNATIONAL_COMPANY' | 'ADMIN';

export type AccountStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  name: string;
  role: ApiRole;
  status: AccountStatus;
  country?: string;
  region?: string;
  speciality?: string;
  companyName?: string;
  businessSector?: string;
  interestedSectors?: string[];
  title?: string;
  specialization?: string;
  yearsExperience?: number;
  bio?: string;
  languages?: string;
  website?: string;
  linkedin?: string;
  phone?: string;
  consultationPrice?: number;
  subscriptionPrice?: number;
  rating?: number;
  verified?: boolean;
  expertiseTags?: string[];
  createdAt: string;
}

export interface AuthUserDTO {
  id: string;
  email: string;
  name: string;
  role: ApiRole;
  status: AccountStatus;
}
