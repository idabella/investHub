export interface Meeting {
  id: string;
  country: string;
  countryCode: string;
  date: string;
  isoDate: string;
  time: string;
  durationMin: number;
  subject: string;
  withinNext24h?: boolean;
}
