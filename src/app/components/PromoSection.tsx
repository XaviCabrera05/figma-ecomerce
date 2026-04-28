import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tag } from 'lucide-react';

export function PromoSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <Tag className="w-8 h-8 text-[#E10600]" />
          <h3 className="text-3xl font-bold">Ofertas Especiales</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative bg-gradient-to-r from-[#E10600] to-[#c00500] rounded-2xl overflow-hidden p-8 text-white">
            <div className="relative z-10">
              <span className="bg-white text-[#E10600] px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block">
                Hasta 30% OFF
              </span>
              <h4 className="text-3xl font-bold mb-2">Cascos y Accesorios</h4>
              <p className="mb-4 text-gray-100">Protección de primera calidad para tu seguridad</p>
              <button className="bg-white text-[#E10600] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
                Ver ofertas
              </button>
            </div>
            <div className="absolute right-0 bottom-0 opacity-20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759776421981-c4ad3c596a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Casco"
                className="w-64 h-64 object-cover"
              />
            </div>
          </div>

          <div className="relative bg-gradient-to-r from-black to-gray-800 rounded-2xl overflow-hidden p-8 text-white">
            <div className="relative z-10">
              <span className="bg-[#E10600] text-white px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block">
                Nuevos Modelos
              </span>
              <h4 className="text-3xl font-bold mb-2">Motos 2026</h4>
              <p className="mb-4 text-gray-300">Descubre las últimas novedades del mercado</p>
              <button className="bg-[#E10600] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#c00500] transition">
                Explorar
              </button>
            </div>
            <div className="absolute right-0 bottom-0 opacity-20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1658064274604-12b15b3ba8fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Moto"
                className="w-64 h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
