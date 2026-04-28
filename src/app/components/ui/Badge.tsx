import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'new' | 'sale' | 'featured' | 'outOfStock' | 'premium';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'featured', children, className = '' }: BadgeProps) {
  const variants = {
    new: 'bg-green-500 text-white',
    sale: 'bg-[#E10600] text-white',
    featured: 'bg-black text-white',
    outOfStock: 'bg-gray-400 text-white',
    premium: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
