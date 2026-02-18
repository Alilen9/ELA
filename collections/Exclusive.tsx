import { PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

const Exclusive = () => {
  const products = PRODUCTS.filter(p => p.collection === 'EXCLUSIVE');

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
        Exclusive Collection
      </h1>
      <div className="h-1 w-16 bg-gold mb-12" />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Exclusive;
