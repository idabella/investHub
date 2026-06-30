export type SlotState = 'available' | 'booked' | 'blocked' | 'free';

export interface RecurringRule {
  id: string;
  day: string;
  from: string;
  to: string;
}

export const SLOT_STATE_LABELS: Record<SlotState, string> = {
  available: 'Disponible',
  booked: 'Réservé',
  blocked: 'Bloqué',
  free: 'Libre',
};

export const WEEK_DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const;
export const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const;
