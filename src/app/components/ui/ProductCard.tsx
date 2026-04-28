import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Badge } from './Badge';
import { useState } from 'react';

interface ProductCardProps {
  id: string | number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'featured' | 'outOfStock' | 'premium';
  badgeText?: string;
  category?: string;
  inStock?: boolean;
  onClick?: () => void;
  onAddToCart?: () => void;
}

export function ProductCard({
  name,
  price,
  oldPrice,
  image,
  rating,
  reviews,
  badge,
  badgeText,
  category,
  inStock = true,
  onClick,
  onAddToCart
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!inStock) return;

    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onAddToCart?.();
    setIsAdding(false);
  };

  return (
    <div
      className="bg-white border rounded-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button
          className={`absolute top-3 right-3 bg-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#E10600] hover:text-white transition ${
            isFavorite ? 'bg-[#E10600] text-white' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        {badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={badge}>{badgeText || badge}</Badge>
          </div>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="outOfStock">Agotado</Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        {category && (
          <span className="text-xs text-gray-500 uppercase">{category}</span>
        )}
        <h4 className="font-medium text-lg mb-2 line-clamp-2">{name}</h4>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-[#E10600]">${price}</span>
              {oldPrice && (
                <span className="text-sm text-gray-400 line-through">${oldPrice}</span>
              )}
            </div>
            {oldPrice && (
              <span className="text-xs text-green-600 font-medium">
                Ahorra ${oldPrice - price}
              </span>
            )}
          </div>
          <button
            className={`bg-[#E10600] text-white p-3 rounded-lg hover:bg-[#c00500] transition disabled:opacity-50 disabled:cursor-not-allowed ${
              isAdding ? 'scale-95' : ''
            }`}
            onClick={handleAddToCart}
            disabled={!inStock || isAdding}
          >
            <ShoppingCart className={`w-5 h-5 ${isAdding ? 'animate-bounce' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
