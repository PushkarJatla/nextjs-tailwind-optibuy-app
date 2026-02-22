import React from 'react';
import { FaHeart, FaBookmark } from 'react-icons/fa';

export default function ProductCard({ product, onLike, isLiked, onWishlist, isWishlisted }) {
  return (
    <div className="relative h-full rounded-2xl shadow-lg p-3 flex flex-col items-center transition-transform duration-300 hover:scale-105 hover:shadow-xl ring-1 ring-inset ring-green-100
      bg-gradient-to-br from-white via-green-50 to-emerald-100
      text-blue-700">

      {/* Like Button — top right */}
      <div
        onClick={() => {
          if (!isLiked && onLike) onLike(product.id);
        }}
        className={`absolute -top-3 -right-3 bg-white rounded-full shadow-md w-10 h-10 flex items-center justify-center cursor-pointer hover:scale-110 transition z-10 ${isLiked ? 'pointer-events-none opacity-60' : ''}`}
        title={isLiked ? "Already liked" : "Like this product"}
      >
        <FaHeart className='text-red-500 text-lg' />
        <span className="absolute -bottom-1 -right-1 bg-white text-xs text-gray-700 font-semibold w-5 h-5 rounded-full flex items-center justify-center border border-gray-300">
          {product.likes ?? 0}
        </span>
      </div>

      {/* Image */}
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-43 sm:h-45 md:h-50 lg:h-60 xl:h-70 bg-white object-contain rounded-xl shadow-md"
      />

      {/* Title */}
      <h3 className="text-base sm:text-lg md:text-xl overflow-hidden font-semibold text-gray-800 mt-4 text-center">
        {product.name}
      </h3>

      {/* Price */}
      <div className="mt-2 text-gray-600 text-xs sm:text-sm md:text-base">
        ₹ {product.price}
      </div>

      {/* Rating */}
      <div className="text-yellow-500 font-medium text-xs sm:text-sm md:text-base">
        ⭐ {product.rating}
      </div>

      {/* Action Buttons Row */}
      <div className="mt-auto w-full flex gap-2 pt-3">
        {/* Wishlist Button */}
        <button
          onClick={() => { if (onWishlist) onWishlist(product.id); }}
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
          className={`flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 shrink-0
            ${isWishlisted
              ? 'bg-amber-500 text-white border-amber-500 shadow-md'
              : 'bg-white text-amber-500 border-amber-300 hover:bg-amber-50 hover:border-amber-400'
            }`}
        >
          <FaBookmark className="text-xs" />
          <span>{isWishlisted ? 'Saved' : 'Save'}</span>
        </button>

        {/* Buy Button */}
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center whitespace-nowrap px-3 py-1.5 text-xs sm:text-sm bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow hover:from-green-600 hover:to-green-700 transition-all duration-300"
        >
          Buy on {product.site}
        </a>
      </div>

    </div>
  );
}
