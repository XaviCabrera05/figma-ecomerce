import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-black to-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="z-10">
            <span className="inline-block bg-[#E10600] px-4 py-2 rounded-full text-sm font-medium mb-4">
              Nueva Colección 2026
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Encuentra <span className="text-[#E10600]">todo</span> en un solo lugar
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Motos, repuestos, accesorios y mucho más. Tu distribuidora de confianza.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#E10600] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#c00500] transition flex items-center gap-2">
                Comprar ahora
                <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white text-black px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition">
                Ver catálogo
              </button>
            </div>
            <div className="mt-8 flex gap-8">
              <div>
                <div className="text-3xl font-bold text-[#E10600]">500+</div>
                <div className="text-sm text-gray-400">Productos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E10600]">50+</div>
                <div className="text-sm text-gray-400">Marcas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#E10600]">10k+</div>
                <div className="text-sm text-gray-400">Clientes</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-[#E10600] opacity-20 blur-3xl rounded-full"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1632927062611-68037fee9f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="Moto deportiva roja"
              className="relative z-10 w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
