// src/types.ts


// Define the allowed product categories
export type ProductCategory =
  | 'TECH WEAR'
  | 'FAITH & FLEX'
  | 'ANIME & DRIP'
  | 'MUSIC & LYRICS'
  | 'STREETWEAR & SLANG';

  export type ProductCollection =
  | 'PREMIUM'
  | 'TOP_RATED'
  | 'EXCLUSIVE';

  export type productType=
   |'HOODIES'
    |'JOGGERS'
    |'T-SHIRTS'
    |'SWEATSHIRTS';
    


// Product interface
export interface Product {
  collection: string;
  id: string;
  name: string;
  category: ProductCategory; // Updated to match your site
  price: number;
  description: string;
  image: string;
  isNew?: boolean;
  productType: productType;
  isBestseller?: boolean;
  
  
}

// CartItem extends Product with quantity
export interface CartItem extends Product {
  quantity: number;
}
export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  category: string; // must match your category names
}


// Stylist recommendation type
export interface StylistRecommendation {
  reasoning: string;
  recommendedProductIds: string[];
}