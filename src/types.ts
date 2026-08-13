export interface Wish {
  id: string;
  senderName: string;
  relationship: 'Friend' | 'Family' | 'Colleague' | 'Well-wisher';
  message: string;
  emoji: string;
  cardColor: string;
  createdAt: string;
  likes: number;
}

export interface MemoryPhoto {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  caption: string;
  category: 'Milestones' | 'Fun Times' | 'Travel' | 'Celebrations';
}

export interface GiftBox {
  id: string;
  title: string;
  description: string;
  iconName: string;
  isOpened: boolean;
  color: string;
  surpriseValue: string;
}

export interface ZodiacInfo {
  sign: string;
  element: string;
  symbol: string;
  ruler: string;
  traits: string[];
  luckyNumber: number;
  birthdayFact: string;
}

export type WishTone = 'Warm & Heartfelt' | 'Fun & Hilarious' | 'Punjabi & Desi Swag' | 'Motivational & Heroic' | 'Poetic Rhyme';
