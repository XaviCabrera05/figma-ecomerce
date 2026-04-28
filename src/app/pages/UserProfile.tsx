import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
  ArrowLeft,
  X,
  ChevronRight,
  Truck,
  CheckCircle
} from 'lucide-react';

interface UserProfileProps {
  onClose: () => void;
}

export function UserProfile({ onClose }: UserProfileProps) {
  const { user, logout, orders, favorites } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'favorites' | 'addresses' | 'settings'>('orders');

  if (!user) {
    return null;
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  const statusLabels = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full my-8">
        <div className="sticky top-0 bg-white border-b px-8 py-6 rounded-t-2xl z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onClose} className="text-gray-500 hover:text-black transition">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#E10600]">
                  {user.avatar ? (
                    <ImageWithFallback src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                      {user.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={logout}>
              <LogOut className="w-5 h-5" />
              Cerrar sesión
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 p-8">
          <div className="lg:col-span-1 space-y-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'orders' ? 'bg-[#E10600] text-white' : 'hover:bg-gray-100'
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Mis Pedidos</span>
              {orders.length > 0 && (
                <span className="ml-auto bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                  {orders.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'favorites' ? 'bg-[#E10600] text-white' : 'hover:bg-gray-100'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span>Favoritos</span>
              {favorites.length > 0 && (
                <span className="ml-auto bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'addresses' ? 'bg-[#E10600] text-white' : 'hover:bg-gray-100'
              }`}
            >
              <MapPin className="w-5 h-5" />
              <span>Direcciones</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === 'settings' ? 'bg-[#E10600] text-white' : 'hover:bg-gray-100'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Configuración</span>
            </button>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Mis Pedidos</h3>
                {orders.length === 0 ? (
                  <EmptyState
                    icon={<Package className="w-16 h-16" />}
                    title="No tienes pedidos aún"
                    description="Cuando realices una compra, aparecerá aquí"
                  />
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="border rounded-lg p-6 hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="font-bold text-lg">Pedido {order.id}</div>
                            <div className="text-sm text-gray-600">
                              {new Date(order.date).toLocaleDateString('es-ES', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </div>
                          </div>
                          <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                            {statusLabels[order.status]}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          {order.items.slice(0, 2).map(item => (
                            <div key={item.id} className="flex items-center gap-4">
                              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-gray-600">Cantidad: {item.quantity}</div>
                              </div>
                              <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                          ))}
                          {order.items.length > 2 && (
                            <div className="text-sm text-gray-600">
                              + {order.items.length - 2} productos más
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="text-lg font-bold">Total: ${order.total.toFixed(2)}</div>
                          <Button variant="outline" size="sm">
                            Ver detalles
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>

                        {order.status === 'shipped' && (
                          <div className="mt-4 p-3 bg-purple-50 rounded-lg flex items-center gap-2">
                            <Truck className="w-5 h-5 text-purple-600" />
                            <span className="text-sm text-purple-800">
                              Tu pedido está en camino. Llegará en 2-3 días hábiles.
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'favorites' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Productos Favoritos</h3>
                {favorites.length === 0 ? (
                  <EmptyState
                    icon={<Heart className="w-16 h-16" />}
                    title="No tienes favoritos aún"
                    description="Guarda tus productos favoritos para encontrarlos fácilmente"
                  />
                ) : (
                  <div className="text-gray-600">
                    Tienes {favorites.length} {favorites.length === 1 ? 'producto favorito' : 'productos favoritos'}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Mis Direcciones</h3>
                <EmptyState
                  icon={<MapPin className="w-16 h-16" />}
                  title="No tienes direcciones guardadas"
                  description="Agrega una dirección para agilizar tus compras"
                  actionLabel="Agregar dirección"
                  onAction={() => {}}
                />
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Configuración de Cuenta</h3>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Información Personal</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Actualiza tu nombre, email y teléfono
                    </p>
                    <Button variant="outline" size="sm">Editar</Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Contraseña</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Cambia tu contraseña regularmente para mantener tu cuenta segura
                    </p>
                    <Button variant="outline" size="sm">Cambiar contraseña</Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Notificaciones</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Configura cómo quieres recibir actualizaciones
                    </p>
                    <Button variant="outline" size="sm">Configurar</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
