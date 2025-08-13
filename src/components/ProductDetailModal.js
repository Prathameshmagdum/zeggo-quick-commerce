import React, { useState, useEffect } from 'react';
import { FaTimes, FaHeart, FaShare, FaStar, FaTruck, FaLeaf, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../Context/CartContext';
import { useToast } from './Toast';

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  console.log('Modal props:', { product, isOpen, onClose });
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const productVariants = [
    { size: '250g', price: Math.round(product?.price * 0.5), mrp: Math.round(product?.mrp * 0.5) },
    { size: '500g', price: Math.round(product?.price * 0.8), mrp: Math.round(product?.mrp * 0.8) },
    { size: '1kg', price: product?.price, mrp: product?.mrp }
  ];

  useEffect(() => {
    if (product && productVariants.length > 0) {
      setSelectedSize(productVariants[2].size); // Default to 1kg
    }
  }, [product]);

  useEffect(() => {
    if (isOpen) {
      // Add entrance animation
      const modal = document.querySelector('.product-modal');
      if (modal) {
        modal.style.transform = 'translateY(0)';
      }
    }
  }, [isOpen]);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      showError('Please select a size');
      return;
    }

    setIsAddingToCart(true);
    try {
      const selectedVariant = productVariants.find(v => v.size === selectedSize);
      await addToCart({
        ...product,
        price: selectedVariant.price,
        mrp: selectedVariant.mrp,
        size: selectedSize,
        quantity
      });
      showSuccess('Added to cart successfully!');
      onClose();
    } catch (error) {
      showError('Failed to add to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  console.log('Modal render check:', { isOpen, product: !!product });
  if (!isOpen || !product) return null;

  const selectedVariant = productVariants.find(v => v.size === selectedSize);
  const discountPercentage = selectedVariant?.mrp && selectedVariant?.price
    ? Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)
    : 0;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-gray-800/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      {/* Product Modal - Dark Theme Design */}
      <div
        className="product-modal bg-gray-800 rounded-2xl w-full max-w-sm mx-auto shadow-2xl transform transition-all duration-300 ease-out border border-gray-600 relative z-[999999]"
        style={{ transform: 'translateY(0)' }}
        onClick={(e) => e.stopPropagation()}
      >


        {/* Product Header */}
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <button className="text-sm text-gray-500 font-medium">Sort</button>
            <div className="flex items-center space-x-3">
              <button 
                onClick={toggleWishlist} 
                className={`p-2 rounded-full transition-all duration-200 ${
                  isWishlisted 
                    ? 'bg-red-100 text-red-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                }`}
              >
                <FaHeart className={`text-sm ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-all duration-200">
                <FaShare className="text-sm" />
              </button>
              <button 
                onClick={onClose} 
                className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-all duration-200"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Content */}
        <div className="px-6 pb-6">
          {/* Product Name */}
          <h2 className="text-2xl font-bold text-white mb-4">{product.name}</h2>
          
          {/* Rating */}
          <div className="flex items-center mb-6">
            <div className="flex items-center mr-3">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-lg ${
                    i < Math.floor(product.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-400'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-200">({Math.floor(product.rating || 0)} reviews)</span>
          </div>

          {/* Product Attributes */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-base text-gray-200">
              <FaLeaf className="text-green-400 mr-3 text-lg" />
              <span>100% Organic</span>
            </div>
            <div className="flex items-center text-base text-gray-200">
              <FaTruck className="text-green-400 mr-3 text-lg" />
              <span>Fresh from Farm</span>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="mb-6">
            <div className="flex items-center space-x-4 mb-3">
              <span className="text-3xl font-bold text-white">₹{selectedVariant?.price || product.price}</span>
              {selectedVariant?.mrp && selectedVariant?.mrp > selectedVariant?.price && (
                <span className="text-xl text-gray-400 line-through">₹{selectedVariant.mrp}</span>
              )}
            </div>
            
            {/* Savings */}
            {selectedVariant?.mrp && selectedVariant?.price && selectedVariant.mrp > selectedVariant.price && (
              <p className="text-green-400 font-semibold text-base">
                You save ₹{selectedVariant.mrp - selectedVariant.price}!
              </p>
            )}
          </div>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Select Size</h3>
            <div className="grid grid-cols-3 gap-4">
              {productVariants.map((variant) => (
                <button
                  key={variant.size}
                  onClick={() => setSelectedSize(variant.size)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                    selectedSize === variant.size
                      ? 'border-green-400 bg-green-600/20 text-green-400'
                      : 'border-gray-500 hover:border-gray-400 bg-gray-700'
                  }`}
                >
                  <div className="font-semibold text-base mb-1 text-white">{variant.size}</div>
                  <div className="text-xl font-bold text-white">₹{variant.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Quantity</h3>
            <div className="flex items-center space-x-6">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
                className="w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center text-gray-200 hover:border-green-400 hover:text-green-400 transition-all duration-200 disabled:opacity-50 bg-gray-700"
              >
                <FaMinus className="text-base" />
              </button>
              
              <span className="w-20 text-center font-bold text-white text-2xl">
                {quantity}
              </span>
              
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= 10}
                className="w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center text-gray-200 hover:border-green-400 hover:text-green-400 transition-all duration-200 disabled:opacity-50 bg-gray-700"
              >
                <FaPlus className="text-base" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="w-full bg-green-500 text-white py-4 px-6 rounded-xl font-bold text-xl hover:bg-green-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
          >
            {isAddingToCart ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Adding to Cart...</span>
              </>
            ) : (
              <>
                <span>Add to Cart</span>
                <span>•</span>
                <span>₹{selectedVariant?.price || product.price}</span>
              </>
            )}
          </button>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <FaTruck className="text-green-500 mr-2" />
                <span>Free Delivery</span>
              </div>
              <div className="flex items-center">
                <FaLeaf className="text-green-500 mr-2" />
                <span>Organic Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal; 