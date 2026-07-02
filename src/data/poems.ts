export type CategoryId = 'love' | 'sad' | 'attitude' | 'islamic' | 'motivational' | 'life' | 'friendship';

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  color: string;
  count: number;
}

export const categories: Category[] = [
  { id: 'love', label: 'Love Poetry', emoji: '❤️', color: '#DB2777', count: 1250 },
  { id: 'sad', label: 'Sad Poetry', emoji: '😢', color: '#2563EB', count: 1850 },
  { id: 'attitude', label: 'Attitude Poetry', emoji: '😎', color: '#D97706', count: 950 },
  { id: 'islamic', label: 'Islamic Poetry', emoji: '🌙', color: '#0F766E', count: 1200 },
  { id: 'motivational', label: 'Motivational Poetry', emoji: '🚀', color: '#7C3AED', count: 1500 },
];

export interface Poem {
  id: string;
  text: string;
  category: CategoryId;
  categoryLabel: string;
  author?: string;
  featured?: boolean;
}

export const poems: Poem[] = [
  {
    id: 'p1',
    text: 'تم یاد آئے اور ہم رو دیئے\nکچھ اس ادا سے کہ جیسے پہلی بار دیکھے رہے ہوں',
    category: 'sad',
    categoryLabel: 'Sad Poetry',
    author: 'Unknown',
    featured: true,
  },
  {
    id: 'p2',
    text: 'دل سے دل تک بات جائے تو اچھا\nورنہ لفظوں کو بھی راستہ دے دو',
    category: 'love',
    categoryLabel: 'Love Poetry',
  },
  {
    id: 'p3',
    text: 'حوصلے اگر زندہ ہو تو\nتقدیر خود جھک جاتی ہے',
    category: 'motivational',
    categoryLabel: 'Motivational',
  },
  {
    id: 'p4',
    text: 'اے اللہ! مجھے اتنی توفیق دے\nکہ میں تیری رضا کا طالب بن جاؤں',
    category: 'islamic',
    categoryLabel: 'Islamic',
  },
  {
    id: 'p5',
    text: 'میں نے چاہا تھا کہ ہر زخم چھپا لوں دل میں\nمگر آنکھوں نے میری بات نہ مانی',
    category: 'sad',
    categoryLabel: 'Sad Poetry',
  },
  {
    id: 'p6',
    text: 'وقت رہتے سنبھل جا مسافر\nیہ سفر پھر دوبارہ نہیں ہوگا',
    category: 'motivational',
    categoryLabel: 'Motivational',
  },
];

export function poemsByCategory(id: CategoryId) {
  return poems.filter((p) => p.category === id);
}
