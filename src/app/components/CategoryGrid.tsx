import { Bike, Wrench, Shield, Gamepad2, Home, Refrigerator, Package } from 'lucide-react';

export function CategoryGrid() {
  const categories = [
    {
      name: 'Motos',
      icon: Bike,
      color: 'bg-[#E10600]',
      count: '120+ modelos'
    },
    {
      name: 'Repuestos',
      icon: Wrench,
      color: 'bg-black',
      count: '300+ productos'
    },
    {
      name: 'Accesorios',
      icon: Shield,
      color: 'bg-gray-800',
      count: '150+ items'
    },
    {
      name: 'Juguetes',
      icon: Gamepad2,
      color: 'bg-[#E10600]',
      count: '80+ opciones'
    },
    {
      name: 'Hogar',
      icon: Home,
      color: 'bg-black',
      count: '200+ artículos'
    },
    {
      name: 'Electrodomésticos',
      icon: Refrigerator,
      color: 'bg-gray-800',
      count: '90+ equipos'
    },
    {
      name: 'Otros',
      icon: Package,
      color: 'bg-[#E10600]',
      count: '100+ productos'
    }
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold mb-2">Explora por Categorías</h3>
          <p className="text-gray-600">Todo lo que necesitas en un solo lugar</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                className="bg-white p-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1 group"
              >
                <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-medium mb-1">{category.name}</h4>
                <p className="text-xs text-gray-500">{category.count}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
