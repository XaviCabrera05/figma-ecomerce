import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#E10600] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">EP</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Electromotos</h3>
                <span className="text-xs text-gray-400">PJ</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Tu distribuidora de confianza para motos, repuestos, accesorios y mucho más.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#E10600] transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#E10600] transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#E10600] transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#E10600] transition">Motos</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Repuestos</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Accesorios</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Juguetes</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Hogar</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Electrodomésticos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Atención al Cliente</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#E10600] transition">Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Política de Envíos</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Política de Devoluciones</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Garantías</a></li>
              <li><a href="#" className="hover:text-[#E10600] transition">Términos y Condiciones</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#E10600] flex-shrink-0 mt-0.5" />
                <span>Av. Principal 123, Quito, Ecuador</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#E10600] flex-shrink-0" />
                <span>+593 99 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#E10600] flex-shrink-0" />
                <span>ventas@electromotospj.com</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-gray-900 rounded-lg">
              <p className="text-xs text-gray-400 mb-2">Horario de atención:</p>
              <p className="text-sm">Lun - Sáb: 9:00 AM - 7:00 PM</p>
              <p className="text-sm">Dom: 10:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Electromotos PJ. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#E10600] transition">Política de Privacidad</a>
            <span>|</span>
            <a href="#" className="hover:text-[#E10600] transition">Términos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
