import { Search, ShoppingCart, User, Menu, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onLoginClick: () => void;
  onCartClick: () => void;
  onProfileClick: () => void;
  onCatalogClick: (category?: string) => void;
}

export function Header({ onLoginClick, onCartClick, onProfileClick, onCatalogClick }: HeaderProps) {
  const { isAuthenticated, user, cartCount } = useApp();
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'motos', label: 'Motos' },
    { id: 'repuestos', label: 'Repuestos' },
    { id: 'accesorios', label: 'Accesorios' },
    { id: 'juguetes', label: 'Juguetes' },
    { id: 'hogar', label: 'Hogar' },
    { id: 'electrodomesticos', label: 'Electrodomésticos' },
    { id: 'otros', label: 'Otros' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onCatalogClick();
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-black text-white py-2 px-4 text-sm text-center">
        Envío gratis en compras mayores a $500 | WhatsApp: +593 99 123 4567
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-[#E10600] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">EP</span>
            </div>
            <div>
              <h1 className="font-bold text-xl text-black">Electromotos</h1>
              <span className="text-xs text-gray-600">PJ</span>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative">
            <input
              type="text"
              placeholder="Buscar motos, repuestos, accesorios..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E10600]"
            />
            <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-[#E10600] text-white rounded-r-lg hover:bg-[#c00500] transition">
              <Search className="w-5 h-5" />
            </button>
          </form>

          <div className="flex items-center gap-4">
            <button
              onClick={isAuthenticated ? onProfileClick : onLoginClick}
              className="flex items-center gap-2 hover:text-[#E10600] transition"
            >
              <User className="w-6 h-6" />
              <span className="hidden md:block text-sm">
                {isAuthenticated ? user?.name.split(' ')[0] : 'Cuenta'}
              </span>
            </button>
            <button
              onClick={onCartClick}
              className="flex items-center gap-2 hover:text-[#E10600] transition relative"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="hidden md:block text-sm">Carrito</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#E10600] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 border-t pt-3">
          <button
            className="flex items-center gap-2 bg-[#E10600] text-white px-4 py-2 rounded-lg hover:bg-[#c00500] transition"
            onMouseEnter={() => setShowCategories(true)}
            onMouseLeave={() => setShowCategories(false)}
          >
            <Menu className="w-5 h-5" />
            <span>Categorías</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {showCategories && (
            <div
              className="absolute left-0 top-full mt-0 w-64 bg-white shadow-xl border rounded-lg overflow-hidden"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setShowCategories(false);
                    onCatalogClick(category.id);
                  }}
                  className="block w-full text-left px-4 py-3 hover:bg-gray-100 hover:text-[#E10600] transition border-b last:border-b-0"
                >
                  {category.label}
                </button>
              ))}
            </div>
          )}

          <nav className="hidden lg:flex items-center gap-6 text-sm">
            <button onClick={() => onCatalogClick()} className="hover:text-[#E10600] transition font-medium">Ofertas</button>
            <button onClick={() => onCatalogClick()} className="hover:text-[#E10600] transition">Nuevos Ingresos</button>
            <button onClick={() => onCatalogClick()} className="hover:text-[#E10600] transition">Lo Más Vendido</button>
            <button className="hover:text-[#E10600] transition">Contacto</button>
          </nav>
        </div>
      </div>
    </header>
  );
}
