import React, { useState, useEffect } from 'react';
import { FaTimes, FaHeart, FaShare, FaStar, FaTruck, FaShieldAlt, FaLeaf, FaCheck, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../Context/CartContext';
import { useToast } from './Toast';

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  // Mock product images for gallery
  const productImages = [
    product?.image || '/images/fresh-red-tomatoes.jpg',
    '/images/fresh-apples-leaves-board-dark-surface.jpg',
    '/images/organic-background-green-vegetarian-nutrition.jpg',
    '/images/fresh-red-tomatoes.jpg'
  ];

  // Mock product variants
  const productVariants = [
    { size: '250g', price: product?.price * 0.5, mrp: product?.mrp * 0.5 },
    { size: '500g', price: product?.price * 0.8, mrp: product?.mrp * 0.8 },
    { size: '1kg', price: product?.price, mrp: product?.mrp }
  ];

  useEffect(() => {
    if (product && productVariants.length > 0) {
      setSelectedSize(productVariants[2].size); // Default to 1kg
    }
  }, [product]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      showError('Please select a size');
      return;
    }

    setIsAddingToCart(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API call
      
      const selectedVariant = productVariants.find(v => v.size === selectedSize);
      const cartItem = {
        ...product,
        price: selectedVariant.price,
        mrp: selectedVariant.mrp,
        size: selectedVariant.size,
        quantity: quantity
      };
      
      addToCart(cartItem);
      showSuccess(`${product.name} added to cart!`);
      onClose();
    } catch (error) {
      showError('Failed to add item to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    showSuccess(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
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

  if (!isOpen || !product) return null;

  const selectedVariant = productVariants.find(v => v.size === selectedSize);
  const discountPercentage = selectedVariant?.mrp && selectedVariant?.price 
    ? Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)
    : 0;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}
    >
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200"
        style={{
          position: 'relative',
          zIndex: 10000,
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleWishlist}
              className={`p-2 rounded-full transition-colors ${
                isWishlisted 
                  ? 'bg-red-100 text-red-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
              }`}
            >
              <FaHeart className={`text-lg ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
              <FaShare className="text-lg" />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden">
                <img
                  src={productImages[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Image Gallery */}
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`aspect-square bg-gray-50 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === index 
                        ? 'border-primary-500' 
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Product Title & Rating */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-lg ${
                          i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">4.2 (128 reviews)</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <FaLeaf className="text-green-500" />
                  <span>100% Organic</span>
                  <span>•</span>
                  <span>Fresh from Farm</span>
                </div>
              </div>

              {/* Price Section */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{selectedVariant?.price}
                  </span>
                  {selectedVariant?.mrp && selectedVariant?.mrp > selectedVariant?.price && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ₹{selectedVariant.mrp}
                      </span>
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                        {discountPercentage}% OFF
                      </span>
                    </>
                  )}
                </div>
                
                {discountPercentage > 0 && (
                  <div className="text-green-600 font-medium">
                    You save ₹{selectedVariant?.mrp && selectedVariant?.price ? selectedVariant.mrp - selectedVariant.price : 0}!
                  </div>
                )}
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {productVariants.map((variant) => (
                    <button
                      key={variant.size}
                      onClick={() => setSelectedSize(variant.size)}
                      className={`p-3 border-2 rounded-lg text-center transition-all ${
                        selectedSize === variant.size
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium">{variant.size}</div>
                      <div className="text-sm text-gray-600">₹{variant.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-primary-500 transition-colors disabled:opacity-50"
                  >
                    <FaMinus className="text-sm" />
                  </button>
                  
                  <span className="w-16 text-center font-medium text-gray-900 text-lg">
                    {quantity}
                  </span>
                  
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= 10}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-primary-500 transition-colors disabled:opacity-50"
                  >
                    <FaPlus className="text-sm" />
                  </button>
                  
                  <span className="text-sm text-gray-500">Max 10</span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={isAddingToCart || !selectedSize}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 hover-lift ${
                  isAddingToCart || !selectedSize
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isAddingToCart ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Adding to Cart...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <FaCheck className="text-lg" />
                    <span>Add to Cart - ₹{selectedVariant?.price * quantity}</span>
                  </div>
                )}
              </button>

              {/* Product Features */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <FaTruck className="text-primary-600" />
                  <span>Free delivery on orders above ₹499</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <FaShieldAlt className="text-green-600" />
                  <span>100% Fresh & Quality Guaranteed</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <FaLeaf className="text-green-600" />
                  <span>Certified Organic Product</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Description</h3>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed">
                {product.name} is carefully selected from the finest farms to ensure maximum freshness and quality. 
                Our organic produce is grown without harmful pesticides and chemicals, making it safe for your family.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Key Features</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>100% Organic & Natural</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>Fresh from Farm</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>No Artificial Preservatives</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>Rich in Nutrients</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Storage Tips</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>Store in refrigerator</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>Keep in original packaging</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <FaCheck className="text-green-500 text-sm" />
                      <span>Consume within 5-7 days</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal; 