import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaTrash, FaMinus, FaPlus, FaHeart, FaShare, FaTruck, FaShieldAlt, FaCreditCard, FaClock } from 'react-icons/fa';
import { useCart } from '../Context/CartContext';
import { useToast } from '../components/Toast';
import ProductCard from '../components/ProductCard';

export default function CartScreen() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, updateQuantity } = useCart();
  const { showSuccess, showError } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);
  const navigate = useNavigate();

  // Mock data for recommendations
  const recommendedProducts = [
    {
      id: 'rec1',
      name: 'Fresh Organic Tomatoes',
      price: 80,
      mrp: 120,
      image: '/images/fresh-red-tomatoes.jpg',
      size: '500g',
      rating: 4.5
    },
    {
      id: 'rec2',
      name: 'Sweet Red Onions',
      price: 60,
      mrp: 80,
      image: '/images/red-onion-whole-isolated-white.jpg',
      size: '1kg',
      rating: 4.3
    },
    {
      id: 'rec3',
      name: 'Fresh Green Spinach',
      price: 40,
      mrp: 60,
      image: '/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg',
      size: '250g',
      rating: 4.7
    },
    {
      id: 'rec4',
      name: 'Organic Sweet Potatoes',
      price: 70,
      mrp: 100,
      image: '/images/sweet-potatoes-with-growing-plants.jpg',
      size: '500g',
      rating: 4.4
    }
  ];

  const handleQuantityChange = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setIsUpdating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API call
      updateQuantity(id, newQuantity);
      showSuccess('Quantity updated successfully!');
    } catch (error) {
      showError('Failed to update quantity');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API call
      removeFromCart(id);
      showSuccess('Item removed from cart!');
    } catch (error) {
      showError('Failed to remove item');
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateDeliveryFee = () => {
    const subtotal = calculateSubtotal();
    return subtotal >= 499 ? 0 : 40;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDeliveryFee();
  };

  const getSavings = () => {
    return cart.reduce((total, item) => {
      if (item.mrp && item.mrp > item.price) {
        return total + ((item.mrp - item.price) * item.quantity);
      }
      return total;
    }, 0);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Link to="/" className="text-primary-600 hover:text-primary-700 transition-colors">
              <FaArrowLeft className="text-xl" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          </div>

          {/* Empty Cart */}
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-all duration-200 hover-lift text-lg"
            >
              <span>Start Shopping</span>
              <FaArrowLeft className="transform rotate-180" />
            </Link>
          </div>

          {/* Recommendations */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-primary-600 hover:text-primary-700 transition-colors">
              <FaArrowLeft className="text-xl" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button className="text-gray-500 hover:text-gray-700 transition-colors">
            <FaShare className="text-xl" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Cart Items</h2>
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all duration-200">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{item.size}</p>
                      
                      {/* Price */}
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                        {item.mrp && item.mrp > item.price && (
                          <>
                            <span className="text-sm text-gray-500 line-through">₹{item.mrp}</span>
                            <span className="text-sm text-green-600 font-medium">
                              {Math.round(((item.mrp - item.price) / item.mrp) * 100)}% OFF
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={isUpdating}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-primary-500 transition-colors disabled:opacity-50"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      
                      <span className="w-12 text-center font-medium text-gray-900">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={isUpdating}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:border-primary-500 transition-colors disabled:opacity-50"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <FaHeart className="text-lg" />
                      </button>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <FaTrash className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Options */}
            <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Options</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-primary-200 bg-primary-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaTruck className="text-primary-600 text-lg" />
                    <div>
                      <p className="font-medium text-gray-900">Standard Delivery</p>
                      <p className="text-sm text-gray-600">Delivered by tomorrow</p>
                    </div>
                  </div>
                  <span className="text-primary-600 font-semibold">
                    {calculateDeliveryFee() === 0 ? 'FREE' : `₹${calculateDeliveryFee()}`}
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaClock className="text-gray-600 text-lg" />
                    <div>
                      <p className="font-medium text-gray-900">Express Delivery</p>
                      <p className="text-sm text-gray-600">Delivered in 2-3 hours</p>
                    </div>
                  </div>
                  <span className="text-gray-600 font-semibold">₹80</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-24">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h3>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{calculateSubtotal()}</span>
                </div>
                
                {getSavings() > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Total Savings</span>
                    <span>-₹{getSavings()}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{calculateDeliveryFee() === 0 ? 'FREE' : `₹${calculateDeliveryFee()}`}</span>
                </div>
                
                {calculateDeliveryFee() > 0 && (
                  <div className="text-sm text-primary-600 bg-primary-50 p-3 rounded-lg">
                    <FaTruck className="inline mr-2" />
                    Add ₹{499 - calculateSubtotal()} more for FREE delivery!
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>₹{calculateTotal()}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Including all taxes</p>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <div className="mt-8">
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition-all duration-300 hover-lift shadow-lg hover:shadow-xl"
                >
                  Proceed to Checkout
                </button>
                <p className="text-center text-sm text-gray-500 mt-3">
                  Secure checkout with multiple payment options
                </p>
              </div>

              {/* Security & Payment Info */}
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <FaShieldAlt className="text-green-500" />
                  <span>100% Secure Checkout</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaCreditCard className="text-blue-500" />
                  <span>Multiple Payment Options</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaTruck className="text-orange-500" />
                  <span>Fast & Free Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
