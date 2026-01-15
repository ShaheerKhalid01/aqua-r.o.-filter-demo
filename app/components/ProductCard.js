// app/components/ProductCard.js
'use client';

import Image from 'next/image';
import { FiStar, FiHeart } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full max-w-sm mx-auto">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full m-2 z-10">
          -{discount}%
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 sm:h-56 w-full bg-gray-100 group">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded-full text-xs font-medium">
          QUALITY CONTROL APPROVED
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-2 h-12 sm:h-14">
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs sm:text-sm mb-2 line-clamp-2 h-10">
          {product.description}
        </p>
        
        {/* Star Rating */}
        <div className="flex items-center mb-2 sm:mb-3">
          {[...Array(5)].map((_, i) => (
            <FiStar 
              key={i} 
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                i < (product.rating || 5) ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviewCount || 0})</span>
        </div>

        {/* Price */}
        <div className="flex flex-wrap items-baseline gap-1 sm:gap-2">
          <span className="text-lg sm:text-xl font-bold text-gray-900">
            Rs. {product.price.toLocaleString()}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-sm sm:text-base text-gray-400 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
              <span className="text-xs sm:text-sm font-medium text-green-600 ml-1">
                Save Rs. {(product.originalPrice - product.price).toLocaleString()}
              </span>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-3 sm:mt-4 flex gap-2">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base py-2 px-3 sm:py-2.5 sm:px-4 rounded-md transition-colors">
            Add to Cart
          </button>
          <button 
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-gray-300 text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Add to wishlist"
          >
            <FiHeart className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}