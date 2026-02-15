// components/ProductCard.tsx
import React from 'react';
import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';
import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <FaStar key={i} className="text-yellow-400 text-xs sm:text-sm" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <FaStarHalfAlt key={i} className="text-yellow-400 text-xs sm:text-sm" />
        );
      } else {
        stars.push(
          <FaRegStar key={i} className="text-gray-300 text-xs sm:text-sm" />
        );
      }
    }
    return stars;
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="block group bg-white border border-gray-100 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all relative"
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          // Add to wishlist logic
        }}
        className="absolute top-2 sm:top-3 md:top-4 right-2 sm:right-3 md:right-4 z-10 w-7 h-7 sm:w-8 sm:h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
        aria-label="Add to wishlist"
      >
        <FiHeart className="text-lg sm:text-xl" />
      </button>
      
      <div className="aspect-square bg-gray-50 overflow-hidden relative p-4 sm:p-6">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {product.isHot && (
          <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3">
            <span className="bg-[#2bee6c] text-[#0f172a] text-[8px] sm:text-[10px] font-black px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
              HOT
            </span>
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-4 md:p-5 lg:p-6 space-y-2 sm:space-y-3">
        <p className="text-[8px] sm:text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          {product.category}
        </p>
        
        <h4 className="font-bold text-sm sm:text-base md:text-lg leading-snug group-hover:text-[#2bee6c] transition-colors line-clamp-2">
          {product.name}
        </h4>
        
        <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
          <span className="text-[#2bee6c] font-black text-base sm:text-lg md:text-xl">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-xs sm:text-sm">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-0.5 sm:gap-1">
          {renderStars()}
          <span className="text-[10px] sm:text-xs text-gray-400 ml-1">({product.reviewCount})</span>
        </div>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            // Add to cart logic
          }}
          className="w-full bg-[#0f172a] text-white font-bold py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-widest hover:bg-[#2bee6c] hover:text-[#0f172a] transition-colors"
        >
          Add To Cart
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;