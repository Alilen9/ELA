
import { Collection, Product } from "./types";

export const COLLECTIONS: Collection[] = [
  {
    id: 'premium',
    title: 'PREMIUM COLLECTION',
    subtitle: 'Luxury designs and high-end quality',
    image: '/images/pre.jpg',
    category: 'PREMIUM'
  },
  {
    id: 'top-rated',
    title: 'TOP RATED',
    subtitle: 'Customer favorites and trending picks',
    image: '/images/top.jpg',
    category: 'TOP_RATED'
  },
  {
    id: 'exclusive',
    title: 'EXCLUSIVE',
    subtitle: 'Limited edition premium releases',
    image: '/images/exclu.jpg',
    category: 'EXCLUSIVE'
  }
];

export const PRODUCTS: Product[] = [
  // TECH WEAR
  {
    id: '1',
    name: 'Cyber Hoodie',
    category: 'TECH WEAR',
    collection: 'PREMIUM',
    productType: 'HOODIES',
    price: 79,
    description: 'A sleek hoodie designed for ultimate comfort and urban style.',
    image: '/images/CYBER HOODIES.jpg',
    isNew: true
  },
  {
    id: '2',
    name: 'Futuristic Joggers',
    category: 'TECH WEAR',
    collection: 'TOP_RATED',
    productType: 'JOGGERS',
    price: 65,
    description: 'High-tech joggers with reflective details and stretch fit.',
    image: '/images/CYBER HOODIES.jpg'
  },

  // FAITH & FLEX
  {
    id: '3',
    name: 'Faith Tee',
    category: 'FAITH & FLEX',
    collection: 'TOP_RATED',
    productType: 'T-SHIRTS',
    price: 39,
    description: 'Soft cotton tee with faith-inspired graphics.',
    image: '/images/FITH AND FLEX T.jpg',
    isBestseller: true
  },
  {
    id: '4',
    name: 'Motivation Hoodie',
    category: 'FAITH & FLEX',
    collection: 'EXCLUSIVE',
    productType: 'HOODIES',
    price: 59,
    description: 'Comfortable hoodie with uplifting designs.',
    image: '/images/CHRIST.jpg'
  },

  // ANIME & DRIP
  {
    id: '5',
    name: 'Anime Oversized Tee',
    category: 'ANIME & DRIP',
    collection: 'EXCLUSIVE',
    productType: 'T-SHIRTS',
    price: 45,
    description: 'Soft oversized tee featuring anime art.',
    image: '/images/ANIME HOODS.jpg',
    isNew: true
  },
  {
    id: '6',
    name: 'Manga Hoodie',
    category: 'ANIME & DRIP',
    collection: 'PREMIUM',
    productType: 'HOODIES',
    price: 70,
    description: 'Premium hoodie with manga-style illustrations.',
    image: '/images/ANIME.jpg'
  },

  // MUSIC & LYRICS
  {
    id: '7',
    name: 'Lyrics Sweatshirt',
    category: 'MUSIC & LYRICS',
    collection: 'TOP_RATED',
    productType: 'SWEATSHIRTS',
    price: 60,
    description: 'Cozy sweatshirt featuring iconic song lyrics.',
    image: '/images/LYRICS.jpg',
    isBestseller: true
  },
  {
    id: '8',
    name: 'Band Tee',
    category: 'MUSIC & LYRICS',
    collection: 'PREMIUM',
    productType: 'T-SHIRTS',
    price: 40,
    description: 'Classic band tee perfect for concerts or everyday wear.',
    image: '/images/LYRICS2.jpg'
  },

  // STREETWEAR & SLANG
  {
    id: '9',
    name: 'Street Slang Hoodie',
    category: 'STREETWEAR & SLANG',
    collection: 'PREMIUM',
    productType: 'HOODIES',
    price: 65,
    description: 'Bold hoodie inspired by urban street slang and culture.',
    image: '/images/STREET SLAG.webp'
  },
  {
    id: '10',
    name: 'Graffiti Tee',
    category: 'STREETWEAR & SLANG',
    collection: 'EXCLUSIVE',
    productType: 'T-SHIRTS',
    price: 42,
    description: 'T-shirt featuring vibrant graffiti designs.',
    image: '/images/streetslang hood.webp',
    isNew: true
  }
];
