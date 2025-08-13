import React from 'react';

// Product Card Skeleton
export const ProductCardSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-soft overflow-hidden animate-pulse">
    <div className="aspect-square bg-gray-200"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-3 w-3 bg-gray-200 rounded"></div>
        ))}
      </div>
      <div className="h-5 bg-gray-200 rounded w-1/3"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  </div>
);

// Category Card Skeleton
export const CategoryCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-soft p-4 animate-pulse">
    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3"></div>
    <div className="h-4 bg-gray-200 rounded w-20 mx-auto"></div>
    <div className="h-3 bg-gray-200 rounded w-16 mx-auto mt-2"></div>
  </div>
);

// Header Skeleton
export const HeaderSkeleton = () => (
  <div className="bg-white shadow-medium sticky top-0 z-50 animate-pulse">
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="h-8 bg-gray-200 rounded w-24"></div>
        <div className="h-10 bg-gray-200 rounded-full w-96"></div>
        <div className="flex space-x-4">
          <div className="h-8 bg-gray-200 rounded w-16"></div>
          <div className="h-8 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    </div>
  </div>
);

// Product Grid Skeleton
export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
    {[...Array(count)].map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

// Horizontal Scroll Skeleton
export const HorizontalScrollSkeleton = ({ count = 5 }) => (
  <div className="flex gap-4 overflow-x-auto pb-4">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="flex-shrink-0 w-48">
        <ProductCardSkeleton />
      </div>
    ))}
  </div>
); 