import { Home, Grid, ShoppingCart, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface MobileNavigationProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

export function MobileNavigation({ activeView, onNavigate }: MobileNavigationProps) {
  const { cartCount, isAuthenticated } = useApp();

  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'catalog', label: 'Catálogo', icon: Grid },
    { id: 'cart', label: 'Carrito', icon: ShoppingCart, badge: cartCount },
    { id: 'profile', label: 'Perfil', icon: User }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-40">
      <div className="grid grid-cols-4">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 py-3 transition ${
                isActive ? 'text-[#E10600]' : 'text-gray-600'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition`} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#E10600] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs ${isActive ? 'font-medium' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
