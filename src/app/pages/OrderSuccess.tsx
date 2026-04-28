import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface OrderSuccessProps {
  orderId: string;
  onClose: () => void;
  onViewOrders: () => void;
}

export function OrderSuccess({ orderId, onClose, onViewOrders }: OrderSuccessProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>

        <h2 className="text-3xl font-bold mb-2">¡Compra Exitosa!</h2>
        <p className="text-gray-600 mb-6">
          Tu pedido ha sido procesado correctamente
        </p>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Package className="w-5 h-5 text-[#E10600]" />
            <span className="text-sm text-gray-600">Número de pedido</span>
          </div>
          <div className="text-2xl font-bold text-[#E10600]">{orderId}</div>
        </div>

        <div className="space-y-3 mb-6 text-sm text-gray-600 text-left">
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span>Recibirás un email de confirmación en los próximos minutos</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span>Podrás hacer seguimiento de tu pedido en la sección "Mis Pedidos"</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <span>El tiempo estimado de entrega es de 3-5 días hábiles</span>
          </div>
        </div>

        <div className="space-y-3">
          <Button onClick={onViewOrders} className="w-full">
            Ver mis pedidos
            <ArrowRight className="w-5 h-5" />
          </Button>
          <button
            onClick={onClose}
            className="w-full text-gray-600 hover:text-black transition py-2"
          >
            Seguir comprando
          </button>
        </div>
      </div>
    </div>
  );
}
