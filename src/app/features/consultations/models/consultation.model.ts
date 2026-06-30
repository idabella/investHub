export type ConsultationStatus = 'pending' | 'answered' | 'scheduled' | 'completed';

export type ConsultationPriority = 'high' | 'medium' | 'low';

export interface ConsultationHistoryEvent {
  id: string;
  role: 'client' | 'expert' | 'system';
  message: string;
  at: string;
  status?: ConsultationStatus;
  priority?: ConsultationPriority;
}

export interface Consultation {
  id: string;
  country: string;
  countryCode: string;
  subject: string;
  question: string;
  receivedAt: string;
  hoursAgo: number;
  status: ConsultationStatus;
  priority: ConsultationPriority;
  rating?: number;
  attachments?: string[];
  history?: ConsultationHistoryEvent[];
}

export const CONSULTATION_STATUS_LABELS: Record<ConsultationStatus, string> = {
  pending: 'En attente',
  answered: 'Répondu',
  scheduled: 'Planifié',
  completed: 'Terminé',
};

export const CONSULTATION_PRIORITY_LABELS: Record<ConsultationPriority, string> = {
  high: 'Élevée',
  medium: 'Moyenne',
  low: 'Faible',
};
