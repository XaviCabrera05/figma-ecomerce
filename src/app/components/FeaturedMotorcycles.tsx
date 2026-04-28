import { ProductCard } from './ui/ProductCard';
import { motorcycles, Product } from '../data/products';
import { useApp } from '../context/AppContext';

interface FeaturedMotorcyclesProps {
  onProductClick: (product: Product) => void;
}

export function FeaturedMotorcycles({ onProductClick }: FeaturedMotorcyclesProps) {
  const { addToCart } = useApp();
  const featured = motorcycles.slice(0, 4);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-bold mb-2">Motos Destacadas</h3>
            <p className="text-gray-600">Las mejores opciones para ti</p>
          </div>
          <button className="text-[#E10600] font-medium hover:underline">
            Ver todas →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((moto) => (
            <ProductCard
              key={moto.id}
              {...moto}
              onClick={() => onProductClick(moto)}
              onAddToCart={() => addToCart(moto)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
