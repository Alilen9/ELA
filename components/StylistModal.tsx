
import React, { useState } from 'react';
import { X, Sparkles, Send, Loader2, ArrowRight } from 'lucide-react';
import { getStylistRecommendation } from '../services/gemini';
import { Product } from '../types';
import { PRODUCTS } from '../constants';

interface StylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

export const StylistModal: React.FC<StylistModalProps> = ({ isOpen, onClose, onAddToCart }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{ reasoning: string; items: Product[] } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    const result = await getStylistRecommendation(input);
    
    const recommendedItems = PRODUCTS.filter(p => result.recommendedProductIds.includes(p.id));
    setRecommendation({ reasoning: result.reasoning, items: recommendedItems });
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-gradient-to-r from-pink-50 to-white p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-pink-100 rounded-lg">
                <Sparkles className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">AI Personal Stylist</h2>
                <p className="text-gray-500 text-sm">Tell me about your event or what you're wearing.</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="relative mb-8">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., I'm going to a summer wedding and wearing a floor-length emerald green silk dress..."
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200 min-h-[100px] resize-none"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute bottom-3 right-3 p-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>

          {recommendation && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white/50 border border-pink-100 rounded-xl p-4">
                <h4 className="text-xs font-bold text-pink-500 uppercase tracking-widest mb-2">Styling Insight</h4>
                <p className="text-sm text-gray-700 leading-relaxed italic">"{recommendation.reasoning}"</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {recommendation.items.map(product => (
                  <div key={product.id} className="bg-white rounded-xl border border-gray-100 p-3 flex flex-col group">
                    <img src={product.image} className="aspect-square object-cover rounded-lg mb-3" alt={product.name} />
                    <h5 className="text-xs font-bold text-gray-900 uppercase truncate">{product.name}</h5>
                    <p className="text-xs text-gray-500 mb-3">${product.price}</p>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="mt-auto w-full py-2 bg-gray-50 text-black text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-black hover:text-white transition-all flex items-center justify-center space-x-1"
                    >
                      <span>Add to Bag</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
