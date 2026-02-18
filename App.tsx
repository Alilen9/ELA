import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { StylistModal } from './components/StylistModal';
import { AmbassadorModal } from './components/AmbassadorModal';
import { PRODUCTS, COLLECTIONS } from './constants';
import { Product, CartItem } from './types';
import { ArrowRight, Star, Instagram, Facebook, Twitter, Mail, ShoppingBag, Users, Sparkles } from 'lucide-react';


function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [isAmbassadorOpen, setIsAmbassadorOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  

  const categories = ['All', 'TECH WEAR', 'FAITH & FLEX', 'ANIME & DRIP', 'MUSIC & LYRICS','STREETWEAR & SLANG'];

  const boutiqueThemes = [
    'All','Masculine','Girly','Princess','Kingkong','Tech Wear',
    'Faith & Flex','Anime & Drip','Sitcoms & TV Shows',
    'Movies & Blockbusters','Music & Lyrics','Sports & Fitness',
    'Streetwear & Slang','Quotes & Deep Cuts','Gaming & Esports',
    'Cartoons & Nostalgia','Pop Culture & Trends','Travel & Wanderlust',
    'Family & Kids'
  ];

  const productTypes = [
    'All','Topwear','Bottomwear','Winterwear','Dresses','Tops',
    'Bottoms','Hoodies','T-Shirts','Accessories','Tank Tops',
    'Mugs','Posters','Activewear','Caps','Matching Sets'
  ];

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

const handleCollectionClick = (category: string) => {
    setActiveCategory(category);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
};

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartOpen={() => setIsCartOpen(true)}
        onStylistOpen={() => setIsStylistOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <section className="relative h-[85vh] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/images/hero-img1.jpg"
              className="w-full h-full object-cover"
              alt="Hero background"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 max-w-2xl leading-tight">
              Shine brighter with pieces as unique as you.
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-xl font-light tracking-wide opacity-90">
              Discover effortless luxury for every moment. Curated by experts, chosen by you.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-black px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all shadow-xl"
              >
                Shop New Collection
              </button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 bg-blush/50 border-y border-pink-100">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Ethical Sourcing</h4>
                <p className="text-xs text-gray-500">Materials you can feel good about.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Personal Styling</h4>
                <p className="text-xs text-gray-500">One-on-one virtual consultations.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Deluxe Packaging</h4>
                <p className="text-xs text-gray-500">Every piece arrives ready to gift.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Collections Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 tracking-tight">Curated Collections</h2>
              <p className="text-gray-500 max-w-xl mx-auto font-serif italic">
                Discover the essence of ELA through our specially selected thematic series.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {COLLECTIONS.map((collection) => (
                <div 
                  key={collection.id}
                  onClick={() => handleCollectionClick(collection.category)}
                  className="group relative h-[500px] overflow-hidden cursor-pointer rounded-sm"
                >
                  <img 
                    src={collection.image} 
                    alt={collection.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="text-3xl font-bold mb-2 tracking-tight">{collection.title}</h3>
                    <p className="text-sm text-gray-300 font-serif italic mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {collection.subtitle}
                    </p>
                    <div className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] border-b border-white pb-1 group-hover:text-gold group-hover:border-gold transition-colors">
                      Explore Collection
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop Section */}
<section id="shop" className="py-24 max-w-7xl mx-auto px-4">
  <h2 className="text-4xl font-bold uppercase tracking-tight mb-4">
    Shop the collection
  </h2>
  <div className="h-1 w-16 bg-gold mb-12" />

  {/* FILTER BY THEME */}
  <div className="mb-12">
    <p className="text-xs tracking-widest text-gray-400 mb-4 uppercase">
      Filter by Theme
    </p>

    <div className="flex flex-wrap gap-3">
      {[
        'All','Masculine','Girly','Princess','Kingkong','Tech Wear',
        'Faith & Flex','Anime & Drip','Sitcoms & TV Shows',
        'Movies & Blockbusters','Music & Lyrics','Sports & Fitness',
        'Streetwear & Slang','Quotes & Deep Cuts','Gaming & Esports',
        'Cartoons & Nostalgia','Pop Culture & Trends','Travel & Wanderlust',
        'Family & Kids'
      ].map((item) => (
        <button
          key={item}
          onClick={() => setActiveCategory(item)}
          className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest border transition-all
          ${activeCategory === item 
            ? 'bg-black text-white border-black'
            : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'}
          `}
        >
          {item}
        </button>
      ))}
    </div>
  </div>

  {/* FILTER BY PRODUCT TYPE */}
  <div className="mb-16">
    <p className="text-xs tracking-widest text-gray-400 mb-4 uppercase">
      Filter by Product Type
    </p>

    <div className="flex flex-wrap gap-3">
      {[
        'All','Topwear','Bottomwear','Winterwear','Dresses','Tops',
        'Bottoms','Hoodies','T-Shirts','Accessories','Tank Tops',
        'Mugs','Posters','Activewear','Caps','Matching Sets'
      ].map((item) => (
        <button
          key={item}
          className="px-5 py-2 text-xs font-semibold uppercase tracking-widest border border-gray-200 text-gray-500 hover:border-black hover:text-black transition"
        >
          {item}
        </button>
      ))}
    </div>
  </div>

  {/* PRODUCT GRID */}
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
    {filteredProducts.map(product => (
      <ProductCard 
        key={product.id} 
        product={product} 
        onAddToCart={addToCart} 
      />
    ))}
  </div>
</section>


      </main> {/* <-- Closing main here */}

      {/* Stylist & Ambassador Dual Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2">
          {/* Stylist CTA */}
          <div className="bg-black text-white py-24 px-8 md:px-16 relative overflow-hidden flex items-center">
            <div className="absolute right-0 top-0 w-full h-full opacity-10">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000" alt="Stylist background" className="object-cover w-full h-full" />
            </div>
            <div className="relative z-10 max-w-md">
              <div className="flex items-center space-x-2 text-gold mb-4">
                <Sparkles className="w-5 h-5" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase">AI Innovation</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 italic font-serif">Personal Styling</h2>
              <p className="text-lg mb-10 text-gray-400 leading-relaxed font-light">
                Not sure what goes with that vintage jumpsuit? Our AI stylist is here to help you curate the perfect look in seconds.
              </p>
              <button 
                onClick={() => setIsStylistOpen(true)}
                className="bg-white text-black px-10 py-4 text-xs font-bold tracking-[0.3em] uppercase hover:bg-gold hover:text-white transition-all flex items-center group"
              >
                Start Styling
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>


      {/* Ambassador CTA Section */}
      <section className="bg-blush py-24 px-8 md:px-16 relative overflow-hidden flex items-center">
        <div className="absolute left-0 top-0 w-full h-full opacity-5">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
            alt="Ambassador background" 
            className="object-cover w-full h-full" 
          />
        </div>
        <div className="relative z-10 max-w-md">
          <div className="flex items-center space-x-2 text-pink-500 mb-4">
            <Users className="w-5 h-5" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Community</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 italic font-serif text-black">Become an Ambassador</h2>
          <p className="text-lg mb-10 text-gray-700 leading-relaxed font-light">
            Love ELA? Join our ambassador program to earn exclusive rewards, early access, and connect with other fashion enthusiasts.
          </p>
          <button 
            onClick={() => setIsAmbassadorOpen(true)}
            className="bg-black text-white px-10 py-4 text-xs font-bold tracking-[0.3em] uppercase hover:bg-gold transition-all flex items-center group shadow-xl"
          >
            Apply to Join
            <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>
        </section>

      {/* Footer */}
      <footer className="bg-gray-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <a href="#" className="text-2xl font-bold tracking-tighter">ELA <span className="text-gold"></span> </a>
            <p className="text-sm text-gray-500 leading-relaxed">
              We create modern designs a designed to empower the wearer and express their unique style.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-black transition-colors cursor-pointer">New Arrivals</li>
              <li className="hover:text-black transition-colors cursor-pointer">Bestsellers</li>
              <li className="hover:text-black transition-colors cursor-pointer">Gift Guides</li>
              <li className="hover:text-black transition-colors cursor-pointer">Final Sale</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Community</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li 
                onClick={() => setIsAmbassadorOpen(true)}
                className="hover:text-black transition-colors cursor-pointer font-bold text-gold"
              >
                Become an Ambassador
              </li>
              <li className="hover:text-black transition-colors cursor-pointer">Style Stories</li>
              <li className="hover:text-black transition-colors cursor-pointer">Sustainability</li>
              <li className="hover:text-black transition-colors cursor-pointer">Our Mission</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Join the Community</h4>
            <p className="text-sm text-gray-500 mb-6">Sign up for 15% off your first order.</p>
            <div className="flex border-b border-gray-300 pb-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-transparent border-none text-sm w-full focus:outline-none"
              />
              <button className="text-xs font-bold uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 pt-12 border-t border-gray-200 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">
            © 2026 ELA. All Rights Reserved. Designed for the modern muse.
          </p>
        </div>
      </footer>


      {/* Modals */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      <StylistModal 
        isOpen={isStylistOpen} 
        onClose={() => setIsStylistOpen(false)}
        onAddToCart={addToCart}
      />

      <AmbassadorModal 
        isOpen={isAmbassadorOpen}
        onClose={() => setIsAmbassadorOpen(false)}
      />
    </div>
  );
}

export default App;
