import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { X, Minus, Plus, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';

interface CartProps {
  onClose: () => void;
  onCheckout: () => void;
}

export function Cart({ onClose, onCheckout }: CartProps) {
  const { cart, removeFromCart, updateCartQuantity, cartTotal, cartCount } = useApp();

  const shipping = cartTotal >= 500 ? 0 : 10;
  const total = cartTotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
          >
            <X className="w-6 h-6" />
          </button>

          <EmptyState
            icon={<ShoppingBag className="w-16 h-16" />}
            title="Tu carrito está vacío"
            description="Agrega productos para comenzar tu compra"
            actionLabel="Explorar productos"
            onAction={onClose}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative">
        <div className="sticky top-0 bg-white border-b px-8 py-6 rounded-t-2xl z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-black transition"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-2xl font-bold">Carrito de Compras</h2>
              <p className="text-sm text-gray-600">{cartCount} {cartCount === 1 ? 'producto' : 'productos'}</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition">
                  <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        {item.category && (
                          <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                        )}
                        {item.selectedVariants && Object.entries(item.selectedVariants).length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-1">
                            {Object.entries(item.selectedVariants).map(([key, value]) => (
                              <span key={key} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                {key}: {value}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 border rounded hover:bg-gray-100 transition"
                        >
                          <Minus className="w-4 h-4 mx-auto" />
                        </button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 border rounded hover:bg-gray-100 transition"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus className="w-4 h-4 mx-auto" />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg text-[#E10600]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        {item.oldPrice && (
                          <div className="text-sm text-gray-400 line-through">
                            ${(item.oldPrice * item.quantity).toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-gray-50 p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-4">Resumen de Compra</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Envío</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-green-600">¡Gratis!</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {cartTotal < 500 && (
                    <div className="text-sm text-gray-600 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      Agrega ${(500 - cartTotal).toFixed(2)} más para envío gratis
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-[#E10600]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full mb-3" onClick={onCheckout}>
                  Proceder al pago
                </Button>

                <button
                  onClick={onClose}
                  className="w-full text-center text-sm text-gray-600 hover:text-black transition"
                >
                  Continuar comprando
                </button>

                <div className="mt-6 pt-6 border-t text-xs text-gray-500 space-y-2">
                  <p>✓ Pago 100% seguro</p>
                  <p>✓ Devolución hasta 30 días</p>
                  <p>✓ Garantía incluida</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
