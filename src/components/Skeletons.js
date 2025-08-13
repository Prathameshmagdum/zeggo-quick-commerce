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

// Banner Skeleton
export const BannerSkeleton = () => (
  <div className="bg-gray-200 rounded-2xl h-64 animate-pulse"></div>
);

// Section Skeleton
export const SectionSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="text-center">
      <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-3"></div>
      <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="text-center p-6 rounded-2xl bg-white shadow-soft">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
          <div className="h-5 bg-gray-200 rounded w-32 mx-auto mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
        </div>
      ))}
    </div>
  </div>
);

// Cart Item Skeleton
export const CartItemSkeleton = () => (
  <div className="flex items-center space-x-4 p-4 border border-gray-100 rounded-xl animate-pulse">
    <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      <div className="h-5 bg-gray-200 rounded w-20"></div>
    </div>
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
      <div className="w-12 h-6 bg-gray-200 rounded"></div>
      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
    </div>
    <div className="w-8 h-8 bg-gray-200 rounded"></div>
  </div>
);

// Modal Skeleton
export const ModalSkeleton = () => (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black bg-opacity-50">
    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-pulse">
      <div className="p-6 border-b border-gray-100">
        <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="aspect-square bg-gray-200 rounded-xl"></div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            <div className="h-10 bg-gray-200 rounded w-1/3"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default {
  ProductCardSkeleton,
  CategoryCardSkeleton,
  HeaderSkeleton,
  ProductGridSkeleton,
  HorizontalScrollSkeleton,
  BannerSkeleton,
  SectionSkeleton,
  CartItemSkeleton,
  ModalSkeleton
}; 