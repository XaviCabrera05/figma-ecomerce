import { useState, useMemo } from 'react';
import { allProducts, Product } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { LoadingSpinner, ProductCardSkeleton } from '../components/ui/LoadingSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { useApp } from '../context/AppContext';
import { X, SlidersHorizontal, Search, Package } from 'lucide-react';

interface CatalogProps {
  onClose: () => void;
  onProductClick: (product: Product) => void;
  initialCategory?: string;
}

export function Catalog({ onClose, onProductClick, initialCategory }: CatalogProps) {
  const { addToCart } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'motos', label: 'Motos' },
    { id: 'accesorios', label: 'Accesorios' },
    { id: 'repuestos', label: 'Repuestos' },
    { id: 'electrodomesticos', label: 'Electrodomésticos' },
    { id: 'hogar', label: 'Hogar' },
    { id: 'juguetes', label: 'Juguetes' }
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }

    return filtered;
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col overflow-hidden">
      <div className="sticky top-0 bg-white border-b px-4 md:px-8 py-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Catálogo de Productos</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos, marcas, categorías..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E10600]"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-[#E10600] transition"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filtros
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E10600]"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Valorados</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="sticky top-4 space-y-6">
                <div>
                  <h3 className="font-bold mb-4 flex items-center justify-between">
                    Categorías
                    {showFilters && (
                      <button
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden text-sm text-[#E10600]"
                      >
                        Cerrar
                      </button>
                    )}
                  </h3>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setShowFilters(false);
                        }}
                        className={`w-full text-left px-4 py-2 rounded-lg transition ${
                          selectedCategory === cat.id
                            ? 'bg-[#E10600] text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold mb-4">Rango de Precio</h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full accent-[#E10600]"
                    />
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold mb-4">Disponibilidad</h3>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 accent-[#E10600]" />
                    <span className="text-sm">Solo productos en stock</span>
                  </label>
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange([0, 10000]);
                    setSearchQuery('');
                  }}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-[#E10600] transition text-sm"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-gray-600">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
                </p>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <EmptyState
                  icon={<Package className="w-16 h-16" />}
                  title="No se encontraron productos"
                  description="Intenta ajustar los filtros o buscar otra cosa"
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onClick={() => onProductClick(product)}
                      onAddToCart={() => addToCart(product)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
