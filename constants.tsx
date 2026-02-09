
import { CarModel } from './types';

// Helper to generate a mock sequence of car images for 360 demo
const generate360Sequence = (baseUrl: string) => [
  baseUrl,
  baseUrl, 
  baseUrl,
  baseUrl
];

export const CAR_MODELS: CarModel[] = [
  {
    id: 'glanza',
    name: 'Glanza',
    price: '₹ 6.86 Lakh*',
    image: 'https://images.unsplash.com/photo-1621236304191-030f80782353?auto=format&fit=crop&q=80&w=800',
    category: 'Hatchback',
    description: 'Hatchin\' the cool vibes.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1621236304191-030f80782353?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'rumion',
    name: 'Rumion',
    price: '₹ 10.44 Lakh*',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
    category: 'MPV',
    description: 'Style and space for the whole family.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'hyryder',
    name: 'Urban Cruiser Hyryder',
    price: '₹ 11.14 Lakh*',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0167c958?auto=format&fit=crop&q=80&w=800',
    category: 'SUV',
    description: 'The Hybrid life starts here.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1616422285623-13ff0167c958?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'hycross',
    name: 'Innova Hycross',
    price: '₹ 19.77 Lakh*',
    image: 'https://images.unsplash.com/photo-1606148301538-4682a201202a?auto=format&fit=crop&q=80&w=800',
    category: 'Premium MPV',
    description: 'Luxury beyond dimensions.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1606148301538-4682a201202a?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'fortuner',
    name: 'Fortuner',
    price: '₹ 33.43 Lakh*',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800',
    category: 'Legendary SUV',
    description: 'Rule every terrain with authority.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'hilux',
    name: 'Hilux',
    price: '₹ 30.40 Lakh*',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    category: 'Lifestyle Pickup',
    description: 'The world\'s most indestructible pickup.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200')
  },
  {
    id: 'camry',
    name: 'Camry Hybrid',
    price: '₹ 46.17 Lakh*',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
    category: 'Luxury Sedan',
    description: 'Master of silence and efficiency.',
    threeSixtyImages: generate360Sequence('https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200')
  }
];

export const LINEUP_BANNER_URL = "https://images.unsplash.com/photo-1616422285623-13ff0167c958?auto=format&fit=crop&q=80&w=2000";
