

export interface UserProfile {
  name: string;
  whatsapp: string;
  notificationsEnabled: boolean;
  notificationZone: string;
  isPremium: boolean;
  level: string; // User's self-assessed level
  reputation: number; // 0-5 score based on ratings
  matchesPlayed: number; // Counter
}

export interface Match {
  id: number;
  club: string;
  zone: string;
  locationDetail?: string;
  date: string;
  time: string;
  duration: number; // Duration in minutes
  level: string;
  price: number;
  matchType: 'competitive' | 'friendly';
  hasBeer: boolean;
  hasBalls: boolean; // New: If balls are provided
  acceptsCash: boolean;
  creator: string;
  whatsapp: string;
  isPremium: boolean;
  status: 'Open' | 'Closed' | 'Finished';
  createdAt: string;
  players: string[];
  isRated?: boolean; // Track if current user rated this match
}

export type ViewState = 'feed' | 'active' | 'profile';