import React, { useState, useCallback } from 'react';
import { FaHeart, FaShoppingCart, FaStar, FaEye } from 'react-icons/fa';
import { useCart } from '../Context/CartContext';
import { useToast } from './Toast';
import ProductDetailModal from './ProductDetailModal';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const handleAddToCart = useCallback(async () => {
    try {
      setIsAddingToCart(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      addToCart(product);
      showSuccess(`${product.name} added to cart!`);
    } catch (error) {
      showError('Failed to add item to cart');
    } finally {
      setIsAddingToCart(false);
    }
  }, [addToCart, product, showSuccess, showError]);

  const toggleWishlist = useCallback(() => {
    setIsWishlisted(!isWishlisted);
    if (!isWishlisted) {
      showSuccess(`${product.name} added to wishlist!`);
    } else {
      showSuccess(`${product.name} removed from wishlist!`);
    }
  }, [isWishlisted, product.name, showSuccess]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const openProductDetail = useCallback(() => {
    console.log('Opening modal for:', product.name);
    setIsDetailModalOpen(true);
  }, [product.name]);

  const closeProductDetail = useCallback(() => {
    setIsDetailModalOpen(false);
  }, []);

  // Calculate discount percentage
  const discountPercentage = product.mrp && product.price 
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <>
      <div
        className="group bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-150 overflow-hidden cursor-pointer hover-lift gpu-accelerated no-layout-shift"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={openProductDetail}
        style={{
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          willChange: 'transform'
        }}
      >
        {/* Product Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 image-container">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-150 group-hover:scale-105 will-change-transform ${
              imageLoaded ? 'loaded' : ''
            }`}
            loading="lazy"
            onLoad={handleImageLoad}
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
          />
          
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist();
            }}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-150 gpu-accelerated ${
              isWishlisted
                ? 'bg-red-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
            }`}
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
          >
            <FaHeart className={`text-sm ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Product Badge */}
          {product.badge && (
            <div 
              className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full gpu-accelerated"
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
            >
              {product.badge}
            </div>
          )}

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div 
              className={`absolute top-3 text-xs font-bold px-2 py-1 rounded-full gpu-accelerated ${
                product.badge ? 'left-16 bg-red-500 text-white' : 'left-3 bg-red-500 text-white'
              }`}
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
            >
              {discountPercentage}% OFF
            </div>
          )}

          {/* Quick View Button */}
          <div 
            className={`absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-opacity duration-150 gpu-accelerated ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
          >
            <button 
              className="bg-white text-gray-900 px-4 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors hover-lift gpu-accelerated"
              onClick={(e) => {
                e.stopPropagation();
                openProductDetail();
              }}
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
            >
              <FaEye className="inline mr-2" />
              Quick View
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-150">
            {product.name}
          </h3>

          {/* Size/Weight */}
          <p className="text-xs text-gray-500 mb-3">
            {product.size}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-sm ${
                    i < (product.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-2">({product.rating || 0})</span>
          </div>

          {/* Price Section */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-gray-900">
                ₹{product.price}
              </span>
              {product.mrp && product.mrp > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.mrp}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={isAddingToCart}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 hover-lift gpu-accelerated ${
              isAddingToCart
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700 group-hover:bg-primary-700'
            }`}
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
          >
            {isAddingToCart ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Adding...</span>
              </>
            ) : (
              <>
                <FaShoppingCart className="text-sm" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          {/* Success State */}
          {isAddingToCart && (
            <div className="mt-2 text-center text-green-600 text-sm flex items-center justify-center">
              <span>Added to cart!</span>
            </div>
          )}

          {/* Delivery Info */}
          <div className="mt-3 text-xs text-gray-500 text-center">
            <span className="text-green-600 font-medium">✓</span> Free delivery by tomorrow
          </div>
        </div>
      </div>

      {/* Product Detail Modal - Render outside the card to avoid layout issues */}
      {isDetailModalOpen && (
        <ProductDetailModal
          product={product}
          isOpen={isDetailModalOpen}
          onClose={closeProductDetail}
        />
      )}
    </>
  );
};

export default ProductCard;
