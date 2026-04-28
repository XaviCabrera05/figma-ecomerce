import { ProductCard } from './ui/ProductCard';
import { accessories, homeProducts, motorcycles, Product } from '../data/products';
import { useApp } from '../context/AppContext';

interface PopularProductsProps {
  onProductClick: (product: Product) => void;
}

export function PopularProducts({ onProductClick }: PopularProductsProps) {
  const { addToCart } = useApp();

  const products = [
    ...accessories.slice(0, 2),
    ...homeProducts.slice(0, 2),
    ...motorcycles.slice(5, 6),
    ...accessories.slice(2, 3)
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-bold mb-2">Productos Populares</h3>
            <p className="text-gray-600">Lo más vendido en todas las categorías</p>
          </div>
          <button className="text-[#E10600] font-medium hover:underline">
            Ver todos →
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onClick={() => onProductClick(product)}
              onAddToCart={() => addToCart(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
