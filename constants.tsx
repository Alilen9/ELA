// src/constants.ts
import { Product, Collection } from './types';

export const COLLECTIONS: Collection[] = [
  {
    id: 'techwear',
    title: 'PREMIUM CATEGORIES',
    subtitle: 'Urban style meets functionality',
    image: '/images/t-shirt.jpg',
    category: 'TECH WEAR'
  },
  {
    id: 'faith-flex',
    title: 'TOP RATED CATEGORIES',
    subtitle: 'Style with meaning',
    image: '/images/pre.jpg',
    category: 'FAITH & FLEX'
  },
  {
    id: 'anime-drip',
    title: 'EXCLUSIVE CATEGORIES',
    subtitle: 'Vibrant anime-inspired apparel',
    image: '/images/exclu.jpg',
    category: 'ANIME & DRIP'
  }
];

export const PRODUCTS: Product[] = [
  // TECH WEAR
  {
    id: '1',
    name: 'Cyber Hoodie',
    category: 'TECH WEAR',
    price: 79,
    description: 'A sleek hoodie designed for ultimate comfort and urban style.',
     image: '/images/CYBER HOODIES.jpg',
    isNew: true
  },
  {
    id: '2',
    name: 'Futuristic Joggers',
    category: 'TECH WEAR',
    price: 65,
    description: 'High-tech TSHIRTS with reflective details and stretch fit.',
    image:  '/images/CYBER HOODIES.jpg'
  },
  // FAITH & FLEX
  {
    id: '3',
    name: 'Faith Tee',
    category: 'FAITH & FLEX',
    price: 39,
    description: 'Soft cotton tee with faith-inspired graphics.',
    image: '/images/FITH AND FLEX T.jpg',
    isBestseller: true
  },
  {
    id: '4',
    name: 'Motivation Hoodie',
    category: 'FAITH & FLEX',
    price: 59,
    description: 'Comfortable hoodie with uplifting designs.',
    image: '/images/CHRIST.jpg'
  },
  // ANIME & DRIP
  {
    id: '5',
    name: 'Anime Oversized Tee',
    category: 'ANIME & DRIP',
    price: 45,
    description: 'Soft oversized tee featuring anime art.',
    image: '/images/ANIME HOODS.jpg',
    isNew: true
  },
  {
    id: '6',
    name: 'Manga Hoodie',
    category: 'ANIME & DRIP',
    price: 70,
    description: 'Premium hoodie with manga-style illustrations.',
    image: '/images/ANIME.jpg'
  },
  // MUSIC & LYRICS
  {
    id: '7',
    name: 'Lyrics Sweatshirt',
    category: 'MUSIC & LYRICS',
    price: 60,
    description: 'Cozy sweatshirt featuring iconic song lyrics.',
    image: '/images/LYRICS.jpg',
    isBestseller: true
  },
  {
    id: '8',
    name: 'Band Tee',
    category: 'MUSIC & LYRICS',
    price: 40,
    description: 'Classic band tee perfect for concerts or everyday wear.',
    image: '/images/LYRICS2.jpg'
  },
  // STREETWEAR & SLANG
  {
    id: '9',
    name: 'Street Slang Hoodie',
    category: 'STREETWEAR & SLANG',
    price: 65,
    description: 'Bold t-shirt inspired by urban street slang and culture.',
    image: '/images/STREET SLAG.webp'
  },
  {
    id: '10',
    name: 'Graffiti Tee',
    category: 'STREETWEAR & SLANG',
    price: 42,
    description: 'Hood featuring vibrant graffiti designs.',
    image: '/images/streetslang hood.webp',
    isNew: true
  }
];
