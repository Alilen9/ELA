
import React, { useState } from 'react';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { StylistModal } from './components/StylistModal';
import { AmbassadorModal } from './components/AmbassadorModal';
import { PRODUCTS, COLLECTIONS } from './constants';
import { Product, CartItem } from './types';
import {
  ArrowRight,
  Star,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  ShoppingBag,
  Users,
  Sparkles
} from 'lucide-react';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [isAmbassadorOpen, setIsAmbassadorOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isThemePanelOpen, setIsThemePanelOpen] = useState(false);
  const [activeProductType, setActiveProductType] = useState('All');

  // ALL 19 SHOP THEMES
  const boutiqueThemes = [
    'All',
    'Masculine',
    'Girly',
    'Princess',
    'Kingkong',
    'Tech Wear',
    'Faith & Flex',
    'Anime & Drip',
    'Sitcoms & TV Shows',
    'Movies & Blockbusters',
    'Music & Lyrics',
    'Sports & Fitness',
    'Streetwear & Slang',
    'Quotes & Deep Cuts',
    'Gaming & Esports',
    'Cartoons & Nostalgia',
    'Pop Culture & Trends',
    'Travel & Wanderlust',
    'Family & Kids'
  ];

  // PRODUCT TYPES
  const productTypes = [
    'All',
    'HOODIES',
    'T-SHIRTS',
    'JOGGERS',
    'SWEATSHIRTS'
  ];

  // ADD TO CART
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  // REMOVE FROM CART
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // UPDATE CART QUANTITY
  const updateQuantity = (id: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  // COLLECTION CLICK
  const handleCollectionClick = (category: string) => {
    setActiveCategory(category);
    document.getElementById('shop')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  // FILTER PRODUCTS
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesTheme =
      activeCategory === 'All' ||
      product.category === activeCategory.toUpperCase();

    const matchesType =
      activeProductType === 'All' ||
      product.productType === activeProductType;

    return matchesTheme && matchesType;
  });

  return (
    <div className="min-h-screen">

      <main>

        {/* HERO SECTION */}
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

            <button
              onClick={() =>
                document.getElementById('shop')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }
              className="bg-white text-black px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all shadow-xl"
            >
              Shop New Collection
            </button>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="py-12 bg-blush/50 border-y border-pink-100">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">
                  Ethical Sourcing
                </h4>
                <p className="text-xs text-gray-500">
                  Materials you can feel good about.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">
                  Personal Styling
                </h4>
                <p className="text-xs text-gray-500">
                  One-on-one virtual consultations.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">
                  Deluxe Packaging
                </h4>
                <p className="text-xs text-gray-500">
                  Every piece arrives ready to gift.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* CURATED COLLECTIONS */}
        <section className="bg-what py-20 md:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 md:px-8">

            {/* HEADING */}
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.3em] text-[#B89562] font-semibold mb-4">
                Discover ELA
              </p>

              <h2 className="font-serif text-4xl md:text-5xl text-[#211E19] mb-5">
                Curated Collections
              </h2>

              <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base leading-7">
                Discover the essence of ELA through our specially selected collections.
              </p>

              <div className="w-14 h-[2px] bg-[#C5A46D] mx-auto mt-7" />
            </div>

            {/* COLLECTION CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {COLLECTIONS.map((collection, index) => (
                <button
                  key={collection.id}
                  type="button"
                  onClick={() => handleCollectionClick(collection.category)}
                  className="group relative h-[420px] md:h-[480px] w-full overflow-hidden rounded-lg bg-[#F5F1EA] text-left"
                >

                  {/* IMAGE */}
                  <img
                    src={collection.image}
                    alt={collection.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  {/* NUMBER */}
                  <span className="absolute top-5 right-5 text-white/90 text-xs tracking-[0.2em]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8 text-white">

                    <div className="w-10 h-[2px] bg-[#C5A46D] mb-5 transition-all duration-500 group-hover:w-16" />

                    <h3 className="font-serif text-3xl md:text-4xl mb-3">
                      {collection.title}
                    </h3>

                    <div className="flex items-center justify-between border-t border-white/30 pt-5">

                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                        Explore collection
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 transition-all duration-300 group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] group-hover:text-black">
                        <ArrowRight className="h-4 w-4" />
                      </span>

                    </div>
                  </div>

                </button>
              ))}

            </div>
          </div>
        </section>

        {/* ELA SHOP SECTION */}
        <section id="shop" className="bg-[#FAF8F5] py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-5 md:px-8">

            {/* SHOP HEADING */}
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.35em] uppercase text-[#B89562] mb-4">
                The ELA Edit
              </p>

              <h2 className="font-serif text-4xl md:text-6xl text-[#201D19]">
                Find Your Style
              </h2>

              <p className="text-gray-500 mt-4 text-sm">
                Discover pieces that express your personality.
              </p>

              <div className="w-16 h-[2px] bg-[#B89562] mx-auto mt-6" />
            </div>

            {/* FEATURED THEMES */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#29251F]">
                  Featured Themes
                </h3>

                <span className="text-[10px] text-[#B89562] uppercase tracking-widest">
                  Explore Collections
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">

                {[
                  {
                    name: 'TECH WEAR',
                    subtitle: 'Modern. Bold. Unconventional.',
                    image: '/images/CYBER HOODIES.jpg'
                  },
                  {
                    name: 'FAITH & FLEX',
                    subtitle: 'Style with meaning.',
                    image: '/images/FITH AND FLEX T.jpg'
                  },
                  {
                    name: 'ANIME & DRIP',
                    subtitle: 'Express your culture.',
                    image: '/images/ANIME HOODS.jpg'
                  },
                  {
                    name: 'MUSIC & LYRICS',
                    subtitle: 'Wear your rhythm.',
                    image: '/images/LYRICS.jpg'
                  },
                  {
                    name: 'STREETWEAR & SLANG',
                    subtitle: 'Make your statement.',
                    image: '/images/STREET SLAG.webp'
                  }
                ].map((theme) => (
                  <button
                    key={theme.name}
                    type="button"
                    onClick={() => {
                      setActiveCategory(theme.name);
                      document.getElementById('shop')?.scrollIntoView({
                        behavior: 'smooth'
                      });
                    }}
                    className={`group relative h-52 md:h-64 overflow-hidden rounded-sm text-left ${
                      activeCategory === theme.name
                        ? 'ring-2 ring-[#B89562]'
                        : ''
                    }`}
                  >
                    <img
                      src={theme.image}
                      alt={theme.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                    <div className="absolute bottom-4 left-3 right-3 text-white">
                      <h4 className="text-xs md:text-sm font-bold tracking-wide">
                        {theme.name}
                      </h4>

                      <p className="text-[10px] mt-1 text-gray-200">
                        {theme.subtitle}
                      </p>
                    </div>
                  </button>
                ))}

              </div>
            </div>

            {/* EXPANDABLE THEME PANEL */}
            <div className="border-y border-[#DED5C8] py-5 mb-6">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-1">
                    Browse our collections
                  </p>

                  <h3 className="font-serif text-xl text-[#201D19]">
                    Explore All Themes
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsThemePanelOpen(!isThemePanelOpen)}
                  aria-expanded={isThemePanelOpen}
                  className="flex items-center justify-between gap-5 border border-[#B89562] px-5 py-3 text-xs uppercase tracking-widest text-[#29251F] hover:bg-[#B89562] hover:text-white transition-colors"
                >
                  {isThemePanelOpen ? 'Close Themes' : 'Explore All 19 Themes'}

                  <span className="text-lg">
                    {isThemePanelOpen ? '−' : '+'}
                  </span>
                </button>

              </div>

              {isThemePanelOpen && (
                <div className="mt-6 pt-6 border-t border-[#E8E0D6]">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">

                    {boutiqueThemes.map((theme) => {
                      const categoryValue =
                        theme === 'All' ? 'All' : theme.toUpperCase();

                      return (
                        <button
                          key={theme}
                          type="button"
                          onClick={() => {
                            setActiveCategory(categoryValue);
                            setIsThemePanelOpen(false);
                          }}
                          className={`text-left px-4 py-3 text-xs tracking-wide transition-colors ${
                            activeCategory === categoryValue
                              ? 'bg-[#201D19] text-white'
                              : 'bg-white text-gray-600 hover:bg-[#EDE4D8] hover:text-black'
                          }`}
                        >
                          {theme === 'All' ? 'All Themes' : theme}
                        </button>
                      );
                    })}

                  </div>
                </div>
              )}

            </div>

            {/* PRODUCT TYPE AND RESULTS */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

              <div className="flex items-center gap-3">
                <label
                  htmlFor="ela-product-type"
                  className="text-[10px] uppercase tracking-widest text-gray-500"
                >
                  Product Type
                </label>

                <select
                  id="ela-product-type"
                  value={activeProductType}
                  onChange={(e) => setActiveProductType(e.target.value)}
                  className="bg-white border border-[#DED5C8] px-4 py-3 text-xs uppercase tracking-wider outline-none focus:border-[#B89562]"
                >
                  {productTypes.map((type) => (
                    <option key={type} value={type}>
                      {type === 'All' ? 'All Types' : type}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-[10px] uppercase tracking-widest text-gray-400">
                Showing {filteredProducts.length} pieces
              </p>

            </div>

            {/* CLEAR FILTERS */}
            {(activeCategory !== 'All' || activeProductType !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setActiveProductType('All');
                  setIsThemePanelOpen(false);
                }}
                className="text-xs text-[#A17B38] underline underline-offset-4 mb-6"
              >
                Clear all filters
              </button>
            )}

            {/* PRODUCT GRID */}
            {filteredProducts.length > 0 ? (

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 md:gap-x-7 gap-y-12">

                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}

              </div>

            ) : (

              <div className="py-20 text-center">
                <h3 className="font-serif text-2xl text-[#201D19] mb-3">
                  New styles coming soon
                </h3>

                <p className="text-sm text-gray-500 mb-6">
                  We are preparing more pieces for this collection.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveProductType('All');
                  }}
                  className="text-xs uppercase tracking-widest border-b border-[#B89562] pb-2"
                >
                  Explore all pieces
                </button>
              </div>

            )}

          </div>
        </section>

      </main>

      {/* STYLIST AND AMBASSADOR SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-2">

        {/* STYLIST CTA */}
        <div className="bg-black text-white py-24 px-8 md:px-16 relative overflow-hidden flex items-center">

          <div className="absolute right-0 top-0 w-full h-full opacity-10">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000"
              alt="Stylist background"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="relative z-10 max-w-md">
            <div className="flex items-center space-x-2 text-gold mb-4">
              <Sparkles className="w-5 h-5" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase">
                AI Innovation
              </span>
            </div>

            <h2 className="text-4xl font-bold mb-6 italic font-serif">
              Personal Styling
            </h2>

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

        {/* AMBASSADOR CTA */}
        <div className="bg-blush py-24 px-8 md:px-16 relative overflow-hidden flex items-center">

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
              <span className="text-xs font-bold tracking-[0.2em] uppercase">
                Community
              </span>
            </div>

            <h2 className="text-4xl font-bold mb-6 italic font-serif text-black">
              Become an Ambassador
            </h2>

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

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 pt-20 pb-12">

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">

          <div className="space-y-6">
            <a href="#" className="text-2xl font-bold tracking-tighter">
              ELA <span className="text-gold"></span>
            </a>

            <p className="text-sm text-gray-500 leading-relaxed">
              We create modern designs designed to empower the wearer and express their unique style.
            </p>

            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-black cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">
              Shop
            </h4>

            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-black transition-colors cursor-pointer">New Arrivals</li>
              <li className="hover:text-black transition-colors cursor-pointer">Bestsellers</li>
              <li className="hover:text-black transition-colors cursor-pointer">Gift Guides</li>
              <li className="hover:text-black transition-colors cursor-pointer">Final Sale</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">
              Community
            </h4>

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
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">
              Join the Community
            </h4>

            <p className="text-sm text-gray-500 mb-6">
              Sign up for 15% off your first order.
            </p>

            <div className="flex border-b border-gray-300 pb-2">
              <input
                type="email"
                placeholder="email@example.com"
                className="bg-transparent border-none text-sm w-full focus:outline-none"
              />

              <button className="text-xs font-bold uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 pt-12 border-t border-gray-200 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">
            © 2026 ELA. All Rights Reserved. Designed for the modern muse.
          </p>
        </div>

      </footer>

      {/* MODALS */}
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
