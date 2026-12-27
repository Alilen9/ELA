
import React from 'react';
import { Product } from '../types';
import { Heart, Plus, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart
}) => {
  return (
    <div className="group relative flex flex-col">

      {/* Product image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#FAF8F5]">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Product labels */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">

          {product.isNew && (
            <span className="bg-white/95 text-black text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-2 shadow-sm">
              New Arrival
            </span>
          )}

          {product.isBestseller && (
            <span className="bg-black text-white text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-2">
              Bestseller
            </span>
          )}

        </div>

        {/* Favourite icon */}
        <button
          type="button"
          aria-label="Add to favourites"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-700 hover:text-[#C8A24C] hover:scale-110 transition-all duration-300"
        >
          <Heart className="w-5 h-5" />
        </button>

        {/* Add to cart */}
        <div className="absolute bottom-4 left-4 right-4 opacity-100 translate-y-0 md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="w-full bg-white text-black py-3.5 px-4 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-300 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>

        </div>
      </div>

      {/* Product information */}
      <div className="pt-5 pb-3 text-center">

        <p className="text-[9px] uppercase tracking-[0.25em] text-[#B89545] font-semibold mb-2">
          {product.category}
        </p>

        <h3 className="text-sm md:text-base font-medium text-gray-900 tracking-wide group-hover:text-[#B89545] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-center gap-2 mt-3">

          <span className="text-sm font-semibold text-gray-900">
            KSh {product.price}
          </span>

          <ArrowUpRight className="w-3.5 h-3.5 text-[#B89545] opacity-0 group-hover:opacity-100 transition-opacity" />

        </div>

      </div>

    </div>
  );
};
