import { useState } from 'react';
import { Product } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { Star, Heart, ShoppingCart, Share2, Truck, Shield, X, Check } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  const { addToCart, toggleFavorite, favorites } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [isAdding, setIsAdding] = useState(false);

  const isFavorite = favorites.includes(product.id);
  const images = product.images || [product.image];

  const handleAddToCart = async () => {
    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    addToCart(product, quantity, selectedVariants);
    setIsAdding(false);
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <div className="relative rounded-xl overflow-hidden bg-gray-100 mb-4">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge}>{product.badge}</Badge>
                </div>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <Badge variant="outOfStock">Agotado</Badge>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === idx ? 'border-[#E10600]' : 'border-transparent'
                    }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="mb-4">
              {product.category && (
                <span className="text-sm text-gray-500 uppercase">{product.category}</span>
              )}
              {product.brand && (
                <span className="text-sm text-gray-500"> • {product.brand}</span>
              )}
            </div>

            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {renderStars(product.rating)}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[#E10600]">${product.price}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">${product.oldPrice}</span>
                    <Badge variant="sale">
                      -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                    </Badge>
                  </>
                )}
              </div>
              {product.oldPrice && (
                <p className="text-sm text-green-600 mt-1">
                  Ahorras ${product.oldPrice - product.price}
                </p>
              )}
            </div>

            {product.variants && product.variants.map(variant => (
              <div key={variant.name} className="mb-4">
                <label className="block text-sm font-medium mb-2">{variant.name}:</label>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map(option => (
                    <button
                      key={option}
                      onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: option }))}
                      className={`px-4 py-2 border-2 rounded-lg transition ${
                        selectedVariants[variant.name] === option
                          ? 'border-[#E10600] bg-[#E10600] text-white'
                          : 'border-gray-300 hover:border-[#E10600]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Cantidad:</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 rounded-lg hover:bg-gray-100 transition"
                >
                  -
                </button>
                <span className="text-xl font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 border-2 rounded-lg hover:bg-gray-100 transition"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
                <span className="text-sm text-gray-500">({product.stock} disponibles)</span>
              </div>
            </div>

            <div className="flex gap-3 mb-6">
              <Button
                onClick={handleAddToCart}
                className="flex-1"
                disabled={!product.inStock}
                isLoading={isAdding}
              >
                <ShoppingCart className="w-5 h-5" />
                {product.inStock ? 'Agregar al carrito' : 'Agotado'}
              </Button>
              <button
                onClick={() => toggleFavorite(product.id)}
                className={`w-12 h-12 border-2 rounded-lg transition ${
                  isFavorite ? 'border-[#E10600] bg-[#E10600] text-white' : 'border-gray-300 hover:border-[#E10600]'
                }`}
              >
                <Heart className={`w-5 h-5 mx-auto ${isFavorite ? 'fill-current' : ''}`} />
              </button>
              <button className="w-12 h-12 border-2 border-gray-300 rounded-lg hover:border-[#E10600] transition">
                <Share2 className="w-5 h-5 mx-auto" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#E10600]" />
                <span className="text-sm">Envío gratis +$500</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#E10600]" />
                <span className="text-sm">Garantía extendida</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t">
          <div className="flex border-b">
            {(['description', 'specs', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 font-medium transition ${
                  activeTab === tab
                    ? 'text-[#E10600] border-b-2 border-[#E10600]'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                {tab === 'description' && 'Descripción'}
                {tab === 'specs' && 'Especificaciones'}
                {tab === 'reviews' && `Reseñas (${product.reviews})`}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <div>
                <p className="text-gray-700 mb-4">{product.description}</p>
                {product.features && (
                  <>
                    <h3 className="font-bold mb-3">Características destacadas:</h3>
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === 'specs' && product.specifications && (
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b">
                    <span className="font-medium">{key}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center gap-8 p-6 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-1">{product.rating}</div>
                    <div className="flex items-center gap-1 mb-1">
                      {renderStars(product.rating)}
                    </div>
                    <div className="text-sm text-gray-600">{product.reviews} reseñas</div>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(stars => (
                      <div key={stars} className="flex items-center gap-2 mb-2">
                        <span className="text-sm w-4">{stars}</span>
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400"
                            style={{ width: `${Math.random() * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-medium">Usuario {i}</div>
                          <div className="flex items-center gap-1">
                            {renderStars(5)}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">Hace {i} días</span>
                      </div>
                      <p className="text-gray-700">
                        Excelente producto, muy recomendado. La calidad supera las expectativas.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
