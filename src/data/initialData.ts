import { Wish, MemoryPhoto, GiftBox, ZodiacInfo } from '../types';

export const INITIAL_WISHES: Wish[] = [
  {
    id: '1',
    senderName: 'Simran & Family',
    relationship: 'Family',
    message: 'Happy Birthday Khushpreetveer! May Waheguru bless you with infinite happiness, success, good health and prosperity in everything you do! Keep shining bright! ✨🎂🎉',
    emoji: '🥳',
    cardColor: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
    createdAt: '2026-09-17 00:01',
    likes: 12,
  },
  {
    id: '2',
    senderName: 'Amanpreet Singh',
    relationship: 'Friend',
    message: 'Happy Birthday Khushpreet bro! 🍻 May this year bring you closer to all your big goals and dreams. Time for a grand party!',
    emoji: '🎈',
    cardColor: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30',
    createdAt: '2026-09-17 00:05',
    likes: 9,
  },
  {
    id: '3',
    senderName: 'Harpreet Kaur',
    relationship: 'Family',
    message: 'Wishing you the happiest of birthdays, Khushpreet! Always keep that big smile on your face and keep spreading positivity everywhere you go! 🌟😊',
    emoji: '🎁',
    cardColor: 'from-pink-500/20 to-rose-500/20 border-pink-500/30',
    createdAt: '2026-09-17 00:15',
    likes: 15,
  },
  {
    id: '4',
    senderName: 'Gurdev & Team',
    relationship: 'Colleague',
    message: 'Happy Birthday Khushpreet! Thanks for always being an incredibly smart, helpful, and solid team member. Have a fantastic day!',
    emoji: '🚀',
    cardColor: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
    createdAt: '2026-09-17 00:30',
    likes: 7,
  },
  {
    id: '5',
    senderName: 'Rohan Sharma',
    relationship: 'Friend',
    message: 'Veerji, Happy Birthday! Wishing you endless success, great food, and unlimited memories this year! Let’s celebrate big! 🥂🔥',
    emoji: '👑',
    cardColor: 'from-purple-500/20 to-violet-500/20 border-purple-500/30',
    createdAt: '2026-09-17 01:00',
    likes: 11,
  }
];

export const INITIAL_MEMORIES: MemoryPhoto[] = [
  {
    id: 'm1',
    title: 'The Great Golden Celebration',
    date: 'September 17, 2025',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
    caption: 'Surrounded by close ones, lights, laughter, and good energy on Khushpreet’s birthday!',
    category: 'Celebrations',
  },
  {
    id: 'm2',
    title: 'Road Trip & Mountain Adventures',
    date: 'June 2025',
    imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop',
    caption: 'Exploring new heights and enjoying nature’s scenic beauty.',
    category: 'Travel',
  },
  {
    id: 'm3',
    title: 'Achieving Major Milestones',
    date: 'March 2025',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    caption: 'Celebrating solid hard work, team victories, and new accomplishments.',
    category: 'Milestones',
  },
  {
    id: 'm4',
    title: 'Laughter & Fun Nights',
    date: 'January 2025',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop',
    caption: 'Unforgettable evenings filled with music, stories, and genuine joy.',
    category: 'Fun Times',
  }
];

export const INITIAL_GIFTS: GiftBox[] = [
  {
    id: 'g1',
    title: 'VIP Friendship Voucher',
    description: 'Entitles Khushpreet to 1x treating by friends, no questions asked!',
    iconName: 'Ticket',
    isOpened: false,
    color: 'from-amber-500 to-yellow-600',
    surpriseValue: '🎫 Valid for 1 Mega Feast & Hangout Session!',
  },
  {
    id: 'g2',
    title: 'Golden Milestone Badge',
    description: 'Awarded for extraordinary kindness, leadership, and positive vibes.',
    iconName: 'Award',
    isOpened: false,
    color: 'from-indigo-500 to-purple-600',
    surpriseValue: '🏆 Official Title: "The Ultimate Legend of 2026"',
  },
  {
    id: 'g3',
    title: 'Infinite Happiness Pass',
    description: 'Guarantees a year filled with good luck, health, and peace of mind.',
    iconName: 'Sparkles',
    isOpened: false,
    color: 'from-emerald-500 to-teal-600',
    surpriseValue: '✨ Unlimited Joy, Waheguru Blessings & Good Fortunes!',
  },
  {
    id: 'g4',
    title: 'Mystery Party Box',
    description: 'Pop open for an instant burst of party tunes, fireworks, and confetti!',
    iconName: 'Gift',
    isOpened: false,
    color: 'from-rose-500 to-pink-600',
    surpriseValue: '🎉 Ultra Confetti Cannon + Royal Trumpet Fanfare Activated!',
  }
];

export const KHUSHPREET_ZODIAC: ZodiacInfo = {
  sign: 'Virgo',
  element: 'Earth 🌍',
  symbol: 'The Maiden / Star Constellation ♍',
  ruler: 'Mercury ☿',
  traits: ['Sharp Mind & Detail-Oriented', 'Generous & Kind-Hearted', 'Reliable & Loyal Friend', 'Practical & Hardworking'],
  luckyNumber: 5,
  birthdayFact: 'People born on September 17 possess high intuition, analytical sharp thinking, magnetic charisma, and a natural ability to inspire everyone around them!'
};
