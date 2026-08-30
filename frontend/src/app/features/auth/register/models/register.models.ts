export type Role = 'investor' | 'expert' | 'local-partner' | 'international-company';

export interface RoleCard {
  id: Role;
  icon: string;
  title: string;
  description: string;
}

export interface Country {
  code: string;
  name: string;
}

export interface Sector {
  id: string;
  label: string;
}

export interface RegisterRequest {
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  // Investor
  country?: string;
  interestedSectors?: string[];
  // Expert
  speciality?: string;
  region?: string;
  // Local Partner
  companyName?: string;
  businessSector?: string;
}

export interface RegisterResponse {
  success: boolean;
  userId?: string;
  message?: string;
  status?: 'ACTIVE' | 'PENDING';
}

export interface PasswordStrength {
  score: number; // 0-5
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}
