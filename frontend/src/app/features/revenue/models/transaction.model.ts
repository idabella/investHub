export type TransactionStatus = 'paid' | 'pending' | 'refunded';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: TransactionStatus;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export const TRANSACTION_STATUS_LABELS: Record<TransactionStatus, string> = {
  paid: 'Payé',
  pending: 'En attente',
  refunded: 'Remboursé',
};
