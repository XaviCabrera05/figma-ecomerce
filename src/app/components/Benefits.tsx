import { Truck, Shield, CreditCard, Headphones } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Truck,
      title: 'Envío Gratis',
      description: 'En compras mayores a $500'
    },
    {
      icon: Shield,
      title: 'Garantía Extendida',
      description: 'Hasta 2 años en productos seleccionados'
    },
    {
      icon: CreditCard,
      title: 'Pago Seguro',
      description: 'Múltiples métodos de pago'
    },
    {
      icon: Headphones,
      title: 'Soporte 24/7',
      description: 'Atención personalizada siempre'
    }
  ];

  return (
    <section className="py-8 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="flex items-center gap-4">
                <div className="bg-[#E10600] w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">{benefit.title}</h4>
                  <p className="text-sm text-gray-400">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
