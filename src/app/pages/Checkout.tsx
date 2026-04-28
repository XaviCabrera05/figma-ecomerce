import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CheckCircle, CreditCard, MapPin, User, Phone, Mail, ArrowLeft } from 'lucide-react';

interface CheckoutProps {
  onClose: () => void;
  onSuccess: () => void;
}

type Step = 'personal' | 'address' | 'payment' | 'confirm';

export function Checkout({ onClose, onSuccess }: CheckoutProps) {
  const { cart, cartTotal, clearCart, addOrder, user } = useApp();
  const [currentStep, setCurrentStep] = useState<Step>('personal');
  const [isProcessing, setIsProcessing] = useState(false);

  const [personalData, setPersonalData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const [addressData, setAddressData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: ''
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'credit'
  });

  const shipping = cartTotal >= 500 ? 0 : 10;
  const total = cartTotal + shipping;

  const steps: { id: Step; label: string; icon: any }[] = [
    { id: 'personal', label: 'Datos Personales', icon: User },
    { id: 'address', label: 'Dirección', icon: MapPin },
    { id: 'payment', label: 'Pago', icon: CreditCard },
    { id: 'confirm', label: 'Confirmar', icon: CheckCircle }
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id);
    } else {
      onClose();
    }
  };

  const handleConfirmOrder = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'processing' as const,
      items: cart,
      total: total,
      shippingAddress: {
        id: '1',
        name: personalData.name,
        street: addressData.street,
        city: addressData.city,
        state: addressData.state,
        zipCode: addressData.zipCode,
        phone: personalData.phone,
        isDefault: true
      }
    };

    addOrder(order);
    clearCart();
    setIsProcessing(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
        <div className="sticky top-0 bg-white border-b px-8 py-6 rounded-t-2xl z-10">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={handleBack} className="text-gray-500 hover:text-black transition">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-2xl font-bold">Finalizar Compra</h2>
              <p className="text-sm text-gray-600">Completa tu pedido en simples pasos</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = idx < currentStepIndex;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isActive
                          ? 'bg-[#E10600] text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className={`text-xs mt-2 ${isActive ? 'font-medium' : 'text-gray-500'}`}>
                      {step.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {currentStep === 'personal' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg mb-4">Información Personal</h3>
                  <Input
                    label="Nombre completo"
                    value={personalData.name}
                    onChange={(e) => setPersonalData({ ...personalData, name: e.target.value })}
                    placeholder="Juan Pérez"
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={personalData.email}
                    onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                  />
                  <Input
                    label="Teléfono"
                    value={personalData.phone}
                    onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                    placeholder="+593 99 123 4567"
                  />
                  <Button onClick={handleNext} className="w-full">
                    Continuar
                  </Button>
                </div>
              )}

              {currentStep === 'address' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg mb-4">Dirección de Envío</h3>
                  <Input
                    label="Calle y número"
                    value={addressData.street}
                    onChange={(e) => setAddressData({ ...addressData, street: e.target.value })}
                    placeholder="Av. Principal 123"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Ciudad"
                      value={addressData.city}
                      onChange={(e) => setAddressData({ ...addressData, city: e.target.value })}
                      placeholder="Quito"
                    />
                    <Input
                      label="Provincia"
                      value={addressData.state}
                      onChange={(e) => setAddressData({ ...addressData, state: e.target.value })}
                      placeholder="Pichincha"
                    />
                  </div>
                  <Input
                    label="Código postal"
                    value={addressData.zipCode}
                    onChange={(e) => setAddressData({ ...addressData, zipCode: e.target.value })}
                    placeholder="170101"
                  />
                  <Button onClick={handleNext} className="w-full">
                    Continuar
                  </Button>
                </div>
              )}

              {currentStep === 'payment' && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg mb-4">Método de Pago</h3>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button
                      onClick={() => setPaymentData({ ...paymentData, paymentMethod: 'credit' })}
                      className={`p-4 border-2 rounded-lg transition ${
                        paymentData.paymentMethod === 'credit' ? 'border-[#E10600] bg-red-50' : 'border-gray-300'
                      }`}
                    >
                      <CreditCard className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm font-medium">Tarjeta de Crédito</div>
                    </button>
                    <button
                      onClick={() => setPaymentData({ ...paymentData, paymentMethod: 'debit' })}
                      className={`p-4 border-2 rounded-lg transition ${
                        paymentData.paymentMethod === 'debit' ? 'border-[#E10600] bg-red-50' : 'border-gray-300'
                      }`}
                    >
                      <CreditCard className="w-8 h-8 mx-auto mb-2" />
                      <div className="text-sm font-medium">Tarjeta de Débito</div>
                    </button>
                  </div>

                  <Input
                    label="Número de tarjeta"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  <Input
                    label="Nombre en la tarjeta"
                    value={paymentData.cardName}
                    onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                    placeholder="JUAN PEREZ"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Fecha de expiración"
                      value={paymentData.expiryDate}
                      onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                      placeholder="MM/AA"
                      maxLength={5}
                    />
                    <Input
                      label="CVV"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                      placeholder="123"
                      maxLength={3}
                    />
                  </div>
                  <Button onClick={handleNext} className="w-full">
                    Continuar
                  </Button>
                </div>
              )}

              {currentStep === 'confirm' && (
                <div className="space-y-6">
                  <h3 className="font-bold text-lg mb-4">Confirma tu Pedido</h3>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Datos Personales</h4>
                    <p className="text-sm text-gray-600">{personalData.name}</p>
                    <p className="text-sm text-gray-600">{personalData.email}</p>
                    <p className="text-sm text-gray-600">{personalData.phone}</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Dirección de Envío</h4>
                    <p className="text-sm text-gray-600">{addressData.street}</p>
                    <p className="text-sm text-gray-600">
                      {addressData.city}, {addressData.state} {addressData.zipCode}
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Método de Pago</h4>
                    <p className="text-sm text-gray-600 capitalize">
                      {paymentData.paymentMethod === 'credit' ? 'Tarjeta de Crédito' : 'Tarjeta de Débito'}
                    </p>
                    <p className="text-sm text-gray-600">**** **** **** {paymentData.cardNumber.slice(-4)}</p>
                  </div>

                  <Button onClick={handleConfirmOrder} className="w-full" isLoading={isProcessing}>
                    {isProcessing ? 'Procesando...' : 'Confirmar Pedido'}
                  </Button>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-gray-50 p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-4">Resumen</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal ({cart.length} items)</span>
                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Envío</span>
                    <span className="font-medium">
                      {shipping === 0 ? <span className="text-green-600">¡Gratis!</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-[#E10600]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t space-y-2 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Pago 100% seguro</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Garantía de satisfacción</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Envío asegurado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
