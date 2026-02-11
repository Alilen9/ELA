
import React from 'react';
import { Product } from '../types';
import { Heart, Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {product.isNew && (
            <span className="bg-white text-xs font-bold tracking-widest px-2 py-1 uppercase shadow-sm">New</span>
          )}
          {product.isBestseller && (
            <span className="bg-black text-white text-xs font-bold tracking-widest px-2 py-1 uppercase shadow-sm">Bestseller</span>
          )}
        </div>
        <button className="absolute top-3 right-3 text-white/50 hover:text-pink-500 transition-colors">
          <Heart className="w-6 h-6 fill-current" />
        </button>
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-white text-black px-6 py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-black hover:text-white transition-all flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center text-center">
        <h3 className="text-sm font-medium text-gray-900 group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="mt-1 text-sm text-gray-500 font-serif italic">{product.category}</p>
        <p className="mt-2 text-sm font-semibold tracking-wide">${product.price}</p>
      </div>
    </div>
  );
};
